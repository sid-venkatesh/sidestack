---
name: oneshot-s
description: >-
  sidestack router — plan→PR in one chat (/oneshot-s), or read-only answer after
  /plan-s. Not Cursor /goal or /review.
disable-model-invocation: true
---

# oneshot-s (router)

Kit **1.2**. Index: `harness/HARNESS.md`. Repo pins: `harness/LOCAL.md`.

One message: goal + done-when (or a clear question).

## Read-only

If the request is **only** a question, explanation, or look (no code or docs to ship this turn):

1. `/plan-s` — discover and answer
2. **Stop.** No build-s, review, docs update, or PR.

## Ship pipeline

Otherwise, todo list:

1. `/plan-s`
2. `/build-s`
3. `/review-s` (prefer fresh subagent)
4. `/fix-s` if needed — max **3** review⇄fix rounds
5. `/docs-update-s` after **No findings**
6. `/pr-s`

Not Cursor `/goal` or built-in `/review`.

Safety: **no push `main`**, no merge, no deploy unless human asks this turn; follow `harness/LOCAL.md` for localhost, secrets, and extra don’t-dos.