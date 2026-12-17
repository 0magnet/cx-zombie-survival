# 00097 R02: one function, type, enum or constant group per file, system player

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R02, one function, type, enum or constant group per file. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R02`
- Count: 50 (line numbers count without the `// task` comments)

## Fix

Split each declaration into its own file, named as in docs/rules/NAMING.md. Delete this folder and the `// task 00097` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `player.cx:128` `var player`: declaration 12 of 51 in the file
- `player.cx:130` `func mouseButtonEvent`: declaration 13 of 51 in the file
- `player.cx:142` `func inputRead`: declaration 14 of 51 in the file
- `player.cx:168` `func keyDown`: declaration 15 of 51 in the file
- `player.cx:173` `func keyPressed`: declaration 16 of 51 in the file
- `player.cx:178` `func keyAxis`: declaration 17 of 51 in the file
- `player.cx:17` `enum Weapon`: declaration 3 of 51 in the file
- `player.cx:189` `func playerReset`: declaration 18 of 51 in the file
- `player.cx:217` `func forwardX`: declaration 19 of 51 in the file
- `player.cx:222` `func forwardZ`: declaration 20 of 51 in the file
- `player.cx:227` `func playerHurt`: declaration 21 of 51 in the file
- `player.cx:255` `func playerHeal`: declaration 22 of 51 in the file
- `player.cx:25` `enum Key`: declaration 4 of 51 in the file
- `player.cx:262` `func obstacleAhead`: declaration 23 of 51 in the file
- `player.cx:271` `func parkourStart`: declaration 24 of 51 in the file
- `player.cx:327` `func wallBeside`: declaration 25 of 51 in the file
- `player.cx:342` `func playerLook`: declaration 26 of 51 in the file
- `player.cx:348` `func playerUpdate`: declaration 27 of 51 in the file
- `player.cx:392` `func parkourMove`: declaration 28 of 51 in the file
- `player.cx:424` `func walkMove`: declaration 29 of 51 in the file
- `player.cx:48` `enum `: declaration 5 of 51 in the file
- `player.cx:49` `enum Body`: declaration 6 of 51 in the file
- `player.cx:506` `func bodyStep`: declaration 30 of 51 in the file
- `player.cx:51` `enum Step`: declaration 7 of 51 in the file
- `player.cx:538` `func slideMove`: declaration 31 of 51 in the file
- `player.cx:53` `type Input`: declaration 8 of 51 in the file
- `player.cx:550` `func wallRunMove`: declaration 32 of 51 in the file
- `player.cx:578` `enum Prompt`: declaration 33 of 51 in the file
- `player.cx:585` `enum PromptNo`: declaration 34 of 51 in the file
- `player.cx:587` `enum PromptBench`: declaration 35 of 51 in the file
- `player.cx:588` `enum PromptLadder`: declaration 36 of 51 in the file
- `player.cx:590` `enum PromptBus`: declaration 37 of 51 in the file
- `player.cx:593` `enum PromptKiosk`: declaration 38 of 51 in the file
- `player.cx:594` `enum PromptStation`: declaration 39 of 51 in the file
- `player.cx:596` `enum PromptFarm`: declaration 40 of 51 in the file
- `player.cx:597` `enum PromptShaft`: declaration 41 of 51 in the file
- `player.cx:603` `func promptShow`: declaration 42 of 51 in the file
- `player.cx:66` `var input`: declaration 9 of 51 in the file
- `player.cx:673` `var axeTaken`: declaration 43 of 51 in the file
- `player.cx:674` `var ammoTaken`: declaration 44 of 51 in the file
- `player.cx:675` `enum Axe`: declaration 45 of 51 in the file
- `player.cx:677` `enum Ammo`: declaration 46 of 51 in the file
- `player.cx:679` `enum Stairs`: declaration 47 of 51 in the file
- `player.cx:67` `var keyCodes`: declaration 10 of 51 in the file
- `player.cx:682` `func nearPoint`: declaration 48 of 51 in the file
- `player.cx:689` `func companionForPan`: declaration 49 of 51 in the file
- `player.cx:69` `type Player`: declaration 11 of 51 in the file
- `player.cx:710` `func interact`: declaration 50 of 51 in the file
- `player.cx:841` `func weaponSelect`: declaration 51 of 51 in the file
- `player.cx:8` `enum StateWall`: declaration 2 of 51 in the file
