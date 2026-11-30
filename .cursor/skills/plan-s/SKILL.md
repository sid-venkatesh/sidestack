---
name: plan-s
description: >-
  sidestack /plan-s — scope, task shape, PR list, done-when. No code. Callable
  alone; /oneshot-s is the main entry.
disable-model-invocation: true
---

# plan-s

**Job:** think. **Not:** implement, review, or ship. No product code. No full toolchain.

Run on the **`plan`** slot from `~/.cursor/rules/sidestack-setup.mdc`: **inherit** in this chat, else one subagent with that slug and this skill.

Read [principles.md](../oneshot-s/principles.md) when a rule would change the plan.

## 0. Fresh intent

One-sentence **goal** — contract for build-s, loop-review-fix-s, docs-update-s, pr-s.

Restate the goal and the **smallest change** that meets it before anything else.

For read-only requests: **task shape: look** — answer with evidence; done-when is “question answered.”

## 1. Discover (minimum)

Read `harness/LOCAL.md` **Discover** + paths for the area being changed. Add project docs LOCAL names.

## 2. Task shape

Pick one:

| Shape | When |
|-------|------|
| **look** | Question or read-only; no ship this turn |
| **bug** | Defect; repro or symptom to eliminate |
| **feature** | New or changed behavior |
| **refactor** | Same behavior, different structure |
| **perf** | Measured slowness or resource use |

On **included-only** subscriptions (see setup file): treat **perf** as **bug** or **feature** with a measured done-when. Do not require trace tooling the user cannot afford.

If behavior crosses a function boundary, note the **data shape** (types, module boundaries) before specs.

If two designs can be settled by running something, name the **run** in the plan. Do not ask the user to choose without that run.

## 3. Output

- Scope, touch points, out of scope, risks
- **Task shape:** (one word from the table)
- **Data shape** (if any)
- **Done when** for this PR (first PR if several)
- **Proof** (command output, screenshot path, or `diff is the proof`)
- **Review rigor** (see below)

### Review rigor

When fit is **Sure** and task shape is **bug**, **feature**, **refactor**, or **perf**:

- If **proof** is a command, repro, screenshot, or other runtime check—or product code changes beyond docs/harness/skills—set **Review rigor:** `review count: 2` and **fresh subagent** for pass 1.
- If the change is **docs/harness/skills only**, set **Review rigor:** follow setup (usually `review count: 1`).

**look** / **Not sure:** omit **Review rigor**.

Waive only when the user explicitly says so this turn (e.g. hotfix, already reviewed elsewhere).

### Fit (end here)

- **Sure, one PR.** — one done-when + proof.
- **Sure, several PRs.** — ordered list. Each line: title, done-when, depends on, proof, files it may touch.
- **Not sure.** — what is missing. No build handoff.

Wide work is several PRs, not one blob. If the list cannot be finished in this repo with the saved budget, **Not sure**.

## 4. Plan lean

Constraints, not line-by-line spec. **small** vs **wide**. Wide means several PRs.

## 5. Handoff

**look** → deliver answer and stop.

**Not sure** → stop.

Otherwise: **task shape** + fit → **`/build-s`** for the **first PR only** (no code in plan-s).