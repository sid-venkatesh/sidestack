---
name: pr-s
description: >-
  sidestack /pr-s — prove, branch, open PR. Never main. Part of /oneshot-s.
disable-model-invocation: true
---

# pr-s

**Job:** prove tree, **branch + PR**, never `main`. After `/docs-update-s`.

## 0. Prerequisites

Review-s **No findings**, docs-update-s done, goal true.

## 1. Toolchain

Run commands from `harness/LOCAL.md` **Ship toolchain** (e.g. `npm run build` && `npm run lint`).

Fail → fix-s/build-s, docs-update-s if needed, pr-s again.

## 2. Git safety

No secrets in commit. **Never** `git push origin main`. **Never** merge unless human asks this turn. No production deploy unless human asks this turn and LOCAL allows.

## 3. Stage this pass

`git status`; stage files for **this pass**. **Kit repo passes:** `skills/`, `rules/`, `docs/`, `scripts/`, then run **`npm run sync:cursor`** and stage `.cursor/` if this repo ships the generated tree. **App repo passes:** `.cursor/skills/`, `.cursor/rules/`, project docs. Do not commit `.env` or secrets.

## 4. Open PR

On a **feature branch** (not default protected branch): commit (1–2 sentences), `git push -u origin HEAD`, `gh pr create` or update the existing PR.

The PR body includes this PR's proof from plan-s: the command and its output, a link to a screenshot on the branch, or the line "diff is the proof." Do not open the PR without that proof.

## 5. Report

Toolchain, branch, commit, **PR URL**, production **pending human merge** per LOCAL deploy notes.