"use client";

import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import {
  Bot,
  BriefcaseBusiness,
  ChevronDown,
  ChevronUp,
  Divide,
  FolderKanban,
  GraduationCap,
  Loader2,
  Mail,
  MessageSquareText,
  RotateCcw,
  SendHorizonal,
  Sparkles,
} from "lucide-react";
import { usePathname, useRouter } from "next/navigation";

import { AssistantMessage } from "@/components/ai/AssistantMessage";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { DEFAULT_AGENT_MODEL } from "@/lib/ai/agent-models";
import { PORTFOLIO_ADVISOR_QUICK_PROMPTS } from "@/lib/portfolio-assistant-data";
import { type PortfolioToolAction } from "@/lib/ai/portfolio-agent";
import { cn } from "@/lib/utils";

type Message = {
  role: "user" | "assistant";
  content: string;
  createdAt: string;
};

type AdvisorResponse = {
  answer?: string;
  generatedAt?: string;
  action?: PortfolioToolAction;
  error?: string;
  attemptSummary?: string;
};

const primaryShortcuts = [
  {
    icon: FolderKanban,
    label: "Projects",
    prompt: "Show me Abdullah's best projects.",
  },
  {
    icon: BriefcaseBusiness,
    label: "What He Builds",
    prompt: "What can Abdullah help a client build?",
  },
  {
    icon: GraduationCap,
    label: "Credentials",
    prompt: "Take me to the certifications page.",
  },
  {
    icon: Mail,
    label: "Contact",
    prompt: "Take me to the contact section.",
  },
] as const;

function buildUrl(path: string, hash?: string, query?: Record<string, string>) {
  const search = new URLSearchParams(query ?? {}).toString();
  return `${path}${search ? `?${search}` : ""}${hash ? `#${hash}` : ""}`;
}

