# sidestack principles (inline index)

Read this when any phase needs a rule name. Adapted from pstack; see README attribution.

| Principle | Rule |
|-----------|------|
| Smallest change | Bias deletion and the smallest diff that meets done-when. |
| Prove it works | Verify the real artifact: run, read the value, inspect the diff. Proxies do not count. |
| Fix root causes | Fix the first wrong decision. A guard is a fix only when that state is legitimate. |
| Attack the premise | Two review fails on the same premise → stop; test the premise before another fix. |
| Budget | **Minimum spend that still meets done-when**—not cheap for cheap's sake. Aim for pstack-grade accuracy on substantive work; a slightly thinner kit is OK, silent under-review is not. Scale reviewers and subagents to stakes (proof, code vs docs-only). Do not spawn what setup did not buy. One at a time. |
| Separate jobs | Plan does not implement. Build does not review. Review does not author. |
| Phase chaining | Only **`/oneshot-s`** auto-runs the next phase. Any other `-s` skill stops at its exit. |
| Ship completion | On **`/oneshot-s`** with fit **Sure**, run through **`pr-s`** unless read-only or loop **stopped**. Feature-branch commit + open PR are part of the job, not optional polish. |
| Guard context | Route heavy reads to one subagent; keep summaries in the main thread. |
| Never block | Reversible work proceeds; present the result. Confirm only irreversible acts. |
| Approve on artifact | For product behavior, approve a PR only after a non-author re-opens the frozen **proof** (CI artifact or cloud-agent capture on the PR) and it matches **done-when**, including the named **failure case**. Diff-only or author-local video does not approve. |