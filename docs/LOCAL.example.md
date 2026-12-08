# LOCAL.md (copy to `harness/LOCAL.md` per project)

Repo-specific pins. Shared skills read this file; they do **not** hard-code framework or host.

**Review pins** live in this file (no setup skill). Kit source: `skills/` on the sidestack repo; your app gets `.cursor/skills/` from copy or sync.

## Review pins

| Field | Default |
|-------|---------|
| review place | `same chat` (or `fresh subagent`) |
| review count | `1` (use `2` only for high-stakes product code) 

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
- **No** full toolchain (`build`, `lint`, tests) until **`/push-s`** unless LOCAL pins say otherwise. Editor lints OK during build-s/fix-s.
- Push to **`main`** only in **`/push-s`** after review is **clean** and the gate passes (or the human invokes **`/push-s`** this turn).
- UI changes: stale-response guards, unmount, no duplicate in-flight fetches on touched paths.
- When Done when is met: list files changed, gaps, then stop — or **`/loop-review-fix-s`** / **`/oneshot-s`** for review next.

## Proof (`/plan-s`, `/review-s`, `/push-s`)

App repos using sidestack **must** ship a verify workflow (install copies `templates/github/verify-app.yml` → `.github/workflows/verify.yml` if missing). Product ships prove with **github-artifact** on the **`main` commit**, not host-green alone.

| Field | Pin |
|-------|-----|
| CI workflow | `.github/workflows/verify.yml` |
| Artifact name | `verify-proof` (or rename here + in the workflow) |
| Cloud agent | Screenshot/video on commit when UI/taste CI cannot cover; author-local-only does not count |

**github-artifact** = default for app/product behavior. **cloud-agent-video** = add-on for flows CI cannot see. **command** for CLI-only. **diff is the proof** for docs/skills/kit prose only.

## Review don't-dos

Extend only what this repo needs, e.g.:

- **No PRs**
- No production deploy CLI unless asked this turn
- No paid/third-party generators unless asked this turn
- No fetching localhost (if owner verifies UI manually)

## Docs update (`/docs-update-s`)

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

Or `cargo test`, `go test ./...`, etc. Fail → back to build-s/fix-s, then `/push-s` again.

## Deploy (`/push-s`)

**Agents:** optional short-lived branch → gate → rebase on **`main`** → **push `main`**. **No PRs.**

**Humans:** host deploys from **`main`** per your pipeline. New product behavior behind feature flags when LOCAL or plan-s require it.