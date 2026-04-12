"use client";

import { Button } from "@/components/ui/button";

type AssistantQuickPromptsProps = {
  prompts: string[];
  onSelect: (prompt: string) => void;
};

export function AssistantQuickPrompts({ prompts, onSelect }: AssistantQuickPromptsProps) {
  return (
    <div>
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
        Popular Prompts
      </p>
      <div className="flex flex-wrap gap-2">
        {prompts.map((prompt) => (
          <Button
            key={prompt}
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onSelect(prompt)}
            className="h-auto whitespace-normal rounded-full border-slate-300 bg-white/80 px-3 py-2 text-left leading-5 dark:border-slate-700 dark:bg-slate-950/70"
          >
            {prompt}
          </Button>
        ))}
      </div>
    </div>
  );
}
