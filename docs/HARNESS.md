# Harness (canonical index)

**Version:** 2.3.2 · **Changelog:** [JOURNAL.md](./JOURNAL.md)

**sidestack** is the public agent kit (pstack-style layout). **Source of truth:** `skills/`, `rules/`, `docs/`, `templates/`. **Cursor runtime:** `.cursor/skills/`, `.cursor/rules/` (generated via `npm run sync:cursor` in this repo, or copy manually in yours).

## Install in your project

**Plugin:** Customize → marketplace from GitHub → `sid-venkatesh/sidestack` → install **sidestack** (uses `.cursor-plugin/marketplace.json` — not the official Cursor catalog).

**App pins:** the plugin loads skills and rules; each app still needs **`harness/LOCAL.md`** + **`.github/workflows/verify.yml`**. From a sidestack clone:

```bash
node scripts/install-into-app.mjs /path/to/your-app
```

That copies skills, all `rules/*.mdc` (including tiktok-brain), seeds LOCAL if missing, and adds **`verify.yml`** (artifact `verify-proof`) if missing. Fill LOCAL pins; run **`/setup-s`** once; then **`/oneshot-s`**. Skill folders always end in **`-s`**.

Maintained on **Cursor**. Other hosts fork the kit and replace `/setup-s` (or pins in `LOCAL.md`) for that tool.

## Start

```
/oneshot-s
Goal: …
Done when: …
```

`/oneshot-s` is the main entry and the **only** skill that auto-chains phases (plan → build → review loop → docs → PR). The other skills work alone — each stops at its own exit. Oneshot reads each phase skill and follows it. It will not build when the plan is **Not sure** the goal can be finished.

Read-only questions: `/oneshot-s` stops after `/plan-s` with the answer — no ship pipeline.

## Skills (`skills/` → `.cursor/skills/`)

| Role | Invoke |
|------|--------|
| Router | `/oneshot-s` |
| Setup | `/setup-s` |
| Plan | `/plan-s` |
| Build | `/build-s` |
| Review⇄fix loop | `/loop-review-fix-s` |
| Review (alone) | `/review-s` |
| Fix (alone) | `/fix-s` |
| Docs update | `/docs-update-s` |
| PR | `/pr-s` |
| Merge | `/merge-s` (this repo only; not part of oneshot) |
| Short answers | `/tiktok-brain-s` (also always-on rule) |
| Chat export | `/chat-handoff-s` |

3× review⇄fix max via `/loop-review-fix-s`. Plan writes **done-when** (user need not). App/product PRs: **github-artifact** from `verify` (`verify-proof`); UI taste may also need **cloud-agent-video**. **`/pr-s`** always includes a **Test** link; may **approve** when clean—never merge without human. **`review count`** in setup: 1 default, 2 when no attested proof yet. **Spend:** minimum that meets done-when—not cheap globally (`skills/oneshot-s/principles.md`). Always-on rules: `sidestack.mdc`, `tiktok-brain.mdc`. Build interiors: `build-s/bug.md`, `feature.md`, `refactor.md`.

**Kit dev:** after editing `skills/` or `rules/`, run `npm run sync:cursor` (or `npm run check:cursor` in CI).

**Ship:** **`/pr-s`** = toolchain + **branch + open PR**. **`/merge-s`** runs this repo's checks, fixes failures, updates docs, then merges. Agents never push or merge `main` unless you ask this turn.