export default function PortfolioAssistant() {
  const router = useRouter();
  const pathname = usePathname();
  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [question, setQuestion] = useState("");
  const [sending, setSending] = useState(false);
  const [showShortcuts, setShowShortcuts] = useState(true);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, sending]);

  // Auto-hide shortcuts once a conversation is active
  useEffect(() => {
    if (messages.length > 0) {
      setShowShortcuts(false);
    }
  }, [messages.length]);

  // Reset shortcuts visibility when opening fresh
  useEffect(() => {
    if (open && messages.length === 0) {
      setShowShortcuts(true);
    }
  }, [open, messages.length]);

  useEffect(() => {
    const handleOpen = (event: Event) => {
      const customEvent = event as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (customEvent.detail?.prompt) {
        setQuestion(customEvent.detail.prompt);
      }
    };

    window.addEventListener("portfolio-assistant:open", handleOpen as EventListener);
    return () => window.removeEventListener("portfolio-assistant:open", handleOpen as EventListener);
  }, []);

  const appendMessage = (message: Message) => {
    setMessages((current) => [...current, message].slice(-24));
  };

  const executeAction = (action: PortfolioToolAction | undefined) => {
    if (!action || typeof window === "undefined") return;

    if (action.type === "open_external") {
      if (action.target === "_self") {
        window.location.href = action.url;
      } else {
        window.open(action.url, action.target || "_blank", "noopener,noreferrer");
      }
      return;
    }

    const nextUrl = buildUrl(action.path, action.hash, action.query);
    const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;

    if (action.path === pathname && action.hash) {
      const target = document.getElementById(action.hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", nextUrl);
        return;
      }
    }

    if (currentUrl !== nextUrl) {
      router.push(nextUrl);
    }
  };

  const resetConversation = () => {
    setMessages([]);
    setQuestion("");
    setShowShortcuts(true);
  };

  const send = async (promptOverride?: string) => {
    const prompt = (promptOverride ?? question).trim();
    if (!prompt || sending) return;

    setOpen(true);
    appendMessage({
      role: "user",
      content: prompt,
      createdAt: new Date().toISOString(),
    });
    setQuestion("");
    setSending(true);

    const history = messages.slice(-24).map((message) => ({
      role: message.role,
      content: message.content,
    }));

    try {
      // Single unified call — the LLM answers, and the backend auto-detects
      // navigation intent from the question, returning an optional action.
      const response = await fetch("/api/ai/advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: DEFAULT_AGENT_MODEL,
          question: prompt,
          scopeId: pathname,
          history,
        }),
      });

      const data = (await response.json()) as AdvisorResponse;
      if (!response.ok) {
        const diagnostics = data.attemptSummary ? ` ${data.attemptSummary}` : "";
        throw new Error(`${data.error ?? "Unable to generate advisor reply."}${diagnostics}`);
      }

      appendMessage({
        role: "assistant",
        content: data.answer ?? "No answer returned.",
        createdAt: data.generatedAt ?? new Date().toISOString(),
      });

      // If the backend resolved a navigation action, execute it.
      if (data.action) {
        executeAction(data.action);
      }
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

  const handlePromptKeyDown = async (event: ReactKeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      await send();
    }
  };

  const canReset = messages.length > 0 || question.trim().length > 0;
  const hasConversation = messages.length > 0;

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          type="button"
          size="lg"
          className={cn(
            "fixed bottom-6 right-6 z-40 h-auto gap-3 rounded-full px-4 py-4 shadow-2xl transition-all duration-300 active:scale-95 group",
            "bg-gradient-to-br from-blue-600 to-indigo-700 hover:from-blue-500 hover:to-indigo-600 border-0",
            "shadow-blue-500/25",
            open ? "opacity-0 scale-90 pointer-events-none" : "opacity-100 scale-100"
          )}
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 group-hover:bg-white/20 transition-colors">
            <Bot className="h-6 w-6 text-white" />
          </div>
          <div className="hidden text-left sm:block">
            <div className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-100/80">AI Advisor</div>
            <div className="text-sm font-bold text-white">Ask Abdullah</div>
          </div>
        </Button>
      </SheetTrigger>

      <SheetContent
        className={cn(
          "flex flex-col border-0 p-0 shadow-2xl overflow-hidden",
          "bg-white/95 backdrop-blur-xl dark:bg-slate-950/95",
          "bottom-0 left-0 right-0 top-auto h-[92dvh] rounded-t-[2.5rem]",
          "sm:bottom-6 sm:right-6 sm:top-6 sm:left-auto sm:h-auto sm:max-h-[85vh] sm:w-[28rem] sm:rounded-[2rem]"
        )}
      >
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-blue-50/50 to-transparent dark:from-blue-950/20" />

        {/* ── Header ── */}
        <div className="relative shrink-0 border-b border-slate-100/50 px-6 pb-4 pt-4 dark:border-slate-800/50">
          <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-slate-200 dark:bg-slate-800 sm:hidden" />

          <SheetHeader className="gap-0 pr-10">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/20">
                <Bot className="h-6 w-6" />
              </div>
              <div className="min-w-0">
                <SheetTitle className="text-lg font-black tracking-tight text-slate-900 dark:text-white">
                  AI Advisor
                </SheetTitle>
                <SheetDescription className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  Online · How can I help you today?
                </SheetDescription>
              </div>
            </div>
          </SheetHeader>
        </div>

        {/* ── Scrollable body ── */}
        <div
          ref={scrollContainerRef}
          className="relative flex-1 overflow-y-auto overscroll-contain scroll-smooth px-2"
        >
          {/* Shortcuts section */}
          <div className="mt-4 px-4 sm:px-4">
            {hasConversation && (
              <button
                type="button"
                onClick={() => setShowShortcuts(!showShortcuts)}
                className="mb-2 flex w-full items-center justify-between rounded-xl bg-slate-50/50 px-3 py-2 text-xs font-bold uppercase tracking-widest text-slate-400 transition-colors hover:bg-slate-100 dark:bg-slate-900/50 dark:text-slate-500 dark:hover:bg-slate-900"
              >
                <span className="flex items-center gap-2">
                  <Sparkles className="h-3 w-3 text-blue-500" />
                  Quick Actions
                </span>
                {showShortcuts ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>
            )}

            {showShortcuts && (
              <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                {!hasConversation && (
                  <div className="mb-4 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-blue-600/70 dark:text-blue-400/70">
                    <Sparkles className="h-3 w-3" />
                    Recommended Actions
                  </div>
                )}

                <div className="flex flex-wrap gap-2 pb-2">
                  {primaryShortcuts.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => void send(item.prompt)}
                      className="group flex flex-1 min-w-[120px] items-center gap-3 rounded-2xl border border-slate-200 bg-white/50 p-3 text-left transition-all hover:border-blue-400 hover:bg-blue-50/50 hover:shadow-sm active:scale-95 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-blue-700 dark:hover:bg-blue-900/20"
                    >
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors dark:bg-blue-950 dark:text-blue-400">
                        <item.icon className="h-4 w-4" />
                      </div>
                      <span className="text-sm font-bold text-slate-700 dark:text-slate-200">{item.label}</span>
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {PORTFOLIO_ADVISOR_QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void send(prompt)}
                      className="rounded-full border border-slate-200 bg-slate-50/50 px-3.5 py-1.5 text-xs font-semibold text-slate-500 transition-all hover:border-blue-200 hover:bg-white hover:text-blue-600 active:scale-95 dark:border-slate-800 dark:bg-slate-900/30 dark:text-slate-400 dark:hover:border-blue-900/50 dark:hover:text-blue-300"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Chat messages */}
          <div className="space-y-4 px-4 py-6">

            {!hasConversation && (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="relative mb-6">
                  <div className="absolute -inset-4 animate-pulse rounded-full bg-blue-500/10 dark:bg-blue-500/5" />
                  <div className="relative flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-50 to-indigo-50 shadow-inner dark:from-slate-900 dark:to-slate-800">
                    <MessageSquareText className="h-10 w-10 text-blue-500 drop-shadow-sm" />
                  </div>
                </div>
                <h3 className="text-lg font-black tracking-tight text-slate-900 dark:text-white">
                  Friendly Assistant
                </h3>
                <p className="mt-2 max-w-[18rem] text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                  Ask me anything about Abdullah&apos;s skills, projects, or professional experience.
                </p>
              </div>
            )}
            {messages.map((message, index) => (
              <AssistantMessage key={`${message.createdAt}-${index}`} role={message.role} content={message.content} />
            ))}

            {sending && (
              <div className="flex animate-pulse items-center gap-3 rounded-2xl bg-slate-50 p-4 dark:bg-slate-900/40">
                <Loader2 className="h-4 w-4 animate-spin text-blue-500" />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Thinking...</span>
              </div>
            )}

            <div ref={scrollEndRef} className="h-2" />
          </div>
        </div>

        {/* ── Sticky input bar ── */}
        <div className="relative shrink-0 border-t border-slate-100/50 bg-white/80 p-6 backdrop-blur-md dark:border-slate-800/50 dark:bg-slate-950/80">
          <div className="flex items-end gap-3 rounded-[2rem] border border-slate-200/60 bg-white p-2 pl-5 shadow-2xl shadow-slate-200/50 transition-all focus-within:border-blue-400 focus-within:shadow-blue-500/10 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none dark:focus-within:border-blue-700">
            <Textarea
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              onKeyDown={handlePromptKeyDown}
              rows={1}
              placeholder="Type your message..."
              className="h-11 min-h-[2.75rem] max-h-32 resize-none overflow-y-auto border-0 bg-transparent py-3 text-sm font-medium shadow-none focus-visible:ring-0 sm:text-base cursor-text pr-2"
            />

            <Button
              type="button"
              size="icon"
              onClick={() => void send()}
              disabled={sending || question.trim().length === 0}
              className="h-11 w-11 shrink-0 rounded-full bg-blue-600 shadow-lg shadow-blue-500/30 transition-all hover:bg-blue-700 active:scale-95 disabled:grayscale"
            >
              {sending ? <Loader2 className="h-5 w-5 animate-spin" /> : <SendHorizonal className="h-5 w-5" />}
            </Button>
          </div>

          <div className="mt-4 flex items-center justify-between px-2">
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-400">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-500" />
              AI is ready
            </div>

            {canReset && (
              <button
                type="button"
                onClick={resetConversation}
                disabled={sending}
                className="flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-widest text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 disabled:opacity-40 dark:text-slate-500 dark:hover:bg-slate-900 dark:hover:text-slate-300"
              >
                <RotateCcw className="h-3 w-3" />
                Clear Chat
              </button>
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
