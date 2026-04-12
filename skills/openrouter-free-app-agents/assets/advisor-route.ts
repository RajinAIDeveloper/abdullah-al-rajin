import { NextResponse } from "next/server";
import { z } from "zod";

import {
  AGENT_MODELS,
  DEFAULT_AGENT_MODEL,
  FAST_FALLBACK_MODEL_ID,
  buildModelCandidates,
  getModelById,
  isAutoModel,
  isSupportedModel,
  resolveAutoModel,
} from "@/lib/ai/agent-models";

const historyTurnSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string().trim().min(1).max(4000),
});

const advisorRequestSchema = z.object({
  model: z.string().trim().min(1),
  question: z.string().trim().min(1).max(8000),
  scopeId: z.string().trim().max(120).nullable().optional(),
  history: z.array(historyTurnSchema).max(24).optional(),
  language: z
    .object({
      code: z.string().trim().max(16),
      name: z.string().trim().max(40).optional(),
    })
    .optional(),
  currency: z
    .object({
      code: z.string().trim().toUpperCase().regex(/^[A-Z]{3,5}$/),
      symbol: z.string().trim().max(8).optional(),
      name: z.string().trim().max(80).optional(),
      locale: z.string().trim().max(32).optional(),
    })
    .optional(),
});

type ChatMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

type AuthContext = {
  userId: string;
};

type DomainSnapshot = {
  scope: string;
  hasData: boolean;
  summary?: Record<string, unknown>;
  recentItems?: Array<Record<string, unknown>>;
  derivedMetrics?: Record<string, unknown>;
};

type OpenRouterCompletionSuccess = {
  ok: true;
  model: string;
  answer: string;
};

type OpenRouterCompletionFailure = {
  ok: false;
  model: string;
  status: number;
  error: string;
};

async function getAuthContext(): Promise<AuthContext> {
  throw new Error("Implement getAuthContext() for your app.");
}

async function buildDomainSnapshot(params: {
  userId: string;
  scopeId?: string | null;
}): Promise<DomainSnapshot> {
  void params;
  throw new Error("Implement buildDomainSnapshot() for your app.");
}

function sanitizeText(value: string) {
  return value.replace(/\r\n/g, "\n").trim();
}

function isRetryableModelFailure(status: number, error: string): boolean {
  if (status === 400 || status === 401 || status === 403) {
    return false;
  }

  if ([402, 404, 408, 409, 429, 500, 502, 503, 504, 522, 524].includes(status)) {
    return true;
  }

  return /credit|insufficient|payment|required|no provider|not available|unavailable|not found|timeout|temporar|capacity|overloaded/i.test(
    error,
  );
}

function extractOpenRouterError(payload: unknown): string | null {
  if (!payload || typeof payload !== "object") {
    return null;
  }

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

  if (typeof messageContent === "string") {
    return messageContent;
  }

  if (Array.isArray(messageContent)) {
    const textParts = messageContent
      .map((part) => {
        if (typeof part === "string") return part;

        if (part && typeof part === "object") {
          const value = part as { text?: unknown; content?: unknown };
          if (typeof value.text === "string") return value.text;
          if (typeof value.content === "string") return value.content;
        }

        return "";
      })
      .filter(Boolean);

    return textParts.join("\n");
  }

  return "";
}

async function parseOpenRouterBody(response: Response): Promise<unknown> {
  const text = await response.text();
  if (!text) return null;

  try {
    return JSON.parse(text) as unknown;
  } catch {
    return { raw: text.slice(0, 1000) };
  }
}

async function runOpenRouterChatCompletion(params: {
  apiKey: string;
  model: string;
  messages: ChatMessage[];
}): Promise<
  | OpenRouterCompletionSuccess
  | OpenRouterCompletionFailure
