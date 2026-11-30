# Harness (canonical index)

**Version:** 1.0 · **Changelog:** [JOURNAL.md](./JOURNAL.md)

**sidestack** is the public home of the Sid agent kit. Copy `.cursor/` and `harness/` into your project; add **`harness/LOCAL.md`** (from [LOCAL.example.md](./LOCAL.example.md)) for repo-specific pins.

## Start

```
/oneshot-s
Goal: …
Done when: …
```

Read-only questions: `/oneshot-s` stops after `/plan-s` with the answer — no build, review, or PR.

## Skills (`.cursor/skills/`)

| Phase | Invoke |
|-------|--------|
| Orchestrator | `/oneshot-s` |
| Plan | `/plan-s` |
| Build | Same chat after `/plan-s` (see `harness/LOCAL.md`) |
| Review | `/review-s` |
| Fix | `/fix-s` |
| Sync | `/sync-s` |
| Push | `/push-s` |

3× review⇄fix max. Always-on rule: `.cursor/rules/sidestack.mdc`.

**Ship:** `/push-s` = **branch + PR only** — agents never push or merge `main` unless you ask this turn.