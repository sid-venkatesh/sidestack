# Harness kit journal

**Kit history only** — not a product session log. Use each repo’s own journal for shipped features.

**Rules:** Newest first. **Never edit** an old entry; add a correction as a new entry. Kit version is the header in `HARNESS.md`.

---

## 1.2 — 2026-12-01

- **`/build-s`** — explicit implement phase (was implicit “build” after plan-s).
- **Rename:** `/push-s` → **`/pr-s`** (prove, branch, open PR; not “push main”).
- **`/oneshot-s`** — described as router in index and rule.

## 1.1 — 2026-12-01

- **Rename:** `/sync-s` → **`/docs-update-s`** (docs + goal truth before push). Former name was easy to misread as git or state sync.

## 1.0 — 2026-12-01

- **Public sidestack:** Host-neutral kit forked from personal-site kit **3.3** (`siddharth_venkatesh`).
- **Skills:** `.cursor/skills/*-s` + `sidestack.mdc`. Pins live in each repo’s `harness/LOCAL.md` (see `LOCAL.example.md`).
- **Read-only:** `/oneshot-s` stops after `/plan-s` when the request is a question or look-only — no ship pipeline.
- **Later (not in 1.0):** Model choice tuned to the user’s subscription; pstack-style playbooks and multi-model review as the kit evolves.