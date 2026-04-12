import { NextResponse } from "next/server";
import { z } from "zod";

import {
  PortfolioActionState,
  buildActionExtractorPrompt,
  resolveLocalPortfolioAction,
} from "@/lib/ai/portfolio-agent";
import { runOpenRouterJsonPrompt, stripCodeFence } from "@/lib/ai/openrouter";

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
  language: z.enum(["en", "bn"]).optional(),
  state: z
    .object({
      operation: z.literal("navigate"),
      status: z.literal("collecting"),
      draft: z.object({
        targetType: z.enum(["section", "projects", "certifications", "page"]).optional(),
      }),
      summary: z.string().trim().max(400).optional(),
    })
    .nullable()
    .optional(),
  scopeId: z.string().trim().max(120).nullable().optional(),
});

const aiExtractorSchema = z.object({
  handled: z.boolean(),
  request: z.string().trim().min(1).max(240).optional(),
});

function asActionState(
  state: z.infer<typeof requestSchema>["state"],
): PortfolioActionState {
  return state ?? null;
}

export async function POST(request: Request) {
  try {
    const payload = requestSchema.parse(await request.json());
    const state = asActionState(payload.state);
    const localResolution = resolveLocalPortfolioAction(payload.message, state);

    if (localResolution.handled) {
      return NextResponse.json({
        handled: true,
        reply: localResolution.reply,
        state: localResolution.state ?? null,
        action: localResolution.action,
      });
    }

    const apiKey = process.env.OPENROUTER_API_KEY?.trim();
    if (!apiKey) {
      return NextResponse.json({ handled: false });
    }

    const model = process.env.OPENROUTER_ACTION_MODEL?.trim() || "openai/gpt-oss-20b:free";
    const text = await runOpenRouterJsonPrompt({
      apiKey,
      model,
      appTitle: "Portfolio Action Agent",
      prompt: buildActionExtractorPrompt({
        message: payload.message,
        history: payload.history ?? [],
        state,
        scopeId: payload.scopeId,
      }),
    });

    const extracted = aiExtractorSchema.parse(JSON.parse(stripCodeFence(text)));
    if (!extracted.handled || !extracted.request) {
      return NextResponse.json({ handled: false });
    }

    const aiResolution = resolveLocalPortfolioAction(extracted.request, state);
    if (!aiResolution.handled) {
      return NextResponse.json({ handled: false });
    }

    return NextResponse.json({
      handled: true,
      reply: aiResolution.reply,
      state: aiResolution.state ?? null,
      action: aiResolution.action,
      source: "openrouter",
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
