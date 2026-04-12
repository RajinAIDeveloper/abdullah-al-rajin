"use client";

import { useEffect, useMemo, useState } from "react";

import {
  AGENT_MODELS,
  DEFAULT_AGENT_MODEL,
  type AgentModelOption,
} from "@/lib/ai/agent-models";

type Message = {
  role: "user" | "assistant";
  content: string;
  createdAt: string;
};

type ActionState = {
  operation: string;
  status: "collecting" | "ready_for_confirmation";
  draft: Record<string, unknown>;
  summary?: string;
} | null;

type ActionResponse = {
  handled: boolean;
  reply?: string;
  state?: ActionState;
  error?: string;
};

type AdvisorCatalogResponse = {
  models?: AgentModelOption[];
  defaultModel?: string;
};

type AdvisorResponse = {
  answer?: string;
  generatedAt?: string;
  warning?: string;
  autoSelectionNote?: string;
  error?: string;
  attemptSummary?: string;
};

type Props = {
  scopeId?: string;
  language?: "en" | "bn" | "ar";
  currency?: {
    code: string;
    symbol?: string;
    name?: string;
    locale?: string;
  };
};

export function AppAiChat(props: Props) {
  const [modelOptions, setModelOptions] = useState<AgentModelOption[]>(AGENT_MODELS);
  const [model, setModel] = useState(DEFAULT_AGENT_MODEL);
  const [messages, setMessages] = useState<Message[]>([]);
  const [question, setQuestion] = useState("");
  const [sending, setSending] = useState(false);
  const [actionState, setActionState] = useState<ActionState>(null);
  const [lastWarning, setLastWarning] = useState("");

  const history = useMemo(
    () => messages.map((message) => ({ role: message.role, content: message.content })).slice(-24),
    [messages],
  );

  useEffect(() => {
    let active = true;

    const loadCatalog = async () => {
      try {
        const response = await fetch("/api/ai/advisor", { method: "GET", cache: "no-store" });
        if (!response.ok) return;

        const data = (await response.json()) as AdvisorCatalogResponse;
        if (!active || !Array.isArray(data.models) || data.models.length === 0) return;

        setModelOptions(data.models);
        setModel((current) => {
          if (data.models?.some((entry) => entry.id === current)) {
            return current;
          }

          const nextDefault =
            typeof data.defaultModel === "string" && data.models?.some((entry) => entry.id === data.defaultModel)
              ? data.defaultModel
              : data.models?.[0]?.id;

          return nextDefault ?? current;
        });
      } catch {
        // Keep local fallback.
      }
    };

    void loadCatalog();

    return () => {
      active = false;
    };
  }, []);

  const selectedModel = useMemo(
    () => modelOptions.find((entry) => entry.id === model) ?? modelOptions[0] ?? AGENT_MODELS[0],
    [model, modelOptions],
  );

  const appendMessage = (message: Message) => {
    setMessages((current) => [...current, message]);
  };

  const send = async () => {
    const prompt = question.trim();
    if (!prompt) return;

    appendMessage({
      role: "user",
      content: prompt,
      createdAt: new Date().toISOString(),
    });
    setQuestion("");
    setSending(true);
    setLastWarning("");

    try {
      const actionResponse = await fetch("/api/ai/action-agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: prompt,
          history,
          language: props.language,
          state: actionState,
        }),
      });

      const actionData = (await actionResponse.json()) as ActionResponse;
      if (!actionResponse.ok) {
        throw new Error(actionData.error ?? "Unable to process action request.");
      }

      if (actionData.handled) {
        setActionState(actionData.state ?? null);
        appendMessage({
          role: "assistant",
          content: actionData.reply ?? "Action processed.",
          createdAt: new Date().toISOString(),
        });
        return;
      }

      const advisorResponse = await fetch("/api/ai/advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model,
          question: prompt,
          scopeId: props.scopeId,
          history,
          language: props.language ? { code: props.language } : undefined,
          currency: props.currency,
        }),
      });

      const advisorData = (await advisorResponse.json()) as AdvisorResponse;
      if (!advisorResponse.ok) {
        const diagnostics = advisorData.attemptSummary ? ` ${advisorData.attemptSummary}` : "";
        throw new Error(`${advisorData.error ?? "Unable to generate advisor reply."}${diagnostics}`);
      }

      setActionState(null);
      setLastWarning(advisorData.warning ?? advisorData.autoSelectionNote ?? "");
      appendMessage({
        role: "assistant",
        content: advisorData.answer ?? "No answer returned.",
        createdAt: advisorData.generatedAt ?? new Date().toISOString(),
      });
    } catch (error) {
      appendMessage({
        role: "assistant",
        content: error instanceof Error ? error.message : "Unexpected AI error.",
        createdAt: new Date().toISOString(),
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <div style={{ display: "grid", gap: 16 }}>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
        <label>
          Model
          <select value={model} onChange={(event) => setModel(event.target.value)} style={{ marginLeft: 8 }}>
            {modelOptions.map((entry) => (
              <option key={entry.id} value={entry.id}>
                {entry.label}
              </option>
            ))}
          </select>
        </label>
        <span>{selectedModel.specialty}</span>
        {actionState ? <span>Pending action: {actionState.operation}</span> : null}
      </div>

      {lastWarning ? (
        <div style={{ padding: 12, border: "1px solid #d4d4d8" }}>
          {lastWarning}
        </div>
      ) : null}

      <div style={{ display: "grid", gap: 12 }}>
        {messages.map((message, index) => (
          <div
            key={`${message.createdAt}-${index}`}
            style={{
              border: "1px solid #d4d4d8",
              padding: 12,
              background: message.role === "assistant" ? "#fafafa" : "#eef6ff",
            }}
          >
            <strong>{message.role === "assistant" ? "Assistant" : "You"}</strong>
            <div style={{ whiteSpace: "pre-wrap", marginTop: 8 }}>{message.content}</div>
          </div>
        ))}
      </div>

      <textarea
        value={question}
        onChange={(event) => setQuestion(event.target.value)}
        rows={6}
        placeholder="Ask a question or give an action instruction."
      />

      <div style={{ display: "flex", gap: 12 }}>
        <button type="button" onClick={send} disabled={sending || question.trim().length === 0}>
          {sending ? "Working..." : "Send"}
        </button>
        <button
          type="button"
          onClick={() => {
            setMessages([]);
            setActionState(null);
            setLastWarning("");
          }}
          disabled={sending || messages.length === 0}
        >
          Clear
        </button>
      </div>
    </div>
  );
}
