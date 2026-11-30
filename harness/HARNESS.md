# Harness (canonical index)

**Version:** 1.2 · **Changelog:** [JOURNAL.md](./JOURNAL.md)

**sidestack** is the public home of the Sid agent kit. Copy `.cursor/` and `harness/` into your project; add **`harness/LOCAL.md`** (from [LOCAL.example.md](./LOCAL.example.md)) for repo-specific pins.

## Start

```
/oneshot-s
Goal: …
Done when: …
```

Read-only questions: `/oneshot-s` stops after `/plan-s` with the answer — no ship pipeline.

## Skills (`.cursor/skills/`)

| Role | Invoke |
|------|--------|
| Router | `/oneshot-s` |
| Plan | `/plan-s` |
| Build | `/build-s` |
| Review | `/review-s` |
| Fix | `/fix-s` |
| Docs update | `/docs-update-s` |
| PR | `/pr-s` |

3× review⇄fix max. Always-on rule: `.cursor/rules/sidestack.mdc`.

**Ship:** **`/pr-s`** = toolchain + **branch + open PR** — agents never push or merge `main` unless you ask this turn.