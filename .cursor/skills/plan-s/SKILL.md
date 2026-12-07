---
name: plan-s
description: >-
  sidestack /plan-s — visual align, Method+Challenge, done-when, slice list. No
  code. Callable alone; /oneshot-s is the main entry.
disable-model-invocation: true
---

# plan-s

**Job:** align on **what it looks like and how it works**. **Not:** implement, review, or ship. No product code. No full toolchain.

Run on the **`plan`** slot from `~/.cursor/rules/sidestack-setup.mdc`: **inherit** in this chat, else one subagent with that slug and this skill.

Read [principles.md](../oneshot-s/principles.md) when a rule would change the plan.

## 0. Fresh intent

One-sentence **goal** from the user's message. They do **not** need to type **done-when** or **proof**; you write both later from the visual plan.

Restate the goal and the **smallest change** that meets it before anything else.

**Ask the user once** only when two finished products are equally plausible, or a choice is hard to undo. Otherwise decide and state what you assumed.

For read-only requests: **task shape: look** — answer with evidence; done-when is “question answered.”

## 1. Discover (minimum)

Read `harness/LOCAL.md` **Discover** + **Proof** (if present) + paths for the area being changed. Add project docs LOCAL names.

## 2. Visual align (product / UI / media) — **before** Sure

**Do visual align** when the goal changes **what someone sees, hears, or clicks** (UI, video/audio plate, editor, preview).

**Skip visual** (still run §2b when the approach is a heuristic that’s easy to get wrong):

- Pure **backend** / API / scripts / infra / data jobs with no user-visible surface
- **Docs / skills / kit** only
- Bug fix with **no** UX change

Backend bar is not a mock — it is **lean / no slop**, error-free, reliable (principles).

When visual **is** required:

1. Lean visual plan (canvas preferred; else short wire in chat):
   - **What plays / what you see** — media or main surface
   - **Screen** — one mock of the main UI
   - **Loop** — 3–6 steps of how the human uses it
   - **Not this** — one wrong interpretation to kill
2. **No technical specs** unless the human asked this turn. Agent picks tech in build-s.
3. **Method + Challenge** when §2b applies — before asking for confirm.
4. Fit stays **Not sure** until the human **confirms** the visual (and Method when §2b applied) — or waives: “skip visual, ship”.
5. After confirm: freeze **Done when** + **Failure case** from the visual, then Fit **Sure**.

## 2b. Method + Challenge (when easy to get wrong)

**When:** heuristics, sensors/signals, ranking, taste rules, “quiet but playing”, anything the human cannot validate from the mock alone.

**Method (plain language):** what signal/rule you will try, and what happens when it fires.

**Challenge (required once before Sure):** argue **against** that Method in a few lines — cost, false positives/negatives, when it is worse than today — then mitigations or an alternate. Fit stays **Not sure** until the human accepts (or picks the alternate).

## 3. Task shape

Pick one:

| Shape | When |
|-------|------|
| **look** | Question or read-only; no ship this turn |
| **bug** | Defect; repro or symptom to eliminate |
| **feature** | New or changed behavior |
| **refactor** | Same behavior, different structure |
| **perf** | Measured slowness or resource use |

On **included-only** subscriptions (see setup file): treat **perf** as **bug** or **feature** with a measured done-when. Do not require trace tooling the user cannot afford.

**Data shape** (types, modules) is for **build-s**, not the visual plan — only note it after human confirm if a boundary must be frozen.

If two designs can be settled by running something, name the **run** in the plan. Do not ask the user to choose without that run.

## 4. Output (after visual confirm, or if visual skipped)

- Scope, out of scope (plain language)
- **Task shape:** (one word)
- **Done when** — observable checks (from the visual when §2 applied; else from the goal)
- **Failure case**
- **Blast radius** — one safety fact + how to show it
- **Proof**
- **Review rigor**

### Proof

| Kind | When |
|------|------|
| **github-artifact** | **Default for app/product ships** when LOCAL pins `.github/workflows/verify.yml`. CI uploads log/trace/junit/video; commit on `main` links run + artifact (`verify-proof` unless LOCAL renames). |
| **cloud-agent-video** | UI/taste CI cannot cover; screenshot/video proof on the commit or linked capture — **in addition to** github-artifact when both apply |
| **command** | CLI/library; named command + output on the commit or CI log |
| **diff is the proof** | docs/skills/kit only |

If the app has **no** verify workflow yet: product code must either add it this slice (copy the template) or use **cloud-agent-video** / **command** with **review count: 2** + fresh subagent.

Read `harness/LOCAL.md` **Proof** when present.

### Review rigor

When fit is **Sure** and task shape is **bug**, **feature**, **refactor**, or **perf**:

- If **proof** is **github-artifact** or **cloud-agent-video**: attested proof; `review count` from setup.
- If **proof** is **command** or product code without CI/cloud artifact path: **review count: 2** + **fresh subagent** until LOCAL defines an artifact path.
- Docs/skills only: follow setup; **diff is the proof**.

**look** / **Not sure:** omit **Review rigor**.

### Fit

- **Not sure** — waiting on visual confirm / Method Challenge, or missing info. **No build.**
- **Sure, one slice.** / **Sure, several slices.** — after visual confirm/waive when §2 applies; otherwise when Done when is clear.

## 5. Plan lean

Constraints, not line-by-line tech. **small** vs **wide**. Wide = several slices (sequential ships to `main`).

## 6. Exit (stop here)

**look** → answer and stop.

**Not sure** → stop (show visual; wait).

**Sure** → output the frozen plan (first slice if several). **Stop.** No code in plan-s. Do **not** invoke build-s — only **`/oneshot-s`** continues to build after this exit.
