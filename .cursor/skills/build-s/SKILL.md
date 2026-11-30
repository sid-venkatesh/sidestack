---
name: build-s
description: >-
  sidestack /build-s — implement the current PR's done-when after /plan-s.
  Callable alone; /oneshot-s is the main entry.
disable-model-invocation: true
---

# build-s

**Job:** implement. **Not:** plan, review, or ship.

Run on the **`build`** slot from `~/.cursor/rules/sidestack-setup.mdc`: **inherit** in this chat, else one subagent with that slug and this skill.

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