import { NextResponse } from "next/server";
import { z } from "zod";

type SupportedLanguage = "en" | "bn" | "ar";

type AuthContext = {
  userId: string;
};

type ActionState = {
  operation: string;
  status: "collecting" | "ready_for_confirmation";
  draft: Record<string, unknown>;
  summary?: string;
};

type ExtractorResult = {
  handled: boolean;
  operation?: string;
  draft?: Record<string, unknown>;
};

type BuildExtractorPromptArgs = {
  message: string;
  language?: SupportedLanguage;
  state: ActionState | null;
  history: Array<{ role: "user" | "assistant"; content: string }>;
  knownEntities: Record<string, unknown>;
};

interface DomainAgent {
  buildExtractorPrompt(args: BuildExtractorPromptArgs): string;
  listKnownEntities(userId: string): Promise<Record<string, unknown>>;
  normalizeDraft(currentDraft: Record<string, unknown>, extractedDraft: Record<string, unknown>): Record<string, unknown>;
  getMissingFields(operation: string, draft: Record<string, unknown>): string[];
  buildMissingReply(
    language: SupportedLanguage | undefined,
    operation: string,
    missingFields: string[],
    draft: Record<string, unknown>,
  ): string;
  buildConfirmationReply(
    language: SupportedLanguage | undefined,
    operation: string,
    draft: Record<string, unknown>,
  ): string;
  executeConfirmedAction(args: {
    userId: string;
    language?: SupportedLanguage;
    operation: string;
    draft: Record<string, unknown>;
  }): Promise<string>;
}

const requestSchema = z.object({
  message: z.string().trim().min(1).max(4000),
  history: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().trim().min(1).max(4000),
      }),
    )
    .max(24)
    .optional(),
  language: z.enum(["en", "bn", "ar"]).optional(),
  state: z
    .object({
      operation: z.string().trim().min(1).max(80),
      status: z.enum(["collecting", "ready_for_confirmation"]),
      draft: z.record(z.string(), z.unknown()),
      summary: z.string().trim().max(2000).optional(),
    })
    .nullable()
    .optional(),
});

const extractorSchema = z.object({
  handled: z.boolean(),
  operation: z.string().trim().min(1).max(80).optional(),
  draft: z.record(z.string(), z.unknown()).optional(),
});

const domainAgent: DomainAgent = {
  buildExtractorPrompt(args) {
    void args;
    throw new Error("Implement domainAgent.buildExtractorPrompt().");
  },
  async listKnownEntities(userId) {
    void userId;
    return {};
  },
  normalizeDraft(currentDraft, extractedDraft) {
    return {
      ...currentDraft,
      ...extractedDraft,
    };
  },
  getMissingFields(operation, draft) {
    void operation;
    void draft;
    throw new Error("Implement domainAgent.getMissingFields().");
  },
  buildMissingReply(language, operation, missingFields, draft) {
    void language;
    void operation;
    void missingFields;
    void draft;
    throw new Error("Implement domainAgent.buildMissingReply().");
  },
  buildConfirmationReply(language, operation, draft) {
    void language;
    void operation;
    void draft;
    throw new Error("Implement domainAgent.buildConfirmationReply().");
  },
  async executeConfirmedAction(args) {
    void args;
    throw new Error("Implement domainAgent.executeConfirmedAction().");
  },
};

async function getAuthContext(): Promise<AuthContext> {
  throw new Error("Implement getAuthContext() for your app.");
}

function sanitizeText(value: string) {
  return value.replace(/\r\n/g, "\n").trim();
}

