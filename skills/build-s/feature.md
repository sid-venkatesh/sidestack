# build-s — feature shape

1. **Data shape first** — types and module boundaries before behavior that crosses them.
2. **Smallest slice** — one done-when for this ship only. No scope from later slices.
3. **Implement** only what the plan lists for this slice.
4. **Edges** — real behavior; no stubs or TODOs that fake done-when.
5. **Verify** using the proof the plan named (command, screenshot, or diff with a stated check).