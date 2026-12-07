---
name: pr-s
description: >-
  sidestack /pr-s — prove, branch, open PR. Never main. Callable alone;
  only /oneshot-s auto-chains from prior phases.
disable-model-invocation: true
---

# pr-s

**Job:** prove tree, **branch + PR**, never `main`. After `/docs-update-s`. When run from **`/oneshot-s`**, completing this skill is **required** unless the review loop exited **stopped** — do not defer commit or PR waiting for a separate “commit please.”

## 0. Prerequisites

Review-s **No findings**, docs-update-s done, goal true. Frozen **proof** is on or linked from the PR (or **diff is the proof** for docs-only).

## 1. Toolchain

Run commands from `harness/LOCAL.md` **Ship toolchain** (e.g. `npm run build` && `npm run lint`).

Fail → fix in this chat per fix-s/build-s rules if the human asked to ship this turn; else **stop** and report. Do not auto-invoke other phase skills. Re-run pr-s only when pr-s is still the active ask.

## 2. Git safety

No secrets in commit. **Never** `git push origin main`. **Never** merge unless human asks this turn. No production deploy unless human asks this turn and LOCAL allows.

## 3. Stage this pass

`git status`; stage files for **this pass**. **Kit repo passes:** `skills/`, `rules/`, `docs/`, `scripts/`, `templates/`, `.github/`, `.cursor-plugin/`, `plugin.json`, then run **`npm run sync:cursor`** and stage `.cursor/` if this repo ships the generated tree. **App repo passes:** `.cursor/skills/`, `.cursor/rules/`, project docs. Do not commit `.env` or secrets.

## 4. Open PR

On a **feature branch** (not default protected branch): commit (1–2 sentences), `git push -u origin HEAD`, `gh pr create` or update the existing PR.

Body: under 40 lines, `##` headings in order (drop empty): **Why**, **What changed**, **Scope**, **Tradeoffs**, **Blast radius**, **Verification**.

**Verification** must link the frozen proof: Actions run URL + artifact name (`verify-proof` unless LOCAL renames), cloud-agent capture on the PR, command output pasted or attached, or `diff is the proof` for docs-only. Do not open the PR without **Verification** filled.

## 5. Approve (not merge)

When **all** are true, run `gh pr review --approve` (or equivalent) on this PR:

- Frozen **done-when** and **failure case** (if any) are satisfied per review and proof.
- **Proof** is **github-artifact**, **cloud-agent-video**, **command**, or **diff is the proof** (docs-only).
- For product behavior, proof was produced by CI or a non-author cloud agent—not author-local-only capture.
- Review loop exited **clean**.
- No don't-dos from `harness/LOCAL.md`.

Otherwise leave the PR open without approval and say what is missing.

**Never** merge unless the human asks this turn.

## 6. Report

Always include, in this order:

1. **PR URL**
2. **Test** — one clickable link the human can open now (required every ship, including docs-only when a preview exists)
3. Toolchain / branch / commit / approval yes|no
4. Production **pending human merge** per LOCAL

### Test link (required)

| Prefer | When |
|--------|------|
| **Host preview** (e.g. Vercel) | Product UI changed or any web surface |
| **http://localhost:3000** | Local-only / loops the preview cannot run |
| **Actions run** (artifact proof) | Kit/CI-only with no UI |
| **Command** named in Verification | CLI-only with no UI |

Put **Test:** on its own line in the chat report and in the PR body under **Verification**. Never end pr-s without a test target.
