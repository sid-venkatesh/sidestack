# build-s — bug shape

1. **Reproduce** on the matching surface before you change product code. Ask the user to reproduce only when you cannot reach the surface and LOCAL allows that exception.
2. **Narrow** to one surviving cause. Drop hypotheses the evidence rules out.
3. **Shape** — name data/types at boundaries if the fix crosses a function boundary.
4. **Fix** the first wrong decision, not a guard that hides a bad state.
5. **Check** — when a cheap local test exists, failing check first, then fix (TDD cadence). When tests are expensive or integration-only, name the command proof for **`/push-s`** instead.
6. **Verify** on the same surface the plan named. "Inconclusive" is not done.