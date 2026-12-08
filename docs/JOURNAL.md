# Harness kit journal

**Kit history only** — not a product session log. Use each repo’s own journal for shipped features.

**Rules:** Newest first. **Never edit** an old entry; add a correction as a new entry. Kit version is the header in `HARNESS.md`.

---

## 2.4.2 — 2026-12-08

- **Removed `/setup-s`.** Model slots were dead weight (chat model + inherit). **review place** and **review count** live in `harness/LOCAL.md`.
- Skills/docs/README no longer mention `sidestack-setup.mdc`.
- Follow-up: `loop-review-fix-s` pass 2/3 wording now reads LOCAL **review place** (not “setup says”).

## 2.4.1 — 2026-12-07

- **README:** What’s new through **2.4.1**; ten skills consistent; no em-dash slop.
- **tiktok-brain** removed from kit (personal rule/skill → private repo `sid-venkatesh/tiktok-brain`).
- **GitHub About:** description + topics (`cursor`, `agents`, `harness`).
- **Plugin manifest:** `.cursor-plugin/marketplace.json` aligned to **2.4.1**, ten skills, push `main` (no PR).

## 2.4.0 — 2026-12-07

- **Ship:** **`/push-s`** only — CI gate, then **push `main`**; **`/pr-s`** and **`/merge-s`** removed. Review before push (no PR workflow). Pins: `LOCAL.md`, `sidestack.mdc`, `HARNESS.md`, `README.md`.

## 2.3.2 — 2026-12-07

- **Phase chaining:** only **`/oneshot-s`** auto-runs plan → build → review loop → docs → PR; every other `-s` skill stops at its own exit (`principles.md`, `sidestack.mdc`, phase skills).

## 2.3.1 — 2026-12-03

- Rename skills to **`-s` suffix**: `/tiktok-brain-s`, `/chat-handoff-s` (all kit skills use `-s`).

## 2.3.0 — 2026-12-03

- **github-artifact default:** kit + app `verify` workflows upload `verify-proof`; LOCAL.example / plan-s / pr-s pin it. Apps get workflow via `install-into-app`.
- **tiktok-brain** always-on rule + skill; **chat-handoff** skill.
- **plan-s:** visual align + Method/Challenge; **oneshot:** post-Sure build/ship completes through pr-s; **pr-s:** required Test link.
- **merge-s:** skipped dirty PRs → report close-vs-restack (no auto-rebase).
- **sync-cursor:** copies all `rules/*.mdc`.

## 2.2.0 — 2026-12-02

- **`/merge-s`:** run this repo's ship toolchain, send failures through `loop-review-fix-s` and `docs-update-s`, then merge. An empty GitHub check list is not a skip after that run passes. Still this repo only.

## 2.1.1 — 2026-12-02

- **Oneshot ship completion:** `oneshot-s`, `principles.md`, `sidestack.mdc`, `pr-s` — explicit run through PR; `/oneshot-s` authorizes feature-branch commit (not main).
- **Kit pins:** `harness/LOCAL.md` for this repo (`check:cursor` ship toolchain).
- **Plugin artifacts:** commit `.cursor-plugin/`, `plugin.json`, `install-into-app.mjs` aligned to **2.1.1**.

## 2.1.0 — 2026-12-02

- **`/merge-s`:** merge only in the current git repo, only when CI is green and GitHub reports CLEAN. Not part of `/oneshot-s`. Never scan other repos.

## 2.0.0 — 2026-12-02

- **Done-when:** plan-s infers done-when, failure case, and proof; user asks only when ambiguous.
- **Proof bus:** github-artifact, cloud-agent-video, command, diff (docs-only); review re-opens artifacts; pr-s **Verification** body + optional `gh pr review --approve`; not merge.
- **Oneshot:** skip review-rigor bump/waive ask when attested proof; kit **2.0.0**; LOCAL.example **Proof** section.

## 1.9.2 — 2026-12-02

- **Install:** `.cursor-plugin/plugin.json`, `marketplace.json`, root `plugin.json`; `scripts/install-into-app.mjs`; README/HARNESS install paths (GitHub marketplace, no catalog gate).

