---
name: setup-s
description: >-
  sidestack /setup-s — Cursor plan, model slots, review count. Callable alone;
  /oneshot-s runs it when no saved setup exists.
disable-model-invocation: true
---

# setup-s

**Job:** remember this user's Cursor plan, which model runs plan, build, and review, and how many reviewers a ship may use. **Not:** scope the task, not write code.

File: `~/.cursor/rules/sidestack-setup.mdc`

One subagent at a time. Never fan out plan, build, and review together.

## 0. Read

If that file exists, the user did not ask to change it, and no saved model slug was rejected this session, read it and stop.

If a slug was rejected or the user says the choice is wrong, ask again and overwrite the file.

## 1. Ask plan

Ask once which Cursor plan they use. Offer:

Free, Plus, Premium, Super, Ultra, Teams, Enterprise, Not sure

Legacy names if they say so: Hobby, Pro, Pro+, Ultra (legacy), Start, Teams Standard, Teams Premium.

## 2. Detect slugs

List only model slugs you can pass to a subagent in this session, plus **inherit** (this chat's model). Never write a slug you have not seen.

### Included-only

(Free, Plus, Hobby, Start, Not sure):

- All slots **inherit**.
- **review place:** same chat.
- **review count:** 1 (only choice).
- Do not offer third-party slugs or a second reviewer.

### Premium and above

(Premium, Super, Ultra, Teams, Enterprise, legacy Pro, Pro+, legacy Ultra):

- Default all slots **inherit** so nothing spends prepaid credit until the user opts in.
- Default **review count:** 1.
- Offer only when slugs were detected:
  - **review place:** fresh subagent with **review: inherit**.
  - **build:** a stronger slug from the detected list, if they want it.
  - **review count:** 2 only if they explicitly want a second reviewer on substantive code changes (not for docs-only ships).

No three-model panel. No arena. Maximum **review count** is 2.

**Spend stance:** optimize for **minimum spend that still meets done-when**, not cheapest globally. Default **review count: 1** is lean; substantive app code and bugs should use **2** + fresh subagent when the plan's proof needs it. Docs-only stays at 1.

## 3. Write

Overwrite the file with valid frontmatter:

```
---
description: sidestack plan, build, and review models
alwaysApply: true
---
subscription: Plus
plan: inherit
build: inherit
review: inherit
review place: same chat
review count: 1
```

`review place` is **same chat** or **fresh subagent**. `review count` is **1** or **2**.

## 4. Report

Path, subscription, three slots, review place, review count. `/oneshot-s` and `loop-review-fix-s` read this file.