# LOCAL.md (copy to `harness/LOCAL.md` per project)

Repo-specific pins. Shared skills read this file; they do **not** hard-code framework or host.

## Identity

| Field | Your project |
|-------|----------------|
| Repo name | `my-app` |
| App root | e.g. `app/`, `src/`, package roots |
| Docs to read on discover | e.g. `README.md`, `docs/AGENTS.md` |

## Discover (`/plan-s`, `/review-s`)

Minimum reads before changing code:

1. `harness/LOCAL.md` (this file)
2. Files in the area being changed
3. Env / routing docs if behavior or deploy may change

## Build constraints (after `/plan-s`)

- Implement **only** Done when — no drive-by refactors or extra features.
- **Agents never push or merge `main`** unless the human asks **this turn** — ship via **branch + PR** (`/push-s`).
- **No** full toolchain (`build`, `lint`, tests) until **`/push-s`** unless LOCAL pins say otherwise. Editor lints OK during build/fix.
- UI changes: stale-response guards, unmount, no duplicate in-flight fetches on touched paths.
- When Done when is met: list files changed, gaps, then stop — orchestrator runs **`/review-s`** (no self-review).

## Review don't-dos

Extend only what this repo needs, e.g.:

- No production deploy CLI unless asked this turn
- No paid/third-party generators unless asked this turn
- No fetching localhost (if owner verifies UI manually)

## Sync docs (`/sync-s`)

| If this changed | Update |
|-----------------|--------|
| Routes, APIs, env, runtime behavior | Project `README`, env example, ops doc |
| Agent / harness conventions | This `LOCAL.md` or `docs/AGENTS.md` |
| Shipped feature with gaps worth tracking | Repo session journal (if you keep one) |

## Ship toolchain (`/push-s`)

From repo root, run what this project uses, e.g.:

```bash
npm run build && npm run lint
```

Or `cargo test`, `go test ./...`, etc. Fail → back to build/fix, then `/push-s` again.

## Deploy (`/push-s`)

**Agents:** feature branch + commit + `gh pr create` (or update PR). **Never** `git push origin main` or merge unless the human explicitly asks **this turn**.

**Humans:** merge PR → default branch → your host deploys from there.