---
name: oneshot-s
description: >-
  sidestack main entry. Runs plan through PR for one goal, or answers a
  read-only question. Child skills can be invoked alone. Not Cursor /goal
  or /review.
disable-model-invocation: true
---

# oneshot-s

Kit **1.7**. Index: `harness/HARNESS.md`. Pins: `harness/LOCAL.md`.

This is the main entry. `/setup-s`, `/plan-s`, `/build-s`, `/loop-review-fix-s`, `/review-s`, `/fix-s`, `/docs-update-s`, and `/pr-s` also work alone.

## Call a child

A phase runs only after you Read `.cursor/skills/<phase>/SKILL.md` and follow that file. Do not run it from memory. Do not skip a phase. The next phase starts only when this phase's exit is true.

You create the todo list. The user does not invoke the later phases. After the fit is **Sure**, write one todo per phase below for this PR, then mark each in progress and done yourself. Freeze the goal and done-when from plan-s. Later phases may not shrink them.

| Phase | Exit |
|-------|------|
| setup-s | Saved Cursor plan and plan, build, review slots |
| plan-s | Fit verdict, done-when, and the PR list |
| build-s | This PR's done-when met; files and gaps listed |
| loop-review-fix-s | **clean** or **stopped** (see that skill) |
| docs-update-s | Goal pass or fail; docs touched or **none** |
| pr-s | PR URL, proof in the body or on the branch |

## Run a slot

Read `~/.cursor/rules/sidestack-setup.mdc` for `plan`, `build`, `review`, and `review place`.

- **inherit** — run that phase in this chat, following the phase skill.
- **Any other value** — one subagent with that model slug, the phase skill, and the phase brief only. Never pass the build narrative to review.

| Phase | Slot line |
|-------|-----------|
| plan-s | `plan` |
| build-s | `build` |
| loop-review-fix-s (review leg) | `review` + `review place` |
| loop-review-fix-s (fix leg) | `build` |

`loop-review-fix-s` owns the review⇄fix loop. docs-update-s and pr-s always run in this chat.

Review when **review place: fresh subagent**: one subagent; if `review` is a slug, pass that slug as `model`. If `review` is **inherit**, omit `model` or use the chat's model. Inputs only: frozen goal, frozen done-when, proof, `git diff`.

## 0. Setup

On a ship run, Read and follow `setup-s` before plan-s. Then use **Run a slot** for each phase. A read-only question skips setup and uses **inherit** for plan in this chat.

## 1. Fit

Read and follow `plan-s` using the **plan** slot. It ends with one of:

- **Sure, one PR.** Run the ship loop once.
- **Sure, several PRs.** An ordered list. Each line has a title, done-when, what it depends on, and the proof that will be on that PR (command output, screenshot path, or "diff is the proof"). Run the ship loop for PR 1. Start the next PR only after the previous PR URL exists.
- **Not sure.** Say what is missing. Stop. No build, no branch.

## Ship loop (this PR)

1. `build-s` on the **build** slot
2. `loop-review-fix-s` with the frozen brief
3. If **clean** → `docs-update-s`, then `pr-s`. If **stopped** → report and do not open a PR.

## Read-only

A question or a look, with nothing to ship: `plan-s` in this chat, then stop.

## Bar

Smallest change that meets done-when. Production-ready for that change: real edges, no stubs, no drive-by refactors. Lean code.

UI only when this change has UI and the user did not name a design: use components already in the repo, otherwise shadcn. Do not invent a visual system in this kit.

## Safety

No push to `main`, no merge, no deploy unless the human asks this turn. Follow `harness/LOCAL.md`.