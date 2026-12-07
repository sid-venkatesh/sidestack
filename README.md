# sidestack

**A minimal agent harness for Cursor** — one entry point, separate jobs, skeptical review, ship on a branch with proof.

Give the agent a **goal**; plan-s writes **done-when** and **proof** (you only answer when the plan is ambiguous). It builds, review-fixes in a loop, updates docs, opens a PR, and may **approve** when proof on the PR matches done-when. It does **not** merge `main` unless you say so this turn.

**Kit version:** [2.3.2](docs/HARNESS.md) · **Changelog:** [docs/JOURNAL.md](docs/JOURNAL.md) · **Community:** [Discussions](https://github.com/sid-venkatesh/sidestack/discussions)

---

## Repo layout (like [pstack](https://github.com/cursor/plugins/tree/main/pstack))

```text
skills/              ← source of truth (all *-s skills, incl. tiktok-brain-s / chat-handoff-s)
rules/               ← sidestack.mdc + tiktok-brain.mdc
templates/github/    ← verify-app.yml → app `.github/workflows/verify.yml`
.cursor-plugin/      ← plugin.json + marketplace.json (install from GitHub)
docs/                ← HARNESS, JOURNAL, LOCAL.example
scripts/             ← sync-cursor.mjs, install-into-app.mjs
.cursor/skills/      ← generated in this repo via npm run sync:cursor (kit dev)
```

In **your app**, install the plugin or run the install script — you get skills, rules, **`harness/LOCAL.md`**, and a **`verify`** workflow that uploads **`verify-proof`**. Fill LOCAL pins (toolchain + Proof).

---

## Why sidestack?

| You want… | sidestack gives you… |
|-----------|----------------------|
| Agents that “just code” | **Phases with borders** — plan does not implement; build does not review; review does not author. |
| Review that nods along | **Evidence-only review** — findings need commands, diffs, or named proof; max 3 review⇄fix passes. |
| Twenty slash commands | **Nine skills** (`*-s`) — enough rigor without plugin sprawl; names avoid Cursor’s `/review` and `/goal`. |
| Full pstack bills | **Budget-aware setup** — `review count` 1 by default; opt-in second reviewer on pass 1 when stakes need it. |
| Cheapest tokens always | **Minimum spend that meets Done when** — not cheap globally; scale review depth to the work. |

Inspired by pstack’s discipline, rewritten for Cursor plans, ten skills, and a single **`/oneshot-s`** router. Procedure detail inside the skills is MIT-adapted from pstack — see [Attribution](#attribution).

**Cursor-first.** Skills are plain markdown; `/setup-s` writes model slots to `~/.cursor/rules/sidestack-setup.mdc`. Other hosts can fork and replace setup.

---

## Try it (≈2 minutes)

**A — Cursor plugin (recommended)** — no Cursor marketplace review; you import this repo:

1. **Customize** (sidebar) → add marketplace **From GitHub** → `https://github.com/sid-venkatesh/sidestack`
2. **Install** the **sidestack** plugin (user or project scope).
3. In **your app repo**, seed pins (plugin does not write this file):

```bash
git clone https://github.com/sid-venkatesh/sidestack.git
node sidestack/scripts/install-into-app.mjs .   # only harness/LOCAL.md if you already use the plugin
# or full copy path without plugin:
node sidestack/scripts/install-into-app.mjs /path/to/your-app
```

4. Edit **`harness/LOCAL.md`** (ship toolchain, paths, don’t-dos).
5. Run **`/setup-s`** once (plan, build, review slots + **`review count`**).
6. Start **`/oneshot-s`** from the `/` menu:

**B — Copy only** — clone sidestack and run `node scripts/install-into-app.mjs /path/to/your-app` (same steps 4–6).

**Kit dev** in this repo: `npm run sync:cursor` refreshes `.cursor/` for local editing.

Example task:

```
/oneshot-s
Goal: Add retry to the upload client when the network drops.
Done when: Unit test fails without retry and passes with; README mentions backoff.
```

Read-only questions use the same skill — it stops after **`/plan-s`** with an answer (no PR).

**Orchestrator index:** [`docs/HARNESS.md`](docs/HARNESS.md)

---

## How it flows

```mermaid
flowchart LR
  A["/oneshot-s"] --> B["/setup-s"]
  B --> C["/plan-s"]
  C --> D["/build-s"]
  D --> E["/loop-review-fix-s"]
  E --> F["/docs-update-s"]
  F --> G["/pr-s"]
```

You can run any phase alone — each stops at its own exit. Only **`/oneshot-s`** auto-chains phases after a **Sure** fit (reads each `SKILL.md` under `.cursor/skills/`).

---

## Skills (ten)

| Skill | Role |
|-------|------|
| `/oneshot-s` | Router |
| `/setup-s` | Cursor plan; plan/build/review slots and **`review count`** |
| `/plan-s` | Task shape, PR list, done-when, proof, review rigor |
| `/build-s` | Implement (bug / feature / refactor procedures) |
| `/loop-review-fix-s` | Loop review then fix until **clean** or **stopped** |
| `/review-s` | One adversarial review pass |
| `/fix-s` | Patch surviving findings |
| `/docs-update-s` | Docs after review passes |
| `/pr-s` | Toolchain proof, branch, open PR |
| `/merge-s` | This repo only: run checks, fix, update docs, then merge |

Canonical files live in [`skills/`](skills/oneshot-s/SKILL.md). Legacy names **`/sync-s`** and **`/push-s`** were renamed to **`/docs-update-s`** and **`/pr-s`** (see [`docs/JOURNAL.md`](docs/JOURNAL.md)).

---

## Kit development

Edit **`skills/`** or **`rules/`**, then:

```bash
npm run sync:cursor   # refresh .cursor/ for Cursor
npm run check:cursor  # CI: fail if .cursor/ is stale
```

**`pr-s`** on this repo stages `skills/`, `rules/`, `docs/`, `scripts/`, `.cursor-plugin/`, `plugin.json`, and the synced `.cursor/` tree.

---

## Principles

- **Separate jobs** — fresh intent each phase; frozen goal and done-when after plan.
- **Adversarial review** — second reviewer on pass 1 only when setup has `review count: 2` (not docs-only loops).
- **Minimum spend** — rigor matches **Done when**; build/lint/tests mainly on **`/pr-s`** per `harness/LOCAL.md`.
- **Smallest change** that meets Done when.

Deeper rules: [`skills/oneshot-s/principles.md`](skills/oneshot-s/principles.md)

---

## What’s new

Recent releases ([`docs/JOURNAL.md`](docs/JOURNAL.md)):

- **2.2.0** — **`/merge-s`** runs this repo's checks, fixes, updates docs, then merges.
- **2.1.1** — Oneshot must run through **`/pr-s`**; kit `harness/LOCAL.md`; ship plugin artifacts.
- **2.1.0** — **`/merge-s`**, plan-s done-when/proof, PR approve when proof matches.
- **1.9.2** — Cursor plugin manifest + GitHub marketplace; `install-into-app.mjs` for `harness/LOCAL.md` and copy installs.
- **1.9.1** — Discussions link; nine skills called out; retired `sync-s` / `push-s` noted in README.
- **1.9.0** — pstack-style layout: `skills/`, `rules/`, `docs/` + `sync-cursor`.
- **1.8.3** — README showcase; **1.8** — pstack interiors, `review count`; **1.7** — `loop-review-fix-s`.

**Tried it?** [Share what happened in Discussions](https://github.com/sid-venkatesh/sidestack/discussions) (half a paragraph is fine). Stars and watch are optional; real stories shape the kit.

Issues and PRs welcome for kit bugs and doc fixes.

---

## Ship rule

**`/pr-s`** runs your toolchain (from `harness/LOCAL.md`), then **branch + open PR**. Agents do **not** push or merge `main` unless you ask that turn.

---

## Attribution

Procedure detail inside the skills is **adapted from [pstack](https://github.com/cursor/plugins/tree/main/pstack)** by Lauren Tan (MIT). sidestack rewrites that material for ten skills, Cursor plan budgets, and `review count` — it does not ship the pstack plugin.

Early versions grew from a personal-site agent kit (history in JOURNAL).

## License

MIT — see [LICENSE](LICENSE). pstack is MIT; retain its attribution when you borrow from it.