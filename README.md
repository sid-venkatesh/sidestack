# sidestack

**A minimal agent harness for Cursor** — one entry point, separate jobs, skeptical review, ship on a branch with proof.

Give the agent a **Goal** and **Done when**; it plans, builds, review-fixes in a loop, updates docs, and opens a PR. It does **not** push or merge `main` unless you say so this turn.

**Kit version:** [1.8.3](harness/HARNESS.md) · **Changelog:** [harness/JOURNAL.md](harness/JOURNAL.md)

---

## Why sidestack?

| You want… | sidestack gives you… |
|-----------|----------------------|
| Agents that “just code” | **Phases with borders** — plan does not implement; build does not review; review does not author. |
| Review that nods along | **Evidence-only review** — findings need commands, diffs, or named proof; max 3 review⇄fix passes. |
| Twenty slash commands | **Nine skills** (`*-s`) — enough rigor without plugin sprawl; names avoid Cursor’s `/review` and `/goal`. |
| Full [pstack](https://github.com/cursor/plugins/tree/main/pstack) bills | **Budget-aware setup** — `review count` 1 by default; opt-in second reviewer on pass 1 when stakes need it. |
| Cheapest tokens always | **Minimum spend that meets Done when** — not cheap globally; scale review depth to the work. |

Inspired by pstack’s discipline, rewritten for Cursor plans, nine skills, and a single **`/oneshot-s`** router. Procedure detail inside the skills is MIT-adapted from pstack — see [Attribution](#attribution).

**Cursor-first.** Skills are plain markdown; `/setup-s` writes model slots to `~/.cursor/rules/sidestack-setup.mdc`. Other hosts can fork and replace setup.

---

## Try it (≈2 minutes)

1. **Clone or copy** this repo (or copy only the kit folders below into your project).
2. In **your** repo root, ensure you have:
   - `.cursor/skills/` (all `*-s` folders)
   - `.cursor/rules/sidestack.mdc`
   - `harness/HARNESS.md`, `harness/JOURNAL.md`
3. Copy [`harness/LOCAL.example.md`](harness/LOCAL.example.md) → `harness/LOCAL.md` and fill in app paths, ship toolchain, and don’t-dos.
4. In Cursor chat, run **`/setup-s`** once (plan, build, review slots + **`review count`**).
5. Start a task with **`/oneshot-s`** and attach the skill from the `/` menu:

```
/oneshot-s
Goal: Add retry to the upload client when the network drops.
Done when: Unit test fails without retry and passes with; README mentions backoff.
```

Read-only questions use the same skill — it stops after **`/plan-s`** with an answer (no PR).

**Orchestrator index:** [`harness/HARNESS.md`](harness/HARNESS.md)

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

You can run any phase alone (`/plan-s`, `/loop-review-fix-s`, …). Oneshot reads each `SKILL.md` and does not skip phases after a **Sure** fit.

---

## Skills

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

---

## Principles

- **Separate jobs** — fresh intent each phase; frozen goal and done-when after plan.
- **Adversarial review** — second reviewer on pass 1 only when setup has `review count: 2` (not docs-only loops).
- **Minimum spend** — rigor matches **Done when**; build/lint/tests mainly on **`/pr-s`** per `harness/LOCAL.md`.
- **Smallest change** that meets Done when.

Deeper rules: [`.cursor/skills/oneshot-s/principles.md`](.cursor/skills/oneshot-s/principles.md)

---

## What’s new

Recent kit releases (detail in [`harness/JOURNAL.md`](harness/JOURNAL.md)):

- **1.8.3** — README as public showcase (why sidestack, try flow, diagram, changelog links).
- **1.8.2** — Review rigor from plan; oneshot gate before loop; clearer dual-reviewer and premise-stop behavior.
- **1.8** — Pstack-grade interiors: task shapes, build procedure files, optional `review count: 2`, principles index.
- **1.7** — `loop-review-fix-s`, subscription-aware `/setup-s`.

This repo is **actively maintained**; watch or star if you want kit updates. Open issues or PRs for gaps you hit while dogfooding.

---

## Ship rule

**`/pr-s`** runs your toolchain (from `LOCAL.md`), then **branch + open PR**. Agents do **not** push or merge `main` unless you ask that turn.

---

## Attribution

Procedure detail inside the skills (plan shapes, build steps, evidence review, principles) is **adapted from [pstack](https://github.com/cursor/plugins/tree/main/pstack)** by Lauren Tan (MIT). sidestack rewrites that material for nine skills, Cursor plan budgets, and `review count` — it does not ship the pstack plugin.

Early versions grew from a personal-site agent kit, then generalized for any repo (history in JOURNAL).

## License

MIT — see [LICENSE](LICENSE). pstack is MIT; retain its attribution when you borrow from it.