> {
  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${params.apiKey}`,
      "Content-Type": "application/json",
      "HTTP-Referer": process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
      "X-Title": "Portable App Advisor",
    },
    body: JSON.stringify({
      model: params.model,
      messages: params.messages,
      temperature: 0.2,
      max_tokens: 1200,
    }),
  });

  const payload = await parseOpenRouterBody(response);

  if (!response.ok) {
    return {
      ok: false,
      model: params.model,
      status: response.status,
      error: extractOpenRouterError(payload) ?? `OpenRouter request failed (${response.status}).`,
    };
  }

  const answer = sanitizeText(extractAssistantText(payload));
  if (!answer) {
    return {
      ok: false,
      model: params.model,
      status: response.status,
      error: "OpenRouter returned an empty response.",
    };
  }

  return {
    ok: true,
    model: params.model,
    answer,
  };
}

function isOpenRouterCompletionFailure(
  value: OpenRouterCompletionSuccess | OpenRouterCompletionFailure,
): value is OpenRouterCompletionFailure {
  return value.ok === false;
}

function buildSystemPrompt(languageCode?: string) {
  const languageInstruction = languageCode
    ? `Respond in ${languageCode} by default unless the user explicitly requests another language.`
    : "Respond in the user's language when obvious. Otherwise use English.";

  return [
    "You are the domain advisor for this app.",
    "Answer using the provided structured domain snapshot.",
    "Give concise, calculation-aware, practical guidance.",
    "If important data is missing, say what is missing and ask a focused follow-up question.",
    "Never claim you executed actions or changed data.",
    languageInstruction,
    "Replace this prompt with domain-specific rules for your app.",
  ].join("\n");
}

export async function GET() {
  return NextResponse.json({
    models: AGENT_MODELS,
    defaultModel: DEFAULT_AGENT_MODEL,
  });
}

export async function POST(request: Request) {
  try {
    const openRouterApiKey = process.env.OPENROUTER_API_KEY?.trim();
    if (!openRouterApiKey) {
      return NextResponse.json({ error: "OPENROUTER_API_KEY is not configured." }, { status: 500 });
    }

    const auth = await getAuthContext();
    const payload = advisorRequestSchema.parse(await request.json());
    const requestedModel = isSupportedModel(payload.model) ? payload.model : DEFAULT_AGENT_MODEL;
    const autoResolution = isAutoModel(requestedModel) ? resolveAutoModel(payload.question) : null;

    const resolvedModelCandidate = autoResolution?.modelId ?? requestedModel;
    const resolvedModel = isSupportedModel(resolvedModelCandidate) && !isAutoModel(resolvedModelCandidate)
      ? resolvedModelCandidate
      : FAST_FALLBACK_MODEL_ID;
    const resolvedProfile = autoResolution?.profile ?? getModelById(resolvedModel)?.profile ?? "fast";

    const snapshot = await buildDomainSnapshot({
      userId: auth.userId,
      scopeId: payload.scopeId,
    });

    const historyMessages: ChatMessage[] = (payload.history ?? []).map((turn) => ({
      role: turn.role,
      content: sanitizeText(turn.content),
    }));

    const userMessage = [
      "User question:",
      payload.question,
      "",
      "Language context (JSON):",
      JSON.stringify(payload.language ?? null),
      "",
      "Currency context (JSON):",
      JSON.stringify(payload.currency ?? null),
      "",
      "Domain snapshot (JSON):",
      JSON.stringify(snapshot),
    ].join("\n");

    const messages: ChatMessage[] = [
      { role: "system", content: buildSystemPrompt(payload.language?.code) },
      ...historyMessages,
      { role: "user", content: userMessage },
    ];

    const candidates = buildModelCandidates(
      resolvedModel,
      resolvedProfile === "thinking" ? "thinking" : "fast",
    );
    const forceTryAllCandidates = autoResolution !== null;
    const attempts: Array<{ model: string; status: number; error: string }> = [];
    let fallbackUsedFrom: string | null = null;
    let firstFailedModel: string | null = null;

    for (let index = 0; index < candidates.length; index += 1) {
      const candidate = candidates[index]!;
      const attempt = await runOpenRouterChatCompletion({
        apiKey: openRouterApiKey,
        model: candidate,
        messages,
      });

      if (attempt.ok) {
        const usedFallback = candidate !== resolvedModel;

        return NextResponse.json({
          model: attempt.model,
          answer: attempt.answer,
          generatedAt: new Date().toISOString(),
          scope: snapshot.scope,
          requestedModel,
          resolvedModel,
          resolvedProfile,
          autoReason: autoResolution?.reason,
          ...(autoResolution
            ? {
                autoSelectionNote: `Auto chose "${resolvedModel}" (${resolvedProfile}) because: ${autoResolution.reason}`,
              }
            : {}),
          ...(usedFallback
            ? {
                warning: `Model "${resolvedModel}" was unavailable. Used "${candidate}" instead.`,
                fallbackFromModel: fallbackUsedFrom ?? resolvedModel,
              }
            : {}),
        });
      }

      if (isOpenRouterCompletionFailure(attempt)) {
        attempts.push({ model: attempt.model, status: attempt.status, error: attempt.error });

        if (!firstFailedModel) {
          firstFailedModel = attempt.model;
        }

        const nextCandidate = candidates[index + 1];
        if (!nextCandidate) {
          break;
        }

        if (!forceTryAllCandidates && !isRetryableModelFailure(attempt.status, attempt.error)) {
          break;
        }

        if (!fallbackUsedFrom) {
          fallbackUsedFrom = attempt.model;
        }
      }
    }

    const finalAttempt = attempts[attempts.length - 1];
    const attemptSummary = attempts
      .map((entry) => `${entry.model} -> ${entry.status}: ${entry.error}`)
      .join(" | ");

    return NextResponse.json(
      {
        error:
          finalAttempt?.error ??
          "OpenRouter request failed and no successful fallback model was available.",
        model: resolvedModel,
        requestedModel,
        resolvedModel,
        resolvedProfile,
        autoReason: autoResolution?.reason,
        firstFailedModel,
        attemptedModels: attempts.map((entry) => entry.model),
        attemptSummary,
        upstreamStatus: finalAttempt?.status ?? 502,
      },
      { status: 502 },
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.issues[0]?.message ?? "Invalid advisor input." }, { status: 400 });
    }

    const message = error instanceof Error ? error.message : "Unable to generate advisor response.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
