---
name: oneshot-s
description: >-
  sidestack orchestrator — full plan→PR in one chat (/oneshot-s), or read-only
  answer after /plan-s. Not Cursor /goal or /review.
disable-model-invocation: true
---

# oneshot-s (orchestrator)

Kit **1.0**. Index: `harness/HARNESS.md`. Repo pins: `harness/LOCAL.md`.

One message: goal + done-when (or a clear question).

## Read-only

If the request is **only** a question, explanation, or look (no code or docs to ship this turn):

1. `/plan-s` — discover and answer
2. **Stop.** No build, review, sync, or push.

## Ship pipeline

Otherwise, todo list:

1. `/plan-s` then **build** (plan-s §4 + `harness/LOCAL.md`)
2. `/review-s` (prefer fresh subagent)
3. `/fix-s` if needed — max **3** review⇄fix rounds
4. `/sync-s` after **No findings**
5. `/push-s`

Not Cursor `/goal` or built-in `/review`.

Safety: **no push `main`**, no deploy unless human asks this turn; follow `harness/LOCAL.md` for localhost, secrets, and extra don’t-dos.