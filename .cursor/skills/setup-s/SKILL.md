---
name: setup-s
description: >-
  sidestack /setup-s — Cursor plan plus plan, build, and review models. Callable
  alone. /oneshot-s runs it when no saved setup exists.
disable-model-invocation: true
---

# setup-s

**Job:** remember this user's Cursor plan and which model runs plan, build, and review. **Not:** scope the task, not write code.

File: `~/.cursor/rules/sidestack-setup.mdc`

## 0. Read

If that file exists, the user did not ask to change it, and no saved model slug was rejected this session, read it and stop.

If a slug was rejected or the user says the choice is wrong, ask again and overwrite the file.

## 1. Ask plan

Ask once which Cursor plan they use. Offer:

Free, Plus, Premium, Super, Ultra, Teams, Enterprise, Not sure

Legacy names if they say so: Hobby, Pro, Pro+, Ultra (legacy), Start, Teams Standard, Teams Premium.

## 2. Detect slugs

List only model slugs you can pass to a subagent in this session, plus **inherit** (this chat's model). Never write a slug you have not seen.

**Included-only** (Free, Plus, Hobby, Start, Not sure): all slots stay **inherit**. **review place: same chat**. Do not offer third-party slugs.

**Premium and above** (Premium, Super, Ultra, Teams, Enterprise, legacy Pro, Pro+, legacy Ultra): default all slots to **inherit** so nothing spends prepaid credit until the user opts in. Offer only when slugs were detected:

- **review place: fresh subagent** with **review: inherit** (clean brief, same model, no extra vendor).
- **build:** a stronger slug from the detected list, if they want it.

One reviewer. No panel.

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
```

`review place` is **same chat** or **fresh subagent**.

## 4. Report

Path, subscription line, three slots, review place. `/oneshot-s` reads this file on a ship run.