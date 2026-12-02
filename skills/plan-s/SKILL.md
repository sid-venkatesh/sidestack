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

One-sentence **goal** from the user's message. They do **not** need to type **done-when** or **proof**; you write both and freeze them for later phases.

Restate the goal and the **smallest change** that meets it before anything else.

**Ask the user once** only when two finished products are equally plausible, or a choice is hard to undo. Otherwise decide and state what you assumed.

For read-only requests: **task shape: look** — answer with evidence; done-when is “question answered.”

## 1. Discover (minimum)

Read `harness/LOCAL.md` **Discover** + **Proof** (if present) + paths for the area being changed. Add project docs LOCAL names.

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
- **Done when** for this PR (first PR if several) — observable checks you derived from the goal, not a quote the user must supply
- **Failure case** — one edge or break the change must handle; proof must show it when product behavior changes
- **Blast radius** — the one fact that makes the change safe, and how to show it (command or clip)
- **Proof** — see below
- **Review rigor** (see below)

### Done when (you write it)

Bullets the build and review phases can test. Include happy path and **failure case** for bug, feature, refactor, and perf.

### Proof

| Kind | When |
|------|------|
| **github-artifact** | CI can run the check; workflow uploads log, trace, junit, or video; PR links the run + artifact name |
| **cloud-agent-video** | UI or flow CI does not cover; a cloud agent (not the author) walks done-when and attaches capture to the PR |
| **command** | CLI/library with no UI; named command + output on the PR (or in artifact) |
| **diff is the proof** | **docs / skills / kit prose only** — not product behavior |

Local-only screenshots or author-recorded video are fallback capture only; they do not satisfy **github-artifact** or **cloud-agent-video** for approval.

Read `harness/LOCAL.md` **Proof** for upload workflow names and cloud-agent notes when present.

### Review rigor

When fit is **Sure** and task shape is **bug**, **feature**, **refactor**, or **perf**:

- If **proof** is **github-artifact** or **cloud-agent-video**, set **Review rigor:** attested proof — reviewer re-opens the artifact; `review count` from setup (default 1).
- If **proof** is **command** or product code changes without a CI/cloud artifact path yet, set **Review rigor:** `review count: 2` and **fresh subagent** for pass 1 until LOCAL defines an artifact path.
- If the change is **docs/skills/kit only**, set **Review rigor:** follow setup (usually `review count: 1`); **proof** is **diff is the proof**.

**look** / **Not sure:** omit **Review rigor**.

Waive only when the user explicitly says so this turn (e.g. hotfix, already reviewed elsewhere).

### Fit (end here)

- **Sure, one PR.** — one done-when + proof.
- **Sure, several PRs.** — ordered list. Each line: title, done-when, failure case, depends on, proof, files it may touch.
- **Not sure.** — what is missing. No build handoff.

Wide work is several PRs, not one blob. If the list cannot be finished in this repo with the saved budget, **Not sure**.

## 4. Plan lean

Constraints, not line-by-line spec. **small** vs **wide**. Wide means several PRs.

## 5. Handoff

**look** → deliver answer and stop.

**Not sure** → stop.

Otherwise: **task shape** + fit → **`/build-s`** for the **first PR only** (no code in plan-s).