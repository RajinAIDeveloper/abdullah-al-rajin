---
name: openrouter-free-app-agents
description: Implement or port chat-based advisor and structured action agents in a TypeScript or Next.js app using OpenRouter free models. Use when Codex needs to add an AI advisor that answers against app data, a JSON-only action agent that collects missing fields and confirms before mutating data, OpenRouter model auto-routing and fallback, or copy-paste templates for the same architecture used in expensev2.
---

# OpenRouter Free App Agents

## Overview

Use this skill to recreate the `expensev2` AI pattern in another app:

- a read-only advisor that reasons over a computed domain snapshot
- a structured action agent that extracts intent as JSON, asks focused follow-up questions, and executes only after explicit confirmation

Keep all reads and writes inside your normal service layer. Let the model classify, extract, summarize, and explain. Do not let the model perform mutations directly.

## Workflow

1. Read `references/expensev2-map.md` to understand the source implementation.
2. Read `references/integration-playbook.md` before adapting the templates.
3. Copy these assets into the target app:
   - `assets/agent-models.ts`
   - `assets/advisor-route.ts`
   - `assets/action-agent-route.ts`
   - `assets/chat-client.tsx` if you also want a basic UI
4. Replace the adapter stubs:
   - auth lookup
   - domain snapshot builder
   - extraction context builder
   - missing-field rules
   - confirmation summary
   - deterministic execute function
5. Keep the advisor read-only. Route create, update, delete, payment, reconcile, or similar operations through the action agent.
6. Test the unhappy paths before shipping:
   - missing fields
   - ambiguous target
   - cancel
   - confirm
   - model fallback
   - empty or low-value context

## Implementation Rules

- Validate request payloads and extracted JSON with `zod`.
- Pass structured JSON context into prompts instead of long prose descriptions.
- Compute domain metrics before the advisor prompt when reasoning depends on them.
- Trim chat history aggressively. `expensev2` keeps at most 24 turns.
- Use strict JSON extraction prompts for action flows.
- Require explicit confirmation before any mutation.
- Keep fallback order deterministic and prefer free models first.
- Return model diagnostics when fallbacks happen so the UI can surface them.
- Prefer existing domain services or repositories for writes instead of embedding ORM logic in AI routes.

## Resource Map

- `references/expensev2-map.md`: file-by-file map of how the current repo's advisor works.
- `references/integration-playbook.md`: adaptation checklist for another app.
- `assets/agent-models.ts`: OpenRouter free-model registry plus auto-routing heuristics.
- `assets/advisor-route.ts`: read-only analysis route template.
- `assets/action-agent-route.ts`: JSON extractor plus confirmation loop template.
- `assets/chat-client.tsx`: minimal React client that tries the action route first and falls back to the advisor.

## Copy-Paste Notes

- The templates are intentionally generic and contain a small number of required stubs.
- Replace `getAuthContext`, `buildDomainSnapshot`, and the `domainAgent` adapter before use.
- If your app is not financial, keep the architecture and swap the domain nouns, snapshot fields, and operation names.
