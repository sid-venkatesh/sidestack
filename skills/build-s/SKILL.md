---
name: build-s
description: >-
  sidestack /build-s — implement the current slice's done-when after /plan-s.
  Callable alone; /oneshot-s is the main entry.
disable-model-invocation: true
---

# build-s

**Job:** implement. **Not:** plan, review, or ship.

Run on the **`build`** slot from `~/.cursor/rules/sidestack-setup.mdc`: **inherit** in this chat, else one subagent with that slug and this skill.

## 0. Contract

plan-s **done when**, **failure case**, **task shape**, **proof** kind, and §2 rules below. Produce or wire the artifact CI/cloud will upload when LOCAL defines how.

## 1. Procedure

Read the shape file next to this skill and follow it:

| shape | file |
|-------|------|
| bug | `bug.md` |
| feature | `feature.md` |
| refactor | `refactor.md` |
| perf | `bug.md` (measured done-when) |

## 2. Rules

From `harness/LOCAL.md` **Build constraints**:

- Only done-when. No drive-by refactors.
- UI/runtime guards on changed paths when LOCAL requires them.
- **No** full toolchain until **`/push-s`**. ReadLints OK.

## 3. Exit (stop here)

Done-when met → list files changed and gaps. **Stop.** Do not invoke review or loop — only **`/oneshot-s`** (or the human invoking **`/loop-review-fix-s`** / **`/review-s`**) runs review next.