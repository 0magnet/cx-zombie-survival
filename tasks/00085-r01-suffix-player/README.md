# 00085 R01: Fof and Fon suffix on every function and its file, system player

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R01, Fof and Fon suffix on every function and its file. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R01`
- Count: 25 (line numbers count without the `// task` comments)

## Fix

Rename each function with the suffix the scan asks for (Fon writes state, draws, prints or calls a Fon; Fof does none of these). Delete this folder and the `// task 00085` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `player.cx:135` `mouseButtonEvent`: no suffix, wants Fon
- `player.cx:147` `inputRead`: no suffix, wants Fon
- `player.cx:173` `keyDown`: no suffix, wants Fof
- `player.cx:178` `keyPressed`: no suffix, wants Fof
- `player.cx:183` `keyAxis`: no suffix, wants Fof
- `player.cx:194` `playerReset`: no suffix, wants Fon
- `player.cx:222` `forwardX`: no suffix, wants Fof
- `player.cx:227` `forwardZ`: no suffix, wants Fof
- `player.cx:232` `playerHurt`: no suffix, wants Fon
- `player.cx:260` `playerHeal`: no suffix, wants Fon
- `player.cx:267` `obstacleAhead`: no suffix, wants Fof
- `player.cx:276` `parkourStart`: no suffix, wants Fon
- `player.cx:332` `wallBeside`: no suffix, wants Fof
- `player.cx:347` `playerLook`: no suffix, wants Fon
- `player.cx:353` `playerUpdate`: no suffix, wants Fon
- `player.cx:421` `parkourMove`: no suffix, wants Fon
- `player.cx:453` `walkMove`: no suffix, wants Fon
- `player.cx:535` `bodyStep`: no suffix, wants Fon
- `player.cx:567` `slideMove`: no suffix, wants Fon
- `player.cx:579` `wallRunMove`: no suffix, wants Fon
- `player.cx:632` `promptShow`: no suffix, wants Fon
- `player.cx:711` `nearPoint`: no suffix, wants Fof
- `player.cx:718` `companionForPan`: no suffix, wants Fof
- `player.cx:739` `interact`: no suffix, wants Fon
- `player.cx:870` `weaponSelect`: no suffix, wants Fon
