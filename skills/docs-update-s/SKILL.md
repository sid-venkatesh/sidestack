---
name: docs-update-s
description: >-
  sidestack /docs-update-s — update docs after review-s passes. Part of /oneshot-s.
disable-model-invocation: true
---

# docs-update-s

**Job:** docs + goal truth. **Not:** ship gate.

After **No findings**. No build/lint.

## 0. Goal check

Goal fully true? Else back to fix-s/build-s.

## 1. Docs (if behavior changed)

Per `harness/LOCAL.md` **Docs update**:

| Change | Update |
|--------|--------|
| Routes, APIs, env, runtime | Project docs LOCAL lists |
| Agent / harness conventions | `harness/LOCAL.md` or project AGENTS doc |
| Session note | Repo journal if you keep one |

Do not edit `skills/*-s` or shared `docs/HARNESS.md` unless the human asked. Kit passes may update `docs/JOURNAL.md`.

## 2. Report

Goal pass/fail; docs touched or **none**.

**Next:** `/pr-s`.