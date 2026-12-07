---
name: chat-handoff-s
description: >-
  sidestack /chat-handoff-s — export a short copy-paste chat summary to start a
  fresh chat without losing the thread. Use when the human says handoff, export
  chat, summarize for new chat, chat too big, or start clean.
---

# chat-handoff-s

**Job:** one pasteable card for a **new chat**. Not a diary.

## When

Human asks to hand off / export / summarize for a new chat, or the thread is bloated.

## Output (only this — fenced, ready to copy)

```text
HANDOFF
Goal: <one line>
Now: <what’s true right now — branch/`main` commit/files>
Broken: <what still fails, or none>
Next: <one next slice only>
Don’t: <landmines / out of scope>
Proof: <how we’ll know it worked>
Repos / files: <only what the new chat must open>
```

## Rules

- `/tiktok-brain-s`: short lines, plain words, no essay.
- Max ~15 lines inside the fence. Cut ruthlessly.
- Prefer links (`main` commit, branch) over history.
- Do **not** paste old tool logs, diffs, or “we tried X then Y”.
- If multiple open goals: pick the **active** one; list others under Don’t as “later: …”.
- End after the fence with one line: **Paste into a new Agent chat.**
