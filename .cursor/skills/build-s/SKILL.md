---
name: build-s
description: >-
  sidestack /build-s — implement done-when after /plan-s. Part of /oneshot-s only.
disable-model-invocation: true
---

# build-s

**Job:** implement. **Not:** plan, review, or ship.

Same chat after `/plan-s` when oneshot-s is in ship mode.

## 0. Contract

plan-s **done when** + §4 build constraints.

## 1. Rules

From `harness/LOCAL.md` **Build constraints**:

- Only done-when. No drive-by refactors.
- UI/runtime guards on changed paths when LOCAL requires them.
- **No** full toolchain (build, lint, tests) until **`/pr-s`**. ReadLints OK.

## 2. Done

Done-when met → list files changed, gaps, then **`/review-s`** (no self-review).