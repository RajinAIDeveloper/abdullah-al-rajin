"use client";

import { Bot, User } from "lucide-react";
import Markdown from "react-markdown";

import { cn } from "@/lib/utils";

type AssistantMessageProps = {
  role: "user" | "assistant";
  content: string;
};

export function AssistantMessage({ role, content }: AssistantMessageProps) {
  const isAssistant = role === "assistant";

  return (
    <div
      className={cn(
        "group relative max-w-[92%] rounded-2xl px-4 py-3",
        isAssistant
          ? "self-start bg-slate-50 text-slate-800 dark:bg-slate-900/60 dark:text-slate-100"
          : "ml-auto self-end bg-blue-600 text-white",
      )}
    >
      <div
        className={cn(
          "mb-1.5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em]",
          isAssistant ? "text-slate-400 dark:text-slate-500" : "text-blue-200",
        )}
      >
        {isAssistant ? <Bot className="h-3 w-3" /> : <User className="h-3 w-3" />}
        {isAssistant ? "Advisor" : "You"}
      </div>

      {isAssistant ? (
        <div className="assistant-markdown text-sm leading-relaxed">
          <Markdown
            components={{
              p: ({ children }) => <p className="my-1.5 leading-relaxed">{children}</p>,
              strong: ({ children }) => <strong className="font-bold">{children}</strong>,
              em: ({ children }) => <em className="italic">{children}</em>,
              ul: ({ children }) => <ul className="my-1.5 ml-4 list-disc space-y-0.5">{children}</ul>,
              ol: ({ children }) => <ol className="my-1.5 ml-4 list-decimal space-y-0.5">{children}</ol>,
              li: ({ children }) => <li className="leading-relaxed">{children}</li>,
              h1: ({ children }) => <h3 className="mt-3 mb-1.5 text-base font-bold">{children}</h3>,
              h2: ({ children }) => <h3 className="mt-3 mb-1.5 text-base font-bold">{children}</h3>,
              h3: ({ children }) => <h4 className="mt-2 mb-1 text-sm font-bold">{children}</h4>,
              a: ({ href, children }) => (
                <a href={href} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300">
                  {children}
                </a>
              ),
              code: ({ children }) => (
                <code className="rounded bg-slate-200 px-1.5 py-0.5 text-xs font-mono dark:bg-slate-800">{children}</code>
              ),
              pre: ({ children }) => (
                <pre className="my-2 overflow-x-auto rounded-lg bg-slate-100 p-3 text-xs dark:bg-slate-800">{children}</pre>
              ),
              table: ({ children }) => (
                <div className="my-2 overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
                  <table className="min-w-full text-xs">{children}</table>
                </div>
              ),
              thead: ({ children }) => <thead className="bg-slate-100 dark:bg-slate-800">{children}</thead>,
              th: ({ children }) => <th className="px-3 py-2 text-left text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">{children}</th>,
              td: ({ children }) => <td className="border-t border-slate-200 px-3 py-2 dark:border-slate-700">{children}</td>,
              hr: () => <hr className="my-3 border-slate-200 dark:border-slate-700" />,
              blockquote: ({ children }) => (
                <blockquote className="my-2 border-l-3 border-blue-400 pl-3 italic text-slate-600 dark:text-slate-400">{children}</blockquote>
              ),
            }}
          >
            {content}
          </Markdown>
        </div>
      ) : (
        <div className="text-sm leading-relaxed">{content}</div>
      )}
    </div>
  );
}
