# Integration Playbook

Use this checklist when copying the templates into another app.

## 1. Define the boundary

Decide which messages should stay read-only and which should become actions.

- Advisor examples:
  - analysis
  - comparison
  - forecasting
  - recommendations
  - explanation of domain state
- Action examples:
  - create
  - update
  - delete
  - log payment
  - reconcile
  - schedule

Do not collapse both paths into one route. That makes confirmation and testing harder.

## 2. Build a compact domain snapshot

The advisor route should receive a synthetic snapshot, not a raw database dump.

Good snapshot fields:

- key totals
- top categories or segments
- recent items
- derived KPIs
- scoped entities
- domain-specific statements, summaries, or computed views

Bad snapshot fields:

- thousands of rows
- large unused text blobs
- secrets
- internal-only fields the model does not need

## 3. Keep model selection separate

Copy `assets/agent-models.ts` into something like `lib/ai/agent-models.ts`.

Then:

- keep `auto`, `fast`, and `thinking` profiles
- prefer free models first
- treat model fallback as a feature, not an edge case
- expose the catalog via `GET /api/ai/advisor`

## 4. Wire the advisor route

Copy `assets/advisor-route.ts` into `app/api/ai/advisor/route.ts`.

Replace these stubs:

- `getAuthContext`
- `buildDomainSnapshot`
- `buildSystemPrompt`

Keep these behaviors:

- `zod` validation
- string-or-array assistant text extraction
- retryable error detection
- fallback model loop
- JSON snapshot embedded in the final user message

## 5. Wire the action route

Copy `assets/action-agent-route.ts` into `app/api/ai/action-agent/route.ts`.

Implement the `domainAgent` adapter:

- `buildExtractorPrompt`
- `listKnownEntities`
- `normalizeDraft`
- `getMissingFields`
- `buildMissingReply`
- `buildConfirmationReply`
- `executeConfirmedAction`

Use the adapter to keep domain logic out of the generic route loop.

## 6. Wire the client

Copy `assets/chat-client.tsx` only if you want a portable starting point.

The key behavior is:

1. send message to action route first
2. if `handled: true`, render that reply and persist returned state
3. if `handled: false`, call the advisor route

Keep no more than the last 24 turns unless you have a strong reason to widen history.

## 7. Add environment variables

Minimum:

```env
OPENROUTER_API_KEY=sk-or-your-openrouter-key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Optional model override:

```env
OPENROUTER_ACTION_MODEL=openai/gpt-oss-20b:free
```

If your app still needs a second provider for OCR or fallback extraction, add it separately. Do not mix provider concerns into the core OpenRouter route unless you need that redundancy.

## 8. Test the real risks

Run these checks end to end:

- advisor answers using scoped app data
- short prompts select a fast model
- complex prompts can fall back to a thinking model
- action flow asks for missing fields
- `confirm` executes exactly once
- `cancel` clears pending state
- ambiguous targets ask for clarification instead of mutating the wrong item
- unavailable model returns diagnostics and uses fallback

## 9. Porting from expensev2

If you want near-identical behavior to this repo:

- keep the advisor read-only
- keep the action agent first in the client
- keep a JSON snapshot in the advisor prompt
- compute a domain-specific "books-like" synthetic summary if your app has one
- keep confirmation text explicit and machine-detectable
