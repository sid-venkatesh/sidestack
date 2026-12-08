---
name: oneshot-s
description: >-
  sidestack main entry. Runs plan through gate + push main for one goal, or
  answers a read-only question. Child skills can be invoked alone. Not Cursor
  /goal or /review.
disable-model-invocation: true
---

# oneshot-s

Kit **2.4.2**. Index: `docs/HARNESS.md` when present (sidestack kit repo); else project README. Pins: `harness/LOCAL.md` (per project).

This is the main entry. `/plan-s`, `/build-s`, `/loop-review-fix-s`, `/review-s`, `/fix-s`, `/docs-update-s`, and `/push-s` also work alone. Ship lands on **`main`** via **`/push-s`** only (no PRs).

**Only `/oneshot-s` auto-chains phases.** When the human invokes any other `-s` skill by name, run **that skill only**, hit its exit, and **stop** — do not Read or follow the next phase unless the human invokes `/oneshot-s`.

Read [principles.md](./principles.md) when a phase needs a named rule.

## Call a child

A phase runs only after you Read the phase skill and follow it. **While orchestrating oneshot**, after a phase exits, continue to the next ship-loop phase when the table below says so. **Cursor:** `.cursor/skills/<phase>/SKILL.md`. **Canonical source:** `skills/<phase>/SKILL.md` (edit there; run `npm run sync:cursor` in this repo). Do not run from memory. Do not skip a phase.

You create the todo list. After fit is **Sure**, write one todo per phase for this **slice**, then add build checklist items from plan-s **task shape**. Freeze goal, done-when, proof, task shape, and **Review rigor** from plan-s.

| Phase | Exit |
|-------|------|
| plan-s | Fit, task shape, done-when, slice list |
| build-s | This slice's done-when met; files and gaps listed |
| loop-review-fix-s | **clean** or **stopped** |
| docs-update-s | Goal pass or fail; docs touched or **none** |
| push-s | **`main` commit** + proof on CI/commit, test link |

## Run phases

Phases run in **this chat** (**inherit** the chat model). Read `harness/LOCAL.md` for **review place** and **review count**. When LOCAL says **fresh subagent** for review, spawn one reviewer with the review brief only — never pass the build narrative.

One subagent at a time.

## 1. Fit

Read and follow `plan-s`.

- **Sure, one slice** — ship loop once.
- **Sure, several slices** — ship slice 1 only; next slice after **`push-s`** exit for the previous one.
- **Not sure** — stop. No build.

## Ship completion (hard)

You are in a **ship run** only when the human invokes **`/oneshot-s`** with a shippable goal and plan fit is **Sure**.

On a ship run: **build → loop-review-fix → docs-update → push-s** through **`push-s`** exit (**`main` pushed**, proof attached). **No PRs.** Do not stop after build or docs waiting for another command.

| Allowed stop | When |
|--------------|------|
| After `plan-s` | Read-only **look**, or fit **Not sure** |
| After `loop-review-fix-s` | **stopped** — do not push |
| After `push-s` | **`main`** updated; report commit + test link |

Human “do not commit unless asked” **does not** block **`/push-s`** on a ship run — **`/oneshot-s`** through **Sure** is the ask.

## Ship loop (this slice)

1. `build-s`.
2. **Review rigor gate** — bump/waive when plan requires **review count: 2** + fresh subagent and LOCAL is leaner.
3. `loop-review-fix-s` with frozen brief.
4. **clean** → `docs-update-s`, then **`push-s`** (gate + push **`main`**). **stopped** → report; no push.

## Read-only

**Task shape look** from plan-s: answer and stop.

## Bar

Smallest change that meets done-when. See principles.md.

## Safety

**`/push-s`** on a ship run pushes to **`main`** after the gate. No production deploy unless the human asks this turn. Follow `harness/LOCAL.md`.