function stripCodeFence(value: string) {
  return value.trim().replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/```$/i, "").trim();
}

function isConfirmationMessage(value: string) {
  return /\b(yes|correct|confirmed|confirm|go ahead|do it|proceed|looks good)\b/i.test(value);
}

function isCancelMessage(value: string) {
  return /\b(cancel|stop|never mind|dont do it|don't do it|ignore this)\b/i.test(value);
}

async function parseJsonResponse(response: Response): Promise<unknown> {
  const text = await response.text();
  if (!text) return null;

  try {
    return JSON.parse(text) as unknown;
  } catch {
    return { raw: text.slice(0, 1000) };
  }
}

function extractOpenRouterError(payload: unknown): string | null {
  if (!payload || typeof payload !== "object") return null;
  const root = payload as { error?: unknown; message?: unknown; raw?: unknown };

  if (typeof root.error === "string" && root.error.trim()) {
    return root.error.trim();
  }

  if (root.error && typeof root.error === "object") {
    const nested = root.error as { message?: unknown; code?: unknown };
    const message = typeof nested.message === "string" ? nested.message.trim() : "";
    const code = typeof nested.code === "string" ? nested.code.trim() : "";
    if (message && code) return `${message} (${code})`;
    if (message) return message;
    if (code) return code;
  }

  if (typeof root.message === "string" && root.message.trim()) {
    return root.message.trim();
  }

  if (typeof root.raw === "string" && root.raw.trim()) {
    return root.raw.trim().slice(0, 240);
  }

  return null;
}

function extractAssistantText(payload: unknown): string {
  const messageContent = (payload as { choices?: Array<{ message?: { content?: unknown } }> } | null)?.choices?.[0]
    ?.message?.content;

  if (typeof messageContent === "string") return messageContent;

  if (Array.isArray(messageContent)) {
    return messageContent
      .map((part) => {
        if (typeof part === "string") return part;
        if (part && typeof part === "object") {
          const typed = part as { text?: unknown; content?: unknown };
          if (typeof typed.text === "string") return typed.text;
          if (typeof typed.content === "string") return typed.content;
        }
        return "";
      })
      .filter(Boolean)
      .join("\n");
  }

  return "";
}

async function runOpenRouterJsonPrompt(prompt: string) {
  const apiKey = process.env.OPENROUTER_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("OPENROUTER_API_KEY is not configured.");
  }

  const model = process.env.OPENROUTER_ACTION_MODEL?.trim() || "openai/gpt-oss-20b:free";
  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "HTTP-Referer": process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
      "X-Title": "Portable Action Agent",
    },
    body: JSON.stringify({
      model,
      temperature: 0.1,
      max_tokens: 1200,
      messages: [
        {
          role: "system",
          content: "You are a strict JSON extractor. Return valid JSON only and no markdown.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
    }),
  });

  const payload = await parseJsonResponse(response);
  if (!response.ok) {
    throw new Error(extractOpenRouterError(payload) ?? `OpenRouter request failed (${response.status}).`);
  }

  const text = sanitizeText(extractAssistantText(payload));
  if (!text) {
    throw new Error("OpenRouter returned an empty response.");
  }

  return text;
}

async function extractActionUpdate(prompt: string): Promise<ExtractorResult> {
  const text = await runOpenRouterJsonPrompt(prompt);
  return extractorSchema.parse(JSON.parse(stripCodeFence(text)));
}

export async function POST(request: Request) {
  try {
    const auth = await getAuthContext();
    const payload = requestSchema.parse(await request.json());
    const state = payload.state ?? null;
    const userMessage = payload.message.trim();

    if (state && isCancelMessage(userMessage)) {
      return NextResponse.json({
        handled: true,
        reply: "Cancelled. I cleared the current pending action.",
        state: null,
      });
    }

    if (state?.status === "ready_for_confirmation" && isConfirmationMessage(userMessage)) {
      const reply = await domainAgent.executeConfirmedAction({
        userId: auth.userId,
        language: payload.language,
        operation: state.operation,
        draft: state.draft,
      });

      return NextResponse.json({
        handled: true,
        reply,
        state: null,
      });
    }

    const knownEntities = await domainAgent.listKnownEntities(auth.userId);
    const extracted = await extractActionUpdate(
      domainAgent.buildExtractorPrompt({
        message: userMessage,
        language: payload.language,
        state,
        history: payload.history ?? [],
        knownEntities,
      }),
    );

    if (!state && !extracted.handled) {
      return NextResponse.json({ handled: false });
    }

    const operation = state?.operation ?? extracted.operation ?? "create";
    const draft = domainAgent.normalizeDraft(state?.draft ?? {}, extracted.draft ?? {});
    const missingFields = domainAgent.getMissingFields(operation, draft);

    if (missingFields.length > 0) {
      return NextResponse.json({
        handled: true,
        reply: domainAgent.buildMissingReply(payload.language, operation, missingFields, draft),
        state: {
          operation,
          status: "collecting",
          draft,
        } satisfies ActionState,
      });
    }

    const summary = domainAgent.buildConfirmationReply(payload.language, operation, draft);
    return NextResponse.json({
      handled: true,
      reply: summary,
      state: {
        operation,
        status: "ready_for_confirmation",
        draft,
        summary,
      } satisfies ActionState,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.issues[0]?.message ?? "Invalid action-agent input." },
        { status: 400 },
      );
    }

    const message = error instanceof Error ? error.message : "Unable to process action-agent request.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
