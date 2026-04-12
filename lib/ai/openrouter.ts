export type ChatMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

export type OpenRouterCompletionSuccess = {
  ok: true;
  model: string;
  answer: string;
};

export type OpenRouterCompletionFailure = {
  ok: false;
  model: string;
  status: number;
  error: string;
};

export function sanitizeText(value: string) {
  return value.replace(/\r\n/g, "\n").trim();
}

export function stripCodeFence(value: string) {
  return value.trim().replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/```$/i, "").trim();
}

export function extractOpenRouterError(payload: unknown): string | null {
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

export function extractAssistantText(payload: unknown): string {
  const messageContent = (payload as { choices?: Array<{ message?: { content?: unknown } }> } | null)?.choices?.[0]
    ?.message?.content;

  if (typeof messageContent === "string") {
    return messageContent;
  }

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

export async function parseOpenRouterBody(response: Response): Promise<unknown> {
  const text = await response.text();
  if (!text) return null;

  try {
    return JSON.parse(text) as unknown;
  } catch {
    return { raw: text.slice(0, 1000) };
  }
}

export function isRetryableModelFailure(status: number, error: string): boolean {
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

export async function runOpenRouterChatCompletion(params: {
  apiKey: string;
  appTitle: string;
  model: string;
  messages: ChatMessage[];
  temperature?: number;
  maxTokens?: number;
}): Promise<OpenRouterCompletionSuccess | OpenRouterCompletionFailure> {
  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${params.apiKey}`,
      "Content-Type": "application/json",
      "HTTP-Referer": process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
      "X-Title": params.appTitle,
    },
    body: JSON.stringify({
      model: params.model,
      messages: params.messages,
      temperature: params.temperature ?? 0.2,
      max_tokens: params.maxTokens ?? 1200,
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

export async function runOpenRouterJsonPrompt(params: {
  apiKey: string;
  model: string;
  appTitle: string;
  prompt: string;
}) {
  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${params.apiKey}`,
      "Content-Type": "application/json",
      "HTTP-Referer": process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
      "X-Title": params.appTitle,
    },
    body: JSON.stringify({
      model: params.model,
      temperature: 0.1,
      max_tokens: 1200,
      messages: [
        {
          role: "system",
          content: "You are a strict JSON extractor. Return valid JSON only and no markdown.",
        },
        {
          role: "user",
          content: params.prompt,
        },
      ],
    }),
  });

  const payload = await parseOpenRouterBody(response);
  if (!response.ok) {
    throw new Error(extractOpenRouterError(payload) ?? `OpenRouter request failed (${response.status}).`);
  }

  const text = sanitizeText(extractAssistantText(payload));
  if (!text) {
    throw new Error("OpenRouter returned an empty response.");
  }

  return text;
}
