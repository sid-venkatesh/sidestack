# LOCAL.md

Repo-specific pins for the **sidestack kit repo**. App repos copy from `docs/LOCAL.example.md`.

## Identity

| Field | Value |
|-------|--------|
| Repo name | `sidestack` |
| App root | repo root |
| Docs to read on discover | `README.md`, `docs/HARNESS.md` |

## Discover (`/plan-s`, `/review-s`)

1. `harness/LOCAL.md` (this file)
2. `skills/` or area being changed
3. `docs/JOURNAL.md` for kit version

## Build constraints (`/build-s`)

- Implement **only** Done when — no drive-by refactors.
- **Agents never push or merge `main`** unless the human asks **this turn**.
- **No** full toolchain until **`/pr-s`** unless this file says otherwise. Editor lints OK during build.
- **`/oneshot-s` ship runs** must reach **`/pr-s`** (see `oneshot-s` Ship completion).

## Proof (`/plan-s`, `/review-s`, `/pr-s`)

| Field | Value |
|-------|--------|
| CI workflow | `.github/workflows/verify.yml` |
| Artifact name | `verify-proof` |
| Cloud agent | N/A for kit prose; use **diff is the proof** for skills/docs-only |

Kit PRs: **github-artifact** from `verify` (runs `npm run check:cursor`). Docs/skills-only may still use **diff is the proof** when no product runtime changed.

## Review don't-dos

- No merging PRs unless human asks this turn (`/merge-s` only).
- No production deploy.
- Conflicts on `/merge-s`: skip + report close-vs-restack; never auto-rebase.

## Docs update (`/docs-update-s`)

| If this changed | Update |
|-----------------|--------|
| Kit behavior / install | `README.md`, `docs/HARNESS.md` |
| Kit version | `docs/HARNESS.md`, `docs/JOURNAL.md`, `skills/oneshot-s/SKILL.md` kit line |
| Agent conventions | This file or `rules/sidestack.mdc` |

## Ship toolchain (`/pr-s`)

From repo root:

```bash
npm run check:cursor
```

## Deploy (`/pr-s`)

Feature branch + PR. **`/merge-s`** runs the ship toolchain above, fixes failures, then merges this repo.