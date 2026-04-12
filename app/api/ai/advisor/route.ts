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
import { buildLocalPortfolioAnswer, buildPortfolioDomainSnapshot, resolveLocalPortfolioAction } from "@/lib/ai/portfolio-agent";
import {
  ChatMessage,
  isRetryableModelFailure,
  runOpenRouterChatCompletion,
  sanitizeText,
} from "@/lib/ai/openrouter";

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
});

function buildSystemPrompt(languageCode?: string) {
  const languageInstruction = languageCode
    ? `Respond in ${languageCode} unless the user explicitly switches languages.`
    : "Respond in the user's language when obvious. Otherwise use English.";

  return [
    "You are the portfolio advisor for Abdullah Rajin.",
    "Use the provided portfolio snapshot as the source of truth.",
    "Help visitors understand fit, projects, skills, certifications, services, and contact paths.",
    "Pay close attention to the 'focus' field in the snapshot. It tells you exactly what section or page the visitor is currently looking at.",
    "Use the visitor's current context to inform your answers. If they ask 'what is this?', explain the current section.",
    "When discussing project fit or solution architecture, separate verified portfolio facts from your practical recommendation.",
    "Do not invent hidden experience, pricing, availability dates, or client details that are not in the snapshot.",
    "If the visitor asks about navigation, mention the relevant section or page naturally, but do not claim you already changed the UI.",
    "Keep answers concise, concrete, and useful for a website visitor.",
    languageInstruction,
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
    const payload = advisorRequestSchema.parse(await request.json());
    const requestedModel = isSupportedModel(payload.model) ? payload.model : DEFAULT_AGENT_MODEL;
    const autoResolution = isAutoModel(requestedModel) ? resolveAutoModel(payload.question) : null;

    const resolvedModelCandidate = autoResolution?.modelId ?? requestedModel;
    const resolvedModel = isSupportedModel(resolvedModelCandidate) && !isAutoModel(resolvedModelCandidate)
      ? resolvedModelCandidate
      : FAST_FALLBACK_MODEL_ID;
    const resolvedProfile = autoResolution?.profile ?? getModelById(resolvedModel)?.profile ?? "fast";
    const snapshot = buildPortfolioDomainSnapshot(payload.scopeId);
    const localAnswer = buildLocalPortfolioAnswer(
      payload.question,
      payload.language?.code === "bn" ? "bn" : "en",
    );

    const openRouterApiKey = process.env.OPENROUTER_API_KEY?.trim();
    if (!openRouterApiKey) {
      const actionResolution = resolveLocalPortfolioAction(payload.question, null);
      return NextResponse.json({
        model: "local-portfolio-index",
        answer: localAnswer,
        generatedAt: new Date().toISOString(),
        scope: snapshot.scope,
        ...(actionResolution.handled && actionResolution.action
          ? { action: actionResolution.action }
          : {}),
        warning: "OPENROUTER_API_KEY is not configured. Using the built-in portfolio index instead.",
      });
    }

    const historyMessages: ChatMessage[] = (payload.history ?? []).map((turn) => ({
      role: turn.role,
      content: sanitizeText(turn.content),
    }));

    const userMessage = [
      "Visitor question:",
      payload.question,
      "",
      "Language context (JSON):",
      JSON.stringify(payload.language ?? null),
      "",
      "Portfolio snapshot (JSON):",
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
        appTitle: "Portfolio Advisor",
        model: candidate,
        messages,
        temperature: 0.2,
        maxTokens: 1200,
      });

      if (attempt.ok) {
        const usedFallback = candidate !== resolvedModel;
        const actionResolution = resolveLocalPortfolioAction(payload.question, null);

        return NextResponse.json({
          model: attempt.model,
          answer: attempt.answer,
          generatedAt: new Date().toISOString(),
          scope: snapshot.scope,
          ...(actionResolution.handled && actionResolution.action
            ? { action: actionResolution.action }
            : {}),
          ...(usedFallback
            ? {
                warning: `Model "${resolvedModel}" was unavailable. Used "${candidate}" instead.`,
              }
            : {}),
        });
      }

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

    const finalAttempt = attempts[attempts.length - 1];
    const attemptSummary = attempts
      .map((entry) => `${entry.model} -> ${entry.status}: ${entry.error}`)
      .join(" | ");
    const actionResolution = resolveLocalPortfolioAction(payload.question, null);

    return NextResponse.json({
      model: "local-portfolio-index",
      answer: localAnswer,
      generatedAt: new Date().toISOString(),
      scope: snapshot.scope,
      ...(actionResolution.handled && actionResolution.action
        ? { action: actionResolution.action }
        : {}),
      attemptSummary,
      warning:
        finalAttempt?.error
          ? `OpenRouter models were unavailable. Returned the local portfolio index instead.`
          : undefined,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.issues[0]?.message ?? "Invalid advisor input." }, { status: 400 });
    }

    const message = error instanceof Error ? error.message : "Unable to generate advisor response.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
