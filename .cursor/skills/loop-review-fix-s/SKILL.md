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

Read [principles.md](../oneshot-s/principles.md) for evidence and budget rules.

## 0. Brief

Frozen **goal**, **done-when**, **failure case**, **proof** (kind + link when known), **task shape**, and **Review rigor** (plus **review rigor waived** if oneshot set it) from plan-s / orchestrator. If invoked alone, restate or ask once for what is missing.

Do not shrink done-when between passes.

## 1. Budget

Read `harness/LOCAL.md` for **`review place`** and **`review count`** (defaults: **same chat**, **1**).

- **review-s** — honor **review place**. Fresh subagent gets only: goal, done-when, proof, `git diff`. No build narrative.
- **fix-s** — this chat (**inherit**).
- **review count** defaults to **1** if the pin is missing.

**Docs-only** applies only when **every** change in scope is docs, kit markdown under `docs/`, or skills prose—then force **review count: 1** for this loop even if LOCAL says 2. Mixed product-code + docs diffs follow plan **Review rigor** and LOCAL; do not skim code because part of the slice is markdown.

If the brief includes **review rigor waived**, pass 1 may stay at one reviewer; say so in the report. Waive does not excuse skipping evidence on product code.

One subagent at a time.

## 2. Loop

You own the todos.

### Review pass structure

**Pass 1** when `review count` is **2** and not docs-only:

1. Run **review-s** once (first reviewer).
2. Run **review-s** again (second reviewer). When **`review place: fresh subagent`**, second leg is a **fresh** subagent with the same brief inputs. When **same chat**, new turn with goal, done-when, proof, and `git diff` only—no build narrative (weaker independence).
3. Merge finding tables: keep a row only if **at least one** pass showed it with evidence. Drop duplicates.

**Pass 1** when `review count` is **1** (or docs-only):

1. Run **review-s** once.

**Any pass:**

- **No findings** → exit **clean**.
- Surviving high/medium **yes** rows → **fix-s**, then another review pass.

**Pass 2 and 3:** always **one** reviewer (fresh if LOCAL **review place** is **fresh subagent**), even when `review count` was 2 on pass 1. Do not re-litigate with a panel after a fix.

### Stop without clean

- **3** review passes and findings remain → report open rows. Do not ship.
- Same **premise** fails twice → name the premise and stop. Track the premise each review pass uses for "done"; two consecutive passes disproving the same premise counts as two fails on that premise.

## 3. Report

| Field | Value |
|-------|--------|
| Outcome | **clean** / **stopped** |
| Review passes | count |
| Reviewers used | 1 or 2 on pass 1 |
| Premise | if stopped on premise |
| Open findings | if stopped on cap |

**When clean:** orchestrator runs `docs-update-s` then `push-s` (gate + push `main`). This skill does not.

**When stopped:** return the table only. No docs-update, no push, unless the human asks this turn.