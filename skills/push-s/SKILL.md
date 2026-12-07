---
name: push-s
description: >-
  sidestack /push-s — CI gate, then push main. No PRs. Callable alone;
  only /oneshot-s auto-chains from prior phases.
disable-model-invocation: true
---

# push-s

**Job:** run the **ship gate**, then land on **`main`**. **No PRs.** One ship skill — not `pr-s`, not `merge-s`.

After `/docs-update-s` and a **clean** review loop. When run from **`/oneshot-s`**, completing this skill is **required** unless the loop exited **stopped** — do not leave changes uncommitted or unpushed waiting for “commit please.”

## 0. Prerequisites

Review-s **No findings**, docs-update-s done, goal true. Frozen **proof** will be on the **commit** or its **CI run** (or **diff is the proof** for docs-only).

## 1. Gate (toolchain)

Run commands from `harness/LOCAL.md` **Ship toolchain** (this kit: `npm run check:cursor`; apps: build + lint + tests per LOCAL).

Fail → fix in this chat per fix-s/build-s rules when ship is the active ask; else **stop** and report. Re-run push-s only while push-s is still the ask.

Review already ran in **`/loop-review-fix-s`**. This gate is tests/toolchain + attested proof — not a substitute for review-s.

## 2. Git safety

No secrets in commit. **No PRs.** No production deploy unless the human asks this turn and LOCAL allows.

**Branch (parallel work):** short-lived branch for the slice (e.g. `agent/<topic>`). **No worktree required.**

## 3. Stage and commit

`git status`; stage files for **this pass**. **Kit repo:** `skills/`, `rules/`, `docs/`, `scripts/`, `templates/`, `.github/`, `.cursor-plugin/`, `plugin.json`, then **`npm run sync:cursor`** and stage `.cursor/` when this repo ships the generated tree. **App repo:** product paths + `.cursor/skills/`, `.cursor/rules/`, project docs. No `.env` or secrets.

Commit on the **agent branch** (1–2 sentences). Message may include **Verification**: Actions URL + artifact, capture link, command output, screenshot proof, or `diff is the proof`.

## 4. Rebase, re-gate, push main

1. `git fetch origin` and **rebase** onto current `origin/main`.
2. If rebase changed files, run the **ship toolchain** again.
3. **Push to `main`** (fast-forward only; no PR).
4. Delete the agent branch locally and on `origin`.

If push is rejected, rebase and re-gate; do not force-push `main` unless LOCAL allows and the human asked this turn.

## 5. Proof on the commit

| Kind | Where |
|------|--------|
| **github-artifact** | Actions run for the commit on `main` |
| **cloud-agent-video** | Screenshot/video on commit or linked capture |
| **command** | Commit message or CI log |
| **diff is the proof** | docs/skills/kit only |

Note **feature flag** in the commit message when plan-s or LOCAL require it.

## 6. Report

1. **`main` commit** — SHA + link
2. **Test** — one clickable link (required)
3. Gate pass/fail · branch deleted · deploy per LOCAL

Put **Test:** on its own line in chat. Never end push-s without a test target.