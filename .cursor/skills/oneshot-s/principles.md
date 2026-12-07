# sidestack principles (inline index)

Read this when any phase needs a rule name. Adapted from pstack; see README attribution.

| Principle | Rule |
|-----------|------|
| Smallest change | Bias deletion and the smallest diff that meets done-when. |
| Prove it works | Verify the real artifact: run, read the value, inspect the diff. Proxies do not count. |
| Fix root causes | Fix the first wrong decision. A guard is a fix only when that state is legitimate. |
| Attack the premise | Two review fails on the same premise → stop; test the premise before another fix. |
| Budget | **Minimum spend that still meets done-when**—not cheap for cheap's sake. Scale reviewers and subagents to stakes. One at a time. |
| Separate jobs | Plan does not implement. Build does not review. Review does not author. |
| Phase chaining | Only **`/oneshot-s`** auto-runs the next phase. Any other `-s` skill stops at its exit. |
| Ship completion | On **`/oneshot-s`** with fit **Sure**, run through **`/push-s`** (gate + push **`main`**) unless read-only or loop **stopped**. **No PRs.** |
| Guard context | Route heavy reads to one subagent; keep summaries in the main thread. |
| Never block | Reversible work proceeds; present the result. Confirm only irreversible acts. |
| Gate before main | Review runs **before** push (loop-review-fix-s), then toolchain + attested proof in **`/push-s`**. Diff-only or author-local capture is not enough for product behavior. |