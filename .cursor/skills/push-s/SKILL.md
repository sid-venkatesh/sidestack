---
name: push-s
description: >-
  sidestack /push-s — toolchain, branch, PR. Never main. Part of /oneshot-s.
disable-model-invocation: true
---

# push-s

**Job:** prove tree, **branch + PR**, never `main`. After `/sync-s`.

## 0. Prerequisites

Review-s **No findings**, sync-s done, goal true.

## 1. Toolchain

Run commands from `harness/LOCAL.md` **Ship toolchain** (e.g. `npm run build` && `npm run lint`).

Fail → fix-s/build, sync-s if needed, push-s again.

## 2. Git safety

No secrets in commit. **Never** `git push origin main`. **Never** merge unless human asks this turn. No production deploy unless human asks this turn and LOCAL allows.

## 3. Stage this pass

`git status`; stage files for **this pass**. Kit passes include `.cursor/skills/*-s`, `.cursor/rules/sidestack.mdc`, `harness/`. Do not commit `.env` or secrets.

## 4. Ship

On a **feature branch** (not default protected branch): commit (1–2 sentences), `git push -u origin HEAD`, `gh pr create` or update existing PR.

## 5. Report

Toolchain, branch, commit, **PR URL**, production **pending human merge** per LOCAL deploy notes.