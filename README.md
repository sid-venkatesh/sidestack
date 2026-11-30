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
3. Run **`/setup-s`** once (or let **`/oneshot-s`** run it) — pick your Cursor plan and plan / build / review models; saved in `~/.cursor/rules/sidestack-setup.mdc`.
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
| `/setup-s` | Cursor plan; saves plan, build, and review model slots |
| `/plan-s` | Scope and done-when |
| `/build-s` | Implement |
| `/loop-review-fix-s` | Loop review then fix until clean or stop |
| `/review-s` | One adversarial review pass |
| `/fix-s` | Patch surviving findings |
| `/docs-update-s` | Docs after review passes |
| `/pr-s` | Prove, branch, open PR |

## Principles

- **Separate jobs, fresh intent** — plan does not implement; build does not review; review does not author.
- **Adversarial review** — `/loop-review-fix-s` or `/review-s` + `/fix-s`; max 3 review passes; same premise twice stops the loop.
- **Toolchain on PR** — keep review/fix loops cheap.
- **Smallest change** that meets Done when.

## Roadmap (public)

Evolve toward rigorous, token-aware workflows (inspired by [pstack](https://github.com/cursor/plugins/tree/main/pstack)) using **this** skill set first — prove behavior, root-cause fixes, task shape without skill sprawl. Per-subscription model routing comes later.

## License

MIT — see [LICENSE](LICENSE).