## 1.9.1 — 2026-12-01

- README: Discussions link for dogfood stories; explicit nine-skill list; note retired `sync-s` / `push-s` names; `oneshot-s` kit version aligned to 1.9.1.

## 1.9.0 — 2026-12-01

- **Layout (pstack-style):** canonical `skills/`, `rules/`, `docs/`; `npm run sync:cursor` → `.cursor/`; per-app pins still `harness/LOCAL.md`. Install docs: `docs/HARNESS.md`.
- **Rule paths:** `sidestack.mdc` and oneshot use `.cursor/skills/` + optional `docs/HARNESS` so app installs without the kit repo tree.

## 1.8.3 — 2026-12-01

- **README:** public showcase — why table, quick try, flow diagram, what’s new, maintainership CTA.

## 1.8.2 — 2026-12-01

- **Review rigor:** plan-s emits depth for substantive shapes; oneshot asks once before loop if setup is leaner; loop does not downgrade mixed code+docs diffs.
- Loop pass-1: second reviewer rules when `review count: 2`; premise tracked across passes for stop rule.

## 1.8.1 — 2026-12-01

- **Spend stance:** minimum spend that meets **Done when** (pstack-grade when stakes need it), not cheap globally — `principles.md`, `setup-s`, `HARNESS.md`, `sidestack.mdc`, README.

## 1.8 — 2026-12-01

- **Pstack-grade interiors** (MIT-adapted; README attribution): plan **task shape**, build procedure files, `oneshot-s/principles.md`.
- **`review count`** in setup (1 or 2); pass-1 dual review only when count is 2 and not docs-only; one subagent at a time.

## 1.7.1 — 2026-12-01

- Rename **`/review-fix-s`** → **`/loop-review-fix-s`**.

## 1.7 — 2026-12-01

- **`/loop-review-fix-s`** loops review then fix until **clean** or stop (3 passes, same premise twice). `/review-s` and `/fix-s` remain callable alone.
- **`/oneshot-s`** runs `loop-review-fix-s` after build instead of inlined review and fix todos.

## 1.6 — 2026-12-01

- **`/setup-s`** asks the user's **Cursor plan** (Free through Enterprise, legacy names, or Not sure). Defaults all slots to **inherit**; Premium+ may opt into fresh review and a stronger **build** slug when detected.
- Writes valid **`sidestack-setup.mdc`** with `alwaysApply: true`.
- **Slots run for real:** plan, build, fix use **plan** / **build** lines; review uses **review** + **review place** (slug on fresh subagent when set).

## 1.5 — 2026-12-01

- **`/setup-s`** asks cheap, standard, or heavy once and writes `~/.cursor/rules/sidestack-setup.mdc`: plan model, build model, review model, review place. A rejected slug or a wrong choice asks again and overwrites the file.
- **`/oneshot-s`** runs setup before plan on a ship. Read-only skips it. One reviewer, from that file.

## 1.4 — 2026-12-01

- **Review survives only with evidence.** Command output, missing proof, or a diff line. Compile, lint, and the author's summary do not count. Hidden bugs (guards that conceal a bad state) are findings.
- **Fix the cause.** A guard is a fix only when that state is legitimate. Two review fails on the same premise stop the loop.
- **Oneshot owns the list.** After a sure fit it writes the phase todos and runs them. Review gets a fresh brief: frozen goal, done-when, proof, diff. The user does not invoke each phase.

## 1.3 — 2026-12-01

- **`/oneshot-s` is the main entry.** It reads each child skill before that phase. Children stay callable alone.
- **Fit:** plan ends **Sure, one PR**, **Sure, several PRs** (ordered list, not a new skill), or **Not sure** (stop, no build).
- **Subscription:** ask once per chat — cheap (review in chat), standard or heavy (one fresh reviewer).
- **Proof:** the plan names it; review treats a missing command or screenshot as a gap; the PR body carries it.
- **Bar:** smallest production-ready change. UI, when present and unspecified, uses the repo's components or shadcn.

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