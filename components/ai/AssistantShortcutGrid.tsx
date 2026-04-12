"use client";

import type { LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

type ShortcutItem = {
  icon: LucideIcon;
  label: string;
  description: string;
  prompt: string;
};

type AssistantShortcutGridProps = {
  items: ShortcutItem[];
  onSelect: (prompt: string) => void;
};

export function AssistantShortcutGrid({ items, onSelect }: AssistantShortcutGridProps) {
  return (
    <div className="grid grid-cols-2 gap-2.5">
      {items.map((item) => (
        <Button
          key={item.label}
          type="button"
          variant="outline"
          onClick={() => onSelect(item.prompt)}
          className="h-auto flex-col items-start rounded-2xl px-3 py-3 text-left"
        >
          <span className="mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]">
            <item.icon className="h-4 w-4" />
          </span>
          <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">{item.label}</span>
          <span className="mt-1 whitespace-normal text-xs leading-5 text-slate-500 dark:text-slate-400">
            {item.description}
          </span>
        </Button>
      ))}
    </div>
  );
}
