---
name: plan-s
description: >-
  sidestack /plan-s — scope, done-when, and whether the goal is one PR or
  several. No code. Callable alone; /oneshot-s is the main entry.
disable-model-invocation: true
---

# plan-s

**Job:** think. **Not:** implement, review, or ship. No product code. No full toolchain.

Run on the **`plan`** slot from `~/.cursor/rules/sidestack-setup.mdc`: **inherit** in this chat, else one subagent with that slug and this skill.

Same chat then **`/build-s`** when oneshot-s is in ship mode (unless plan ran in a subagent; build still follows the **build** slot).

## 0. Fresh intent

One-sentence goal — contract for build-s / review-s / fix-s / docs-update-s / pr-s.

For read-only requests, answer the question; done-when may be “question answered with evidence.”

## 1. Discover (minimum)

Read `harness/LOCAL.md` **Discover** + paths for the area being changed. Add project docs the LOCAL file names.

## 2. Output

Scope, **done when**, touch points, out of scope, risks, build constraints (§4).

End with one fit line:

- **Sure, one PR.** One done-when and its proof (command output, screenshot path, or "diff is the proof").
- **Sure, several PRs.** Ordered list. Each line: title, done-when, depends on, proof.
- **Not sure.** What is missing. No build handoff.

A wide goal that you cannot prove in one PR is several PRs, not one blob. If you are not sure the list can be finished in this repo, the fit is **Not sure**.

## 3. Plan lean

Constraints, not line-by-line spec. **small** vs **wide**. Wide means several PRs.

## 4. Carry into build-s (same chat, ship mode only)

From `harness/LOCAL.md` **Build constraints**, including:

- Only done-when. No drive-by refactors.
- **No push `main`**; ship branch + PR via **`/pr-s`**.
- UI/runtime guards on changed paths when LOCAL requires them.
- No full toolchain until **`/pr-s`**. ReadLints OK.

Read-only → deliver the answer and stop. **Not sure** → stop. Otherwise hand off to **`/build-s`** for the first PR only (no self-implement in plan-s).