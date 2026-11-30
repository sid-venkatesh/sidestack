---
name: fix-s
description: >-
  sidestack /fix-s — patch surviving review-s findings. Part of /oneshot-s.
disable-model-invocation: true
---

# fix-s

**Job:** narrow generator. **Not:** re-plan, not ship.

Surviving review-s rows only. No scope creep.

## 1. Order

High → medium → low (one-liners). Disagree → **Skipped** + reason.

## 2. Rules

- Smallest diff per finding.
- Re-check runtime on changed UI paths when LOCAL requires it.
- No full toolchain until `/pr-s`. ReadLints OK.

## 3. Report

**Fixed** / **Skipped** / **Still open**.

**Next:** `/review-s`. No docs-update-s/pr-s until **No findings**. After 3 review⇄fix loops, stop and report.