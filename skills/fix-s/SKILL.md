---
name: fix-s
description: >-
  sidestack /fix-s — patch surviving review-s findings. Alone or inside
  /loop-review-fix-s.
disable-model-invocation: true
---

# fix-s

**Job:** narrow generator. **Not:** re-plan, not ship.

Surviving review-s rows only. No scope creep.

Run on the **`build`** slot from `~/.cursor/rules/sidestack-setup.mdc`: **inherit** in this chat, else one subagent with that slug and this skill.

## 1. Order

High → medium → low (one-liners). Disagree → **Skipped** + reason.

## 2. Rules

- Smallest diff per finding.
- Fix the first wrong decision, not the line where it showed up. A guard is a fix only when that state is legitimate. If it should never happen, fix whatever produced it.
- Same fault in more than one place → fix the pattern.
- Re-run the proof the plan named when there is one.
- No full toolchain until `/push-s`. ReadLints OK.

## 3. Exit (stop here)

Report **Fixed** / **Skipped** / **Still open**. **Stop.** Do not invoke review, loop, docs-update, or push-s.

- Inside **`/loop-review-fix-s`** → return to the loop for the next pass.
- Invoked alone → one-line hint only (`/review-s` or `/loop-review-fix-s`). No docs-update or push-s until a **clean** loop (via loop or oneshot).