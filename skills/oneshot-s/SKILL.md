---
name: oneshot-s
description: >-
  sidestack main entry. Runs plan through PR for one goal, or answers a
  read-only question. Child skills can be invoked alone. Not Cursor /goal
  or /review.
disable-model-invocation: true
---

# oneshot-s

Kit **2.3.2**. Index: `docs/HARNESS.md` when present (sidestack kit repo); else project README. Pins: `harness/LOCAL.md` (per project).

This is the main entry. `/setup-s`, `/plan-s`, `/build-s`, `/loop-review-fix-s`, `/review-s`, `/fix-s`, `/docs-update-s`, `/pr-s`, and `/merge-s` also work alone. `/merge-s` is not a ship-loop phase.

**Only `/oneshot-s` auto-chains phases.** When the human invokes any other `-s` skill by name, run **that skill only**, hit its exit, and **stop** — do not Read or follow the next phase unless the human invokes `/oneshot-s` (or starts a new ship run with `/oneshot-s`).

Read [principles.md](./principles.md) when a phase needs a named rule.

## Call a child

A phase runs only after you Read the phase skill and follow it. **While orchestrating oneshot**, after a phase exits, continue to the next ship-loop phase when the table below says so. **Cursor:** `.cursor/skills/<phase>/SKILL.md`. **Canonical source:** `skills/<phase>/SKILL.md` (edit there; run `npm run sync:cursor` in this repo). Do not run from memory. Do not skip a phase. The next phase starts only when this phase's exit is true.

You create the todo list. After the fit is **Sure**, write one todo per phase for this PR, then add build checklist items from plan-s **task shape** (from `build-s/<shape>.md` headings). Mark todos yourself. Freeze goal, done-when, proof, task shape, and **Review rigor** from plan-s.

| Phase | Exit |
|-------|------|
| setup-s | Saved setup file with review count |
| plan-s | Fit, task shape, done-when, PR list |
| build-s | This PR's done-when met; files and gaps listed |
| loop-review-fix-s | **clean** or **stopped** |
| docs-update-s | Goal pass or fail; docs touched or **none** |
| pr-s | PR URL, proof on the PR, approve when eligible |

## Run a slot

Read `~/.cursor/rules/sidestack-setup.mdc` for `plan`, `build`, `review`, `review place`, `review count`.

- **inherit** — run that phase in this chat, following the phase skill.
- **Any other value** — one subagent with that slug and the phase brief only. Never pass the build narrative to review.

| Phase | Slot line |
|-------|-----------|
| plan-s | `plan` |
| build-s | `build` |
| loop-review-fix-s | see that skill |

One subagent at a time.

## 0. Setup

On a ship run, Read and follow `setup-s` before plan-s. Read-only skips setup; plan in this chat with **inherit**.

## 1. Fit

Read and follow `plan-s` on the **plan** slot.

- **Sure, one PR** — ship loop once.
- **Sure, several PRs** — run the loop for PR 1 only; next PR after the previous PR URL exists.
- **Not sure** — stop. No build.

## Ship completion (hard)

You are in a **ship run** only when the human invokes **`/oneshot-s`** with a shippable goal and plan fit is **Sure** (after setup + plan inside that oneshot run).

On a ship run: run **build → loop-review-fix → docs-update → pr-s** through **`pr-s`** exit (PR URL). **Do not** stop after build, docs, or a local summary waiting for another human command. A lone **`/build-s`** or **“ship”** after **`/plan-s`** alone does **not** start a ship run — the human must invoke **`/oneshot-s`** (or invoke each phase skill in order themselves).

| Allowed stop | When |
|--------------|------|
| After `plan-s` | Read-only **look**, or fit **Not sure** (wait for confirm / Method Challenge) |
| After `loop-review-fix-s` | Exit **stopped** (say why); no PR |
| After `pr-s` | PR opened (or updated); report URL |

Human rules like “do not commit unless asked” **do not** block **`/pr-s`** on a **ship run** — invoking **`/oneshot-s`** through **Sure** is that ask. Still **never** push `main`, merge, or deploy unless the human asks **this turn**.

Skipping a phase, skipping the review loop, or “leaving changes uncommitted” without **stopped** is a skill violation, not frugality.

## Ship loop (this PR)

1. `build-s` on the **build** slot (reads `build-s/<shape>.md`).
2. **Review rigor gate** — skip the bump/waive ask when plan **proof** is **github-artifact** or **cloud-agent-video** (attested proof path). Otherwise, if plan-s set **Review rigor:** `review count: 2` + fresh subagent, read setup. When setup has `review count: 1` and/or `review place: same chat`, **ask once**: run **`/setup-s`** to bump, or **waive** lean review for this PR only. If they choose bump, Read and follow `setup-s` before the loop. If they waive explicitly, pass **review rigor waived** in the loop brief.
3. `loop-review-fix-s` with frozen brief + task shape (+ waived flag if any).
4. **clean** → `docs-update-s`, then `pr-s`. **stopped** → report; no PR.

## Read-only

**Task shape look** from plan-s: answer and stop.

## Bar

Smallest change that meets done-when. Production-ready for that change. See principles.md.

UI when unspecified: repo components or shadcn. No new design system in this kit.

## Safety

No push to `main`, no merge, no deploy unless the human asks this turn. Merging is **`/merge-s` only**, and that skill stays in the git repo it was started in. Follow `harness/LOCAL.md`.