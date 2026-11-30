---
name: plan-s
description: >-
  sidestack /plan-s — scope and done-when, no code. Part of /oneshot-s only.
disable-model-invocation: true
---

# plan-s

**Job:** think. **Not:** implement, review, or ship. No product code. No full toolchain.

Same chat then **build** when oneshot-s is in ship mode (no phase `.md` drops).

## 0. Fresh intent

One-sentence goal — contract for review-s / fix-s / sync-s / push-s.

For read-only requests, answer the question; done-when may be “question answered with evidence.”

## 1. Discover (minimum)

Read `harness/LOCAL.md` **Discover** + paths for the area being changed. Add project docs the LOCAL file names.

## 2. Output

Scope, **done when**, touch points, out of scope, risks, build constraints (§4).

## 3. Plan lean

Constraints, not line-by-line spec. **small** vs **wide**.

## 4. Carry into build (same chat, ship mode only)

From `harness/LOCAL.md` **Build constraints**, including:

- Only done-when. No drive-by refactors.
- **No push `main`**; ship branch + PR via `/push-s`.
- UI/runtime guards on changed paths when LOCAL requires them.
- No full toolchain until `/push-s`. ReadLints OK.

Done-when met → list changes, gaps, then `/review-s` (no self-review). Read-only → deliver answer and stop.