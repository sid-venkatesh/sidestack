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
- **No** full toolchain until **`/push-s`** unless this file says otherwise. Editor lints OK during build.
- **`/oneshot-s` ship runs** must reach **`/push-s`** (see `oneshot-s` Ship completion).
- Push to **`main`** happens only in **`/push-s`** after review is **clean** and the gate passes (or the human invokes **`/push-s`** this turn).

## Proof (`/plan-s`, `/review-s`, `/push-s`)

| Field | Value |
|-------|--------|
| CI workflow | `.github/workflows/verify.yml` |
| Artifact name | `verify-proof` |
| Cloud agent | N/A for kit prose; use **diff is the proof** for skills/docs-only |

Kit ships: **github-artifact** from `verify` on the **`main` commit** (runs `npm run check:cursor`). Docs/skills-only may use **diff is the proof** when no product runtime changed.

## Review don't-dos

- **No PRs** — no `gh pr create`, no merge queue.
- No production deploy unless the human asks this turn.
- No force-push to `main` unless LOCAL allows and the human asked this turn.

## Docs update (`/docs-update-s`)

| If this changed | Update |
|-----------------|--------|
| Kit behavior / install | `README.md`, `docs/HARNESS.md` |
| Kit version | `docs/HARNESS.md`, `docs/JOURNAL.md`, `skills/oneshot-s/SKILL.md` kit line |
| Agent conventions | This file or `rules/sidestack.mdc` |

## Ship toolchain (`/push-s`)

From repo root:

```bash
npm run check:cursor
```

## Deploy (`/push-s`)

Short-lived agent branch → gate → rebase on **`main`** → **push `main`**. Feature flags per plan-s/LOCAL when product behavior ships.