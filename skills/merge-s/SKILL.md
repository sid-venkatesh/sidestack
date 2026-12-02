---
name: merge-s
description: >-
  sidestack /merge-s — merge pull requests in the current git repo only, after
  CI is green. Never other repos. Invoke alone. Not part of /oneshot-s.
disable-model-invocation: true
---

# merge-s

**Job:** merge PRs the human asked for **this turn**, in **this workspace repo only**. **Not:** open PRs, not deploy, not search other repos.

`/oneshot-s` does not run this skill. "Merge all" means open PRs in **this** repo, not other folders on the machine.

## 0. This repo only

From the workspace root:

1. `git rev-parse --show-toplevel`. If that fails, stop. Do not look in a parent or sibling directory.
2. `gh repo view --json nameWithOwner,defaultBranchRef` with **no** `--repo` flag.
3. `git remote get-url origin` must be that same `owner/name`. If it is not, stop.
4. Never `cd` elsewhere to find PRs. Never `gh search`. Never pass `--repo` for a different owner or name. A PR URL whose repo is not step 2 is out of scope — skip it and say so.

## 1. Which PRs

- Numbers or URLs they gave, after the URL check above.
- "All" or "everything open" → `gh pr list --state open` in this repo only.

Skip drafts.

## 2. Gate (each PR, before any merge)

`gh pr view N --json isDraft,mergeable,mergeStateStatus,baseRefName,statusCheckRollup,reviewDecision`

Do **not** merge this PR unless every line is true:

- `isDraft` is false
- `baseRefName` is this repo's default branch
- `mergeable` is `MERGEABLE` and `mergeStateStatus` is `CLEAN` (conflicts, `BEHIND`, `BLOCKED`, `DIRTY`, or `UNKNOWN` → skip)
- `statusCheckRollup` is non-empty
- Every check is finished and green: CheckRun `status` COMPLETED and `conclusion` SUCCESS, or StatusContext `state` SUCCESS. `SKIPPED` / `NEUTRAL` on a check that is not required is ok. Pending, queued, failing, cancelled, timed out, action required, or missing conclusion → skip
- They did not ask you to use `--admin`

Empty rollup means no CI. Skip, unless they explicitly say **this turn** to merge with no CI.

Do not merge a PR that failed the gate "so the rest can land."

## 3. Merge

For PRs that passed: `gh pr merge N --merge` in this repo. No `--repo` override. Do not delete the branch unless they asked **this turn**.

## 4. Report

Repo `owner/name`. For each PR: merged or skipped, and the gate that failed.
