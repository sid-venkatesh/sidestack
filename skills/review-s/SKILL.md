---
name: review-s
description: >-
  sidestack /review-s — adversarial diff review. Not Cursor /review. Alone or
  inside /loop-review-fix-s.
disable-model-invocation: true
---

# review-s

**Job:** evaluator. **Not:** author. **Disprove** done-when using the diff.

No new features. No multi-file refactors (fix-s). **No build, no lint.**

Read `~/.cursor/rules/sidestack-setup.mdc` for **`review place`**.

- **same chat** or file missing — review here.
- **fresh subagent** — one subagent with this skill and the review brief only. If **`review`** is a slug, set subagent `model` to that slug. If **`review`** is **inherit**, omit `model`. One reviewer. No panel.

## 0. Anchor

1. Original goal (one sentence).
2. plan-s **done when**.
3. Assume wrong until diff proves otherwise. Use `git diff`, not narrative.

## 1. Evidence

`git status`, `git diff`, relevant untracked files for this pass.

## 2. What survives

A row survives only when you can show it. A surviving row is a command and output, a missing proof, or a diff line. "It compiles," a green lint, or the author's summary does not count.

Check, in order:

1. **Done-when** — met, missing, or faked. A named command or screenshot that is not in the diff or the output is **missing**.
2. **Real behavior** — run the proof the plan named, or read the diff against that behavior. Wrong result, stub, or an edge this change creates and does not handle → row.
3. **Hidden bug** — a guard, retry, swallow, clamp, or discarded error that hides a state the program should not produce. The row is the producer, not the guard.
4. **Don't-dos** — `harness/LOCAL.md`, no push to `main`, no merge, unless the human asked this turn.
5. **Shape** — a smaller diff would still meet done-when.

Style, names, and structure with no wrong behavior do not survive. **Adversarial pass:** take the strongest "done" claim and argue the opposite in a few lines. If you cannot show it, drop it.

## 3. Output

| Severity | Area | Finding | Survives counter? |

Only **yes** rows. None → **No findings.**

Trivial typos/dead imports: inline only. Else → fix-s.

## 4. Next

Return table only. Do not fix-s in this turn.

- Called from **`/loop-review-fix-s`** → the loop decides fix-s or exit.
- Called alone → high/medium **yes** means hand off to `/fix-s` or run `/loop-review-fix-s` for the full loop.
- **No findings** → if alone, stop; if `/oneshot-s`, orchestrator runs `/docs-update-s` then `/pr-s`.