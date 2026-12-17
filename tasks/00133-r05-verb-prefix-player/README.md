# 00133 R05: verbs named <System>[<Object>]<Verb>Fof|Fon, system player

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R05, verbs named <System>[<Object>]<Verb>Fof|Fon. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R05`
- Count: 25 (line numbers count without the `// task` comments)

## Fix

Rename each verb to <System>[<Object>]<Verb>Fof|Fon with the owning system of docs/rules/NAMING.md, and move it to that system's package. Delete this folder and the `// task 00133` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `player.cx:135` `mouseButtonEvent`: verb lacks system prefix Player
- `player.cx:147` `inputRead`: verb lacks system prefix Player
- `player.cx:173` `keyDown`: verb lacks system prefix Player
- `player.cx:178` `keyPressed`: verb lacks system prefix Player
- `player.cx:183` `keyAxis`: verb lacks system prefix Player
- `player.cx:194` `playerReset`: verb lacks system prefix Player
- `player.cx:222` `forwardX`: verb lacks system prefix Player
- `player.cx:227` `forwardZ`: verb lacks system prefix Player
- `player.cx:232` `playerHurt`: verb lacks system prefix Player
- `player.cx:260` `playerHeal`: verb lacks system prefix Player
- `player.cx:267` `obstacleAhead`: verb lacks system prefix Player
- `player.cx:276` `parkourStart`: verb lacks system prefix Player
- `player.cx:332` `wallBeside`: verb lacks system prefix Player
- `player.cx:347` `playerLook`: verb lacks system prefix Player
- `player.cx:353` `playerUpdate`: verb lacks system prefix Player
- `player.cx:421` `parkourMove`: verb lacks system prefix Player
- `player.cx:453` `walkMove`: verb lacks system prefix Player
- `player.cx:535` `bodyStep`: verb lacks system prefix Player
- `player.cx:567` `slideMove`: verb lacks system prefix Player
- `player.cx:579` `wallRunMove`: verb lacks system prefix Player
- `player.cx:632` `promptShow`: verb lacks system prefix Player
- `player.cx:711` `nearPoint`: verb lacks system prefix Player
- `player.cx:718` `companionForPan`: verb lacks system prefix Player
- `player.cx:739` `interact`: verb lacks system prefix Player
- `player.cx:870` `weaponSelect`: verb lacks system prefix Player
