# sidestack

Minimal Cursor agent harness: separate jobs, skeptical review, ship only when it is real.

One entry point — **`/oneshot-s`** with **Goal** and **Done when** — runs setup, then plan → build → **`/loop-review-fix-s`** → docs update → **open PR**. Nine skills (`*-s`) avoid colliding with Cursor’s built-in `/review` and `/goal`.

Forked from the Sid personal-site kit 3.3 and generalized for any repo. Index: [`harness/HARNESS.md`](harness/HARNESS.md).

**Maintained on Cursor.** Phase skills are portable; `/setup-s` and model slots assume Cursor. Other hosts should fork and own setup for that environment.

## Install in your project

1. Copy into your repo root:
   - `.cursor/skills/` (all `*-s` folders)
   - `.cursor/rules/sidestack.mdc`
   - `harness/HARNESS.md` and `harness/JOURNAL.md`
2. Copy [`harness/LOCAL.example.md`](harness/LOCAL.example.md) → `harness/LOCAL.md` and fill in your tree, toolchain, and don’t-dos.
3. Run **`/setup-s`** once (or let **`/oneshot-s`** run it) — Cursor plan, model slots, **`review count`** (1 by default; 2 only if you opt in on Premium+); saved in `~/.cursor/rules/sidestack-setup.mdc`.
4. Invoke **`/oneshot-s`** from the `/` menu before your message (so the skill attaches).

## Example

```
/oneshot-s
Goal: Add retry to the upload client when the network drops.
Done when: Unit test fails without retry and passes with; README mentions backoff.
```

Questions and read-only tasks: same skill — it stops after **`/plan-s`** with the answer (no PR).

## Ship rule

**`/pr-s`** runs your toolchain, then **branch + open PR**. Agents do **not** push or merge `main` unless you ask that turn.

## Skills

| Skill | Role |
|-------|------|
| `/oneshot-s` | Router |
| `/setup-s` | Cursor plan; plan/build/review slots and **`review count`** |
| `/plan-s` | Task shape, PR list, done-when, proof |
| `/build-s` | Implement |
| `/loop-review-fix-s` | Loop review then fix until clean or stop |
| `/review-s` | One adversarial review pass |
| `/fix-s` | Patch surviving findings |
| `/docs-update-s` | Docs after review passes |
| `/pr-s` | Prove, branch, open PR |

## Principles

- **Separate jobs, fresh intent** — plan does not implement; build does not review; review does not author.
- **Adversarial review** — `/loop-review-fix-s` or `/review-s` + `/fix-s`; max 3 passes; second reviewer only when setup saved `review count: 2` (not on docs-only passes).
- **Minimum spend** — rigor in plan and review matches **Done when** (pstack-grade when stakes need it); build/lint/tests mainly on **`/pr-s`** per `harness/LOCAL.md`.
- **Smallest change** that meets Done when.

## Attribution

Procedure detail inside the skills (plan shapes, build steps, evidence review, principles) is **adapted from [pstack](https://github.com/cursor/plugins/tree/main/pstack)** by Lauren Tan (MIT). sidestack rewrites that material for nine skills, Cursor plan budgets, and `review count` — it does not ship the pstack plugin.

## License

MIT — see [LICENSE](LICENSE). pstack is MIT; retain its attribution when you borrow from it.