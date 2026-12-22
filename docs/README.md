# Design documents and review

This folder holds the design record of Untitled Zombie Game and the review
of it. The game itself is in `game/`, and each version is a tag `v0.0.N`,
saved and playable.

## Files

- `prompt-export.txt` — every game prompt the designer sent in the trading chat,
  word for word with message ids and times, and the replies. 19 prompts,
  6609 to 6696, sent on 2026-12-15 and 2026-12-16 (UTC) and copied here
  unchanged.
- `world-design.txt` — the world under the headings the designer gave in message
  6666, each section split into DECIDED (the designer's words), PROPOSED (options
  for him to accept, change or drop) and OPEN QUESTIONS. Written by the
  Claude agent, copied unchanged from `~/skycoin-cx-project/cx-zombie-design/`.
- `stage-plan.txt` — the story stages and the project stages, written by
  the Claude agent, copied unchanged from the same folder. Note: it
  predates message 6692. The designer made the late-1990s low poly look and the
  vertical traversal v3, and moved the underground and the invasion to
  v4, so the version scopes in this file are partly superseded.
- `review-findings.md` — the qwen bot's review of the game code and the
  prompt export: bugs, observations, coverage and the test baseline.
- `../patches/` — the death fixes as a patch against v2, kept for the
  record because v1 and v2 are saved versions and stay unchanged. The
  same fixes are applied to v3 on this branch; the findings say how they
  were verified.

The design files refer to each other by their original names:
`zombie-prompt-export.txt` is `prompt-export.txt`, `zombie-world-design.txt`
is `world-design.txt`, and `zombie-stage-plan.txt` is `stage-plan.txt`.
The copies here are unchanged, so the references inside them still use
the original names.

## Who decides what

The designer sets the creative direction (message 6624). The DECIDED lines in
the design files are his. The PROPOSED lines are options, not decisions.
Open questions go to the designer; bugs, performance and code quality are fixed
or reported directly.
