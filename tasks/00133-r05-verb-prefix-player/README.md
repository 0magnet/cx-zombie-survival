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

- `player.cx:130` `mouseButtonEvent`: verb lacks system prefix Player
- `player.cx:142` `inputRead`: verb lacks system prefix Player
- `player.cx:168` `keyDown`: verb lacks system prefix Player
- `player.cx:173` `keyPressed`: verb lacks system prefix Player
- `player.cx:178` `keyAxis`: verb lacks system prefix Player
- `player.cx:189` `playerReset`: verb lacks system prefix Player
- `player.cx:217` `forwardX`: verb lacks system prefix Player
- `player.cx:222` `forwardZ`: verb lacks system prefix Player
- `player.cx:227` `playerHurt`: verb lacks system prefix Player
- `player.cx:255` `playerHeal`: verb lacks system prefix Player
- `player.cx:262` `obstacleAhead`: verb lacks system prefix Player
- `player.cx:271` `parkourStart`: verb lacks system prefix Player
- `player.cx:327` `wallBeside`: verb lacks system prefix Player
- `player.cx:342` `playerLook`: verb lacks system prefix Player
- `player.cx:348` `playerUpdate`: verb lacks system prefix Player
- `player.cx:392` `parkourMove`: verb lacks system prefix Player
- `player.cx:424` `walkMove`: verb lacks system prefix Player
- `player.cx:506` `bodyStep`: verb lacks system prefix Player
- `player.cx:538` `slideMove`: verb lacks system prefix Player
- `player.cx:550` `wallRunMove`: verb lacks system prefix Player
- `player.cx:603` `promptShow`: verb lacks system prefix Player
- `player.cx:682` `nearPoint`: verb lacks system prefix Player
- `player.cx:689` `companionForPan`: verb lacks system prefix Player
- `player.cx:710` `interact`: verb lacks system prefix Player
- `player.cx:841` `weaponSelect`: verb lacks system prefix Player
