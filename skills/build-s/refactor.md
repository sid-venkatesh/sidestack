# build-s — refactor shape

1. **Behavior unchanged** — same observable outputs for the same inputs.
2. **Proof** — same checks before and after (tests, command, or diff with an explicit parity statement).
3. **Sequence** — small verifiable units; one logical change per commit if the plan asks for several.
4. **No** feature flags or compatibility layers unless done-when requires them.
5. **Done** when the proof passes and the diff only restructures what the plan allowed.