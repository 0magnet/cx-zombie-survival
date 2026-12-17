# 00085 R01: Fof and Fon suffix on every function and its file, system player

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R01, Fof and Fon suffix on every function and its file. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R01`
- Count: 16 (line numbers count without the `// task` comments)

## Fix

Rename each function with the suffix the scan asks for (Fon writes state, draws, prints or calls a Fon; Fof does none of these). Delete this folder and the `// task 00085` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `player.cx:135` `mouseButtonEvent`: no suffix, wants Fon
- `player.cx:147` `inputRead`: no suffix, wants Fon
- `player.cx:173` `keyDown`: no suffix, wants Fof
- `player.cx:1762` `weaponSelect`: no suffix, wants Fon
- `player.cx:178` `keyPressed`: no suffix, wants Fof
- `player.cx:183` `keyAxis`: no suffix, wants Fof
- `player.cx:194` `playerReset`: no suffix, wants Fon
- `player.cx:222` `forwardX`: no suffix, wants Fof
- `player.cx:227` `forwardZ`: no suffix, wants Fof
- `player.cx:232` `playerHurt`: no suffix, wants Fon
- `player.cx:260` `playerHeal`: no suffix, wants Fon
- `player.cx:265` `playerUpdate`: no suffix, wants Fon
- `player.cx:834` `bodyStep`: no suffix, wants Fon
- `player.cx:894` `promptShow`: no suffix, wants Fon
- `player.cx:987` `nearPoint`: no suffix, wants Fof
- `player.cx:993` `interact`: no suffix, wants Fon
