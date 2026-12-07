---
name: review-s
description: >-
  sidestack /review-s — adversarial diff review. Not Cursor /review. Alone or
  inside /loop-review-fix-s.
disable-model-invocation: true
---

# review-s

**Job:** evaluator. **Not:** author. **Disprove** done-when using the diff and the frozen **proof**.

No new features. No multi-file refactors (fix-s). **No build, no lint** except repro commands named in the plan or proof.

Read `~/.cursor/rules/sidestack-setup.mdc` for **`review place`**.

- **same chat** or file missing — review here.
- **fresh subagent** — one subagent with this skill and the review brief only. If **`review`** is a slug, set subagent `model` to that slug. If **`review`** is **inherit**, omit `model`. One reviewer. No panel.

## 0. Anchor

1. Original goal (one sentence).
2. plan-s **done when** and **failure case**.
3. plan-s **proof** kind and where it will live on the commit / CI run.
4. Assume wrong until diff **and** proof (when required) show otherwise.

## 1. Evidence

`git status`, `git diff`, relevant untracked files for this pass.

For **github-artifact** or **cloud-agent-video**: download or open the linked artifact; do not approve from diff alone. Match what you see to **done-when** and **failure case**. Missing, stale, or author-only capture → **missing proof** row.

For **command**: rerun the named command when safe, or use output in the diff/commit message; mismatch → row.

For **diff is the proof**: diff review only (docs/skills/kit).

## 2. What survives

A row survives only when you can show it. A surviving row is a command and output, a missing proof, or a diff line. "It compiles," a green lint, or the author's summary does not count.

Check, in order:

1. **Done-when** — met, missing, or faked. Artifact or command that does not show the frozen checks is **missing**.
2. **Failure case** — shown in proof when product behavior changed; happy-path-only capture → row.
3. **Real behavior** — proof matches done-when; wrong result, stub, or unhandled edge → row.
4. **Hidden bug** — a guard, retry, swallow, clamp, or discarded error that hides a state the program should not produce. The row is the producer, not the guard.
5. **Don't-dos** — `harness/LOCAL.md`, no push to `main` until **`/push-s`**, no PRs, no deploy, unless the human asked this turn.
6. **Shape** — a smaller diff would still meet done-when.

Style, names, and structure with no wrong behavior do not survive. **Adversarial pass:** take the strongest "done" claim and argue the opposite in a few lines. If you cannot show it, drop it.

## 3. Output

| Severity | Area | Finding | Survives counter? |

Only **yes** rows. None → **No findings.**

Trivial typos/dead imports: inline only. Else → fix-s.

## 4. Exit (stop here)

Return the table only. Do not fix-s in this turn. Do not invoke the next phase.

- Inside **`/loop-review-fix-s`** → return to the loop; it decides fix-s or exit. This skill does not call fix-s.
- Invoked alone → **stop** after the table. You may say in one line what the human could run next (`/fix-s`, `/loop-review-fix-s`). Do not run them.
- **`/oneshot-s`** alone auto-chains after a **clean** loop; review-s never runs docs-update or push-s.