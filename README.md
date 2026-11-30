# sidestack

Minimal Cursor agent harness: separate jobs, skeptical review, ship only when it is real.

One entry point — **`/oneshot-s`** (router) with **Goal** and **Done when** — schedules plan → build → review ⇄ fix → docs update → **open PR**. Seven skills (`*-s`) avoid colliding with Cursor’s built-in `/review` and `/goal`.

Forked from the Sid personal-site kit 3.3 and generalized for any repo. Index: [`harness/HARNESS.md`](harness/HARNESS.md).

## Install in your project

1. Copy into your repo root:
   - `.cursor/skills/` (all `*-s` folders)
   - `.cursor/rules/sidestack.mdc`
   - `harness/HARNESS.md` and `harness/JOURNAL.md`
2. Copy [`harness/LOCAL.example.md`](harness/LOCAL.example.md) → `harness/LOCAL.md` and fill in your tree, toolchain, and don’t-dos.
3. In Cursor, invoke **`/oneshot-s`** from the `/` menu before your message (so the skill attaches).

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
| `/plan-s` | Scope and done-when |
| `/build-s` | Implement |
| `/review-s` | Adversarial review |
| `/fix-s` | Patch findings |
| `/docs-update-s` | Docs after review passes |
| `/pr-s` | Prove, branch, open PR |

## Principles

- **Separate jobs, fresh intent** — plan does not implement; build does not review; review does not author.
- **Adversarial review** — disprove Done when from the diff; max 3 review⇄fix rounds.
- **Toolchain on PR** — keep review/fix loops cheap.
- **Smallest change** that meets Done when.

## Roadmap (public)

Evolve toward rigorous, token-aware workflows (inspired by [pstack](https://github.com/cursor/plugins/tree/main/pstack)) using **this** skill set first — prove behavior, root-cause fixes, task shape without skill sprawl. Per-subscription model routing comes later.

## License

MIT — see [LICENSE](LICENSE).