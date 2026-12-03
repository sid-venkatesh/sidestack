# LOCAL.md (copy to `harness/LOCAL.md` per project)

Repo-specific pins. Shared skills read this file; they do **not** hard-code framework or host.

**Cursor setup (once per machine):** run **`/setup-s`**; plan, build, review slots, and **`review count`** are saved in `~/.cursor/rules/sidestack-setup.mdc`, not in this repo. Kit source lives in `skills/` on the sidestack repo; your app gets `.cursor/skills/` from copy or sync.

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

## Build constraints (`/build-s`)

- Implement **only** Done when — no drive-by refactors or extra features.
- **Agents never push or merge `main`** unless the human asks **this turn** — ship via **`/pr-s`** (branch + open PR).
- **No** full toolchain (`build`, `lint`, tests) until **`/pr-s`** unless LOCAL pins say otherwise. Editor lints OK during build-s/fix-s.
- UI changes: stale-response guards, unmount, no duplicate in-flight fetches on touched paths.
- When Done when is met: list files changed, gaps, then **`/loop-review-fix-s`** (or **`/review-s`** alone; no self-review).

## Proof (`/plan-s`, `/review-s`, `/pr-s`)

App repos using sidestack **must** ship a verify workflow (install copies `templates/github/verify-app.yml` → `.github/workflows/verify.yml` if missing). Product PRs prove with the **github-artifact**, not Vercel-green alone.

| Field | Pin |
|-------|-----|
| CI workflow | `.github/workflows/verify.yml` |
| Artifact name | `verify-proof` (or rename here + in the workflow) |
| Cloud agent | Cursor cloud agent capture on PR when UI/taste CI cannot cover; author-local video does **not** approve |

**github-artifact** = default for app/product behavior. **cloud-agent-video** = add-on for flows CI cannot see. **command** for CLI-only. **diff is the proof** for docs/skills/kit prose only.

## Review don't-dos

Extend only what this repo needs, e.g.:

- No production deploy CLI unless asked this turn
- No paid/third-party generators unless asked this turn
- No fetching localhost (if owner verifies UI manually)

## Docs update (`/docs-update-s`)

| If this changed | Update |
|-----------------|--------|
| Routes, APIs, env, runtime behavior | Project `README`, env example, ops doc |
| Agent / harness conventions | This `LOCAL.md` or `docs/AGENTS.md` |
| Shipped feature with gaps worth tracking | Repo session journal (if you keep one) |

## Ship toolchain (`/pr-s`)

From repo root, run what this project uses, e.g.:

```bash
npm run build && npm run lint
```

Or `cargo test`, `go test ./...`, etc. Fail → back to build-s/fix-s, then `/pr-s` again.

## Deploy (`/pr-s`)

**Agents:** feature branch + commit + `gh pr create` (or update PR). **Never** `git push origin main` or merge unless the human explicitly asks **this turn**.

**Humans:** merge PR → default branch → your host deploys from there.