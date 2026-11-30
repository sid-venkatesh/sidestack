---
name: plan-s
description: >-
  sidestack /plan-s — scope and done-when, no code. Part of /oneshot-s only.
disable-model-invocation: true
---

# plan-s

**Job:** think. **Not:** implement, review, or ship. No product code. No full toolchain.

Same chat then **`/build-s`** when oneshot-s is in ship mode.

## 0. Fresh intent

One-sentence goal — contract for build-s / review-s / fix-s / docs-update-s / pr-s.

For read-only requests, answer the question; done-when may be “question answered with evidence.”

## 1. Discover (minimum)

Read `harness/LOCAL.md` **Discover** + paths for the area being changed. Add project docs the LOCAL file names.

## 2. Output

Scope, **done when**, touch points, out of scope, risks, build constraints (§4).

## 3. Plan lean

Constraints, not line-by-line spec. **small** vs **wide**.

## 4. Carry into build-s (same chat, ship mode only)

From `harness/LOCAL.md` **Build constraints**, including:

- Only done-when. No drive-by refactors.
- **No push `main`**; ship branch + PR via **`/pr-s`**.
- UI/runtime guards on changed paths when LOCAL requires them.
- No full toolchain until **`/pr-s`**. ReadLints OK.

Read-only → deliver answer and stop. Ship mode → hand off to **`/build-s`** (no self-implement in plan-s).