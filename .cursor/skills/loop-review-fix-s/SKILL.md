---
name: loop-review-fix-s
description: >-
  sidestack /loop-review-fix-s — loop review then fix until clean or stop.
  Callable alone; /oneshot-s runs it after build-s.
disable-model-invocation: true
---

# loop-review-fix-s

**Job:** orchestrate **review-s** and **fix-s** until the tree is clean or the loop stops. **Not:** author on review, not re-plan, not ship.

`/review-s` and `/fix-s` still work alone. This skill runs the loop for you.

## 0. Brief

You need a frozen **goal** (one line), **done-when**, and **proof** from plan-s. If the user invoked this skill alone, restate what you have or ask once for what is missing.

Do not shrink done-when between passes.

## 1. Slots

Read `~/.cursor/rules/sidestack-setup.mdc`.

- **review-s** — **`review`** + **`review place`**. Fresh subagent: only goal, done-when, proof, and `git diff`. No build narrative. Slug on subagent when `review` is not **inherit**.
- **fix-s** — **`build`** slot.

See **Run a slot** in `oneshot-s/SKILL.md` if a subagent is required.

## 2. Loop

You own the todos. The user does not call review-s and fix-s by hand.

Each **review pass:**

1. Read and follow `review-s`.
2. **No findings** → exit **clean**. Report and stop the loop.
3. Surviving high/medium **yes** rows → read and follow `fix-s`, then another review pass.

**Stop without clean:**

- **3** review passes and findings remain → report open rows. Do not ship.
- The same **premise** fails twice → name the premise and stop.

Track the premise each pass uses for "done." If two consecutive reviews disprove the same premise, that counts as two fails on the same premise.

## 3. Report

| Field | Value |
|-------|--------|
| Outcome | **clean** / **stopped** |
| Review passes | count |
| Premise | if stopped on premise |
| Open findings | if stopped on cap |

**When clean:** orchestrator runs `docs-update-s` then `pr-s`. This skill does not.

**When stopped:** return the table only. No docs-update-s, no pr-s, unless the human asks this turn.