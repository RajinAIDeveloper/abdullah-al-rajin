# expensev2 AI Map

This repo uses two separate AI paths behind one chat UI.

## Main flow

1. `components/dashboard/ai-advisor.tsx`
   - Renders the chat UI, model selector, prompt shortcuts, and message history.
   - Sends every user message to `/api/ai/bookkeeper` first.
   - If the bookkeeper route returns `handled: true`, it stays in the action flow.
   - If the bookkeeper route returns `handled: false`, it calls `/api/ai/advisor`.

2. `app/dashboard/advisor/page.tsx`
   - Guards the page behind app auth and onboarding.
   - Passes an optional `accountId` scope into the client.

## Read-only advisor path

- `app/api/ai/advisor/route.ts`
  - Validates request shape with `zod`.
  - Loads the authenticated app user.
  - Builds a financial snapshot from:
    - `listAccounts`
    - `listCategories`
    - `listExpenses`
    - `getWealthDashboard`
    - `generateBooksSnapshot`
  - Injects that snapshot as JSON into the final user message.
  - Uses OpenRouter chat completions.
  - Supports:
    - model catalog `GET`
    - model selection `POST`
    - auto model resolution
    - retry and fallback across multiple models
    - warning metadata when a fallback model is used

- `lib/ai/advisor-models.ts`
  - Declares the model catalog.
  - Marks models as `auto`, `fast`, or `thinking`.
  - Uses heuristics to select a model from the question text.
  - Prefers free models and then expands to the full candidate list.

- `lib/books.ts`
  - Turns raw wealth totals into accounting context.
  - Produces:
    - chart of accounts
    - general ledger entries
    - adjustment entries
    - unadjusted and adjusted trial balance
    - balance sheet
    - profit and loss
    - cash flow
  - This is the key reason the advisor is more useful than a simple "send rows to the model" design.

## Structured action path

- `app/api/ai/bookkeeper/route.ts`
  - Uses a strict JSON extractor prompt.
  - Defaults to `openai/gpt-oss-20b:free` through OpenRouter.
  - Optionally falls back to Gemini if configured.
  - Maintains a state machine:
    - `collecting`
    - `ready_for_confirmation`
  - Merges partial drafts over multiple turns.
  - Detects `confirm` and `cancel`.
  - Uses deterministic helpers to:
    - ask for missing fields
    - resolve ambiguous targets
    - execute writes through normal data functions

- `lib/data/expenses.ts` and `lib/data/wealth.ts`
  - Provide the real write operations.
  - The model never touches Prisma directly.
  - Bookkeeper helpers map extracted fields into these functions.

## Specialized extractor routes

These follow the same "strict JSON only" pattern:

- `app/api/ai/expense-input/route.ts`
- `app/api/ai/asset-input/route.ts`
- `app/api/ai/liability-input/route.ts`
- `app/api/ai/invoice/route.ts` uses Gemini for OCR-style extraction

They are narrower than the chat bookkeeper route, but they show the same design rule:

- constrain the output schema
- validate with `zod`
- keep execution outside the model

## Why the pattern works

- The advisor and action agent are separated.
- The advisor sees derived accounting context, not only raw entities.
- The action agent never mutates without confirmation.
- Entity matching and execution are deterministic.
- OpenRouter model selection and fallback are explicit.
- The client can show both conversational replies and operational confirmation states.
