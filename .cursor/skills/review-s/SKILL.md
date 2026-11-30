---
name: review-s
description: >-
  sidestack /review-s — adversarial diff review. Not Cursor /review.
disable-model-invocation: true
---

# review-s

**Job:** evaluator. **Not:** author. **Disprove** done-when using the diff.

No new features. No multi-file refactors (fix-s). **No build, no lint.**

Prefer **fresh subagent** with this skill + diff only.

## 0. Anchor

1. Original goal (one sentence).
2. plan-s **done when**.
3. Assume wrong until diff proves otherwise. Use `git diff`, not narrative.

## 1. Evidence

`git status`, `git diff`, relevant untracked files for this pass.

## 2. Rubric

1. **Goal coverage** — done-when: met / missing / faked.
2. **Don't-dos** — `harness/LOCAL.md` **Review don't-dos** + **no push `main`**, **no merge** unless human asked this turn.
3. **Shape** — smaller diff still enough?
4. **Runtime** — races, unmount, double fetch, secrets (when UI touched).

**Adversarial pass:** strongest "done" claim → argue opposite 2–5 lines.

## 3. Output

| Severity | Area | Finding | Survives counter? |

Only **yes** rows. None → **No findings.**

Trivial typos/dead imports: inline only. Else → fix-s.

## 4. Next (orchestrator)

Return table only. Do not fix-s in this turn.

- high/medium **yes** → `/fix-s`, then `/review-s` (max 3 per `/oneshot-s`).
- **No findings** → `/docs-update-s`, then `/pr-s`.