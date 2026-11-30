# Harness (canonical index)

**Version:** 1.8.3 · **Changelog:** [JOURNAL.md](./JOURNAL.md)

**sidestack** is the public home of the Sid agent kit. Copy `.cursor/` and `harness/` into your project; add **`harness/LOCAL.md`** (from [LOCAL.example.md](./LOCAL.example.md)) for repo-specific pins.

Maintained on **Cursor**. Other hosts fork the kit and replace `/setup-s` (or pins in `LOCAL.md`) for that tool.

## Start

```
/oneshot-s
Goal: …
Done when: …
```

`/oneshot-s` is the main entry. The other skills work alone. Oneshot reads each phase skill and follows it. It will not build when the plan is **Not sure** the goal can be finished.

Read-only questions: `/oneshot-s` stops after `/plan-s` with the answer — no ship pipeline.

## Skills (`.cursor/skills/`)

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

3× review⇄fix max via `/loop-review-fix-s`. **`review count`** in setup: 1 default, 2 optional on Premium+. **Spend:** minimum that meets done-when—not cheap globally (`oneshot-s/principles.md`). Always-on rule: `.cursor/rules/sidestack.mdc`. Build interiors: `build-s/bug.md`, `feature.md`, `refactor.md`.

**Ship:** **`/pr-s`** = toolchain + **branch + open PR** — agents never push or merge `main` unless you ask this turn.