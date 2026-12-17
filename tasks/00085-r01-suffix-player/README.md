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

- `player.cx:130` `mouseButtonEvent`: no suffix, wants Fon
- `player.cx:142` `inputRead`: no suffix, wants Fon
- `player.cx:168` `keyDown`: no suffix, wants Fof
- `player.cx:173` `keyPressed`: no suffix, wants Fof
- `player.cx:178` `keyAxis`: no suffix, wants Fof
- `player.cx:189` `playerReset`: no suffix, wants Fon
- `player.cx:217` `forwardX`: no suffix, wants Fof
- `player.cx:222` `forwardZ`: no suffix, wants Fof
- `player.cx:227` `playerHurt`: no suffix, wants Fon
- `player.cx:255` `playerHeal`: no suffix, wants Fon
- `player.cx:262` `obstacleAhead`: no suffix, wants Fof
- `player.cx:271` `parkourStart`: no suffix, wants Fon
- `player.cx:327` `wallBeside`: no suffix, wants Fof
- `player.cx:342` `playerLook`: no suffix, wants Fon
- `player.cx:348` `playerUpdate`: no suffix, wants Fon
- `player.cx:392` `parkourMove`: no suffix, wants Fon
- `player.cx:424` `walkMove`: no suffix, wants Fon
- `player.cx:506` `bodyStep`: no suffix, wants Fon
- `player.cx:538` `slideMove`: no suffix, wants Fon
- `player.cx:550` `wallRunMove`: no suffix, wants Fon
- `player.cx:603` `promptShow`: no suffix, wants Fon
- `player.cx:682` `nearPoint`: no suffix, wants Fof
- `player.cx:689` `companionForPan`: no suffix, wants Fof
- `player.cx:710` `interact`: no suffix, wants Fon
- `player.cx:841` `weaponSelect`: no suffix, wants Fon
