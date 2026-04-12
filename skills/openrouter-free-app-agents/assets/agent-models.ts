export type AgentInferenceProfile = "auto" | "fast" | "thinking";

export interface AgentModelOption {
  id: string;
  label: string;
  specialty: string;
  profile: AgentInferenceProfile;
}

export const AUTO_MODEL_ID = "auto";
export const FAST_FALLBACK_MODEL_ID = "stepfun/step-3.5-flash:free";
export const THINKING_FALLBACK_MODEL_ID = "openai/gpt-oss-120b:free";

export const AGENT_MODELS: AgentModelOption[] = [
  {
    id: AUTO_MODEL_ID,
    label: "Auto (Free)",
    specialty: "Picks a free model from the question intent",
    profile: "auto",
  },
  {
    id: FAST_FALLBACK_MODEL_ID,
    label: "Step 3.5 Flash (Free)",
    specialty: "Very fast short responses",
    profile: "fast",
  },
  {
    id: "openai/gpt-oss-20b:free",
    label: "GPT-OSS 20B (Free)",
    specialty: "Balanced default for general assistant work",
    profile: "fast",
  },
  {
    id: "qwen/qwen3-next-80b-a3b-instruct:free",
    label: "Qwen 3 Next 80B A3B (Free)",
    specialty: "Fast high-capacity instruction following",
    profile: "fast",
  },
  {
    id: "qwen/qwen3-coder:free",
    label: "Qwen 3 Coder (Free)",
    specialty: "Code and structured reasoning",
    profile: "fast",
  },
  {
    id: "google/gemma-3-27b-it:free",
    label: "Gemma 3 27B IT (Free)",
    specialty: "Reliable instruction following",
    profile: "fast",
  },
  {
    id: "z-ai/glm-4.5-air:free",
    label: "GLM 4.5 Air (Free)",
    specialty: "Fast multilingual reasoning",
    profile: "fast",
  },
  {
    id: "arcee-ai/trinity-large-preview:free",
    label: "Arcee Trinity Large Preview (Free)",
    specialty: "Accounting or bookkeeping analysis",
    profile: "thinking",
  },
  {
    id: "nousresearch/hermes-3-llama-3.1-405b:free",
    label: "Hermes 3 405B (Free)",
    specialty: "Long-form reasoning",
    profile: "thinking",
  },
  {
    id: THINKING_FALLBACK_MODEL_ID,
    label: "GPT-OSS 120B (Free)",
    specialty: "Deep free reasoning fallback",
    profile: "thinking",
  },
];

export const DEFAULT_AGENT_MODEL = AGENT_MODELS[0].id;

const modelIdSet = new Set(AGENT_MODELS.map((entry) => entry.id));

export function isSupportedModel(modelId: string): boolean {
  return modelIdSet.has(modelId);
}

export function isAutoModel(modelId: string): boolean {
  return modelId === AUTO_MODEL_ID;
}

export function isFreeModel(modelId: string): boolean {
  return modelId.endsWith(":free");
}

export function getModelById(modelId: string): AgentModelOption | undefined {
  return AGENT_MODELS.find((entry) => entry.id === modelId);
}

export function getExecutionModelIds(): string[] {
  return AGENT_MODELS.filter((entry) => entry.id !== AUTO_MODEL_ID).map((entry) => entry.id);
}

export interface AutoModelResolution {
  modelId: string;
  profile: Exclude<AgentInferenceProfile, "auto">;
  reason: string;
}

export function resolveAutoModel(question: string): AutoModelResolution {
  const text = question.toLowerCase();
  const charLength = question.trim().length;
  const hasAny = (patterns: string[]) => patterns.some((pattern) => text.includes(pattern));

  if (hasAny(["code", "debug", "typescript", "javascript", "python", "sql", "api"])) {
    return {
      modelId: "qwen/qwen3-coder:free",
      profile: "fast",
      reason: "Technical intent detected.",
    };
  }

  if (hasAny(["accounting", "bookkeeping", "ledger", "journal entry", "balance sheet", "reconcile"])) {
    return {
      modelId: "arcee-ai/trinity-large-preview:free",
      profile: "thinking",
      reason: "Accounting-heavy intent detected.",
    };
  }

  const deepSignals = [
    "optimize",
    "strategy",
    "forecast",
    "scenario",
    "tradeoff",
    "root cause",
    "step by step",
    "detailed",
    "comprehensive",
    "risk",
  ];
  const deepCount = deepSignals.filter((signal) => text.includes(signal)).length;

  if (deepCount >= 2 || charLength > 280) {
    return {
      modelId: THINKING_FALLBACK_MODEL_ID,
      profile: "thinking",
      reason: "Complex reasoning requested.",
    };
  }

  if (hasAny(["quick", "brief", "summary", "short", "tldr"]) || charLength < 80) {
    return {
      modelId: FAST_FALLBACK_MODEL_ID,
      profile: "fast",
      reason: "Short response intent detected.",
    };
  }

  return {
    modelId: "openai/gpt-oss-20b:free",
    profile: "fast",
    reason: "Balanced free default for speed and quality.",
  };
}

export function buildModelCandidates(
  selectedModelId: string,
  preferredProfile?: "fast" | "thinking",
): string[] {
  const ordered: string[] = [];
  const seen = new Set<string>();
  const executionModels = AGENT_MODELS.filter((entry) => entry.id !== AUTO_MODEL_ID);
  const fastModels = executionModels.filter((entry) => entry.profile === "fast").map((entry) => entry.id);
  const thinkingModels = executionModels
    .filter((entry) => entry.profile === "thinking")
    .map((entry) => entry.id);

  const push = (modelId: string) => {
    if (!modelId || seen.has(modelId)) return;
    seen.add(modelId);
    ordered.push(modelId);
  };

  push(selectedModelId);
  push(FAST_FALLBACK_MODEL_ID);

  const priorityGroups = preferredProfile === "thinking"
    ? [thinkingModels, fastModels]
    : [fastModels, thinkingModels];

  for (const group of priorityGroups) {
    for (const modelId of group) {
      if (isFreeModel(modelId)) {
        push(modelId);
      }
    }
  }

  for (const modelId of getExecutionModelIds()) {
    push(modelId);
  }

  return ordered;
}
