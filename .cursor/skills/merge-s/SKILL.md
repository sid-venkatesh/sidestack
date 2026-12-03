---
name: merge-s
description: >-
  sidestack /merge-s — run this repo's checks, fix failures, update docs, then
  merge its PRs. Never other repos. Invoke alone. Not part of /oneshot-s.
disable-model-invocation: true
---

# merge-s

**Job:** land PRs in **this workspace repo only**. Run the checks. If they fail, fix, update docs, and run them again. Then merge. **Not:** other repos, not deploy, not `main` by a direct push.

`/oneshot-s` does not run this skill. Typing `/merge-s` with no number means every open PR in **this** repo.

## 0. This repo only

From the workspace root:

1. `git rev-parse --show-toplevel`. If that fails, stop. Do not look in a parent or sibling directory.
2. `gh repo view --json nameWithOwner,defaultBranchRef` with **no** `--repo` flag.
3. `git remote get-url origin` must be that same `owner/name`. If it is not, stop.
4. Never `cd` elsewhere to find PRs. Never `gh search`. Never pass `--repo` for a different owner or name. A PR URL whose repo is not step 2 is out of scope — skip it and say so.

If the worktree is dirty, stop. Do not checkout a PR over uncommitted work.

## 1. Which PRs

- Numbers or URLs they gave, after the URL check above.
- No number, or "all" → `gh pr list --state open` in this repo only.

Skip drafts. One PR at a time. Do not merge a later PR to get past a blocked one.

## 2. Each PR, in this order

`gh pr checkout N` when this checkout is not already that branch.

### Conflicts

`gh pr view N --json isDraft,mergeable,mergeStateStatus,baseRefName`

Skip this PR when it is a draft, its base is not the default branch, or `mergeStateStatus` is `DIRTY`, `CONFLICTING`, `BEHIND`, or `UNKNOWN`. Say so. Do not rebase and do not force-push.

### Review notes

Read unresolved review threads. A note that shows a real break is a finding. Read and follow `loop-review-fix-s` for those findings, then `docs-update-s` if the fix changed behavior or docs. Commit and push the **PR branch** only.

### Run the checks

Run `harness/LOCAL.md` **Ship toolchain** from the repo root. If that section is missing, run the repo's own check command (this kit: `npm run check:cursor`).

That run is the check. An empty GitHub `statusCheckRollup` is fine after it passes. Do not skip a PR only because GitHub has no checks.

If the run fails, the failure is a finding. Read and follow `loop-review-fix-s`, then `docs-update-s` when behavior or docs changed. Commit, push the PR branch, and run the checks again. If the loop exits **stopped** or the checks still fail, do not merge this PR.

### GitHub checks, when they exist

If `statusCheckRollup` is non-empty, every check must be finished and green before merge: CheckRun `COMPLETED` + `SUCCESS`, or StatusContext `SUCCESS`. `SKIPPED` / `NEUTRAL` is ok. Pending or failing → do not merge. A failing check is a finding; use the same fix loop, push, and re-run. Do not use `--admin`.

## 3. Merge

When the local checks passed, GitHub is green or has no checks, and the PR is `MERGEABLE` and not conflicting:

`gh pr merge N --merge`

No `--repo` override. Do not delete the branch unless they asked **this turn**.

## 4. Report

Repo `owner/name`. For each PR: checks run, fix loop or not, docs update or not, merged or skipped, and why.

For **skipped** conflicted/dirty PRs: list them and say **human picks close vs restack** — do **not** auto-close, rebase, or force-push.
