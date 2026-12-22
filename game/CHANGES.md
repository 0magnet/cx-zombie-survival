# v8 changes

v8 is v7 rebuilt to the rules in `docs/rules/RULES.md` (Synth, 12-16).
v7 stays as it was. The scan of every rule is at zero:

- One declaration per numbered file, named System[Object]Name, and one
  CX package per system. Calls go only down the system order, and calls
  up go through an outbox that main runs.
- All state is in one instance, `survivalState`, split into shared and
  area parts. Every field has one owner system, which alone writes it.
- Main calls every init, update and teardown. The game saves to local
  storage and loads back, and each system unloads its own area fields.
- Synth's bug and change rounds from v7 play are in as well, each with a
  play test. There are 107 browser tests, and all pass.
- v8 runs about 10% below v7 on scene 0 (see the last lines below).

The steps, newest last:

- 2026-12-17 v8 step 1b: Synth's bugs and changes 00219 to 00229, 00231 and 00232 done, each with a play test: girl bosses drawn underground, no camera jump on a click, a finisher no longer stops the player, brighter night streets, more ammo and a rifle from dead invaders (12 rounds, a rifle 34 percent of the time, 10 rifle rounds), Lenin a live boss under the rig whose defeat ends the invasion but not the game, torch marchers fight and die like troopers, food from 25 percent of dead invaders, companions come along at every above and below ground move, real stairs in the metro kiosk, the rig lift leaves you at the boat, zeppelins drop no bombs but their load adds to the crash blast, mole tanks with a fuel tank that burns and blows; rule R18 and tasks 00230 and 00233 to 00246 filed
- 2026-12-17 v8 step 1: the sources load from files.txt as one folder
- 2026-12-17 v8 step 2 (R14): every function with one or two call sites is written into its callers, 468 functions down to 299; early returns became if and else or a flag; the R14 task folders are done. Also the Lenin placeholder sign is gone and the mole tank has treads, fuel tanks and a drill nose.
- 2026-12-17 v8 step 2b: Synth's second batch of bugs and small changes done, each with a play test: no flashlight gate on the metro stairs (00247), searchlights over the army base and road signs to it on the avenue and by the metro kiosk (00248), companions fight invaders as well as zombies (00252), the glider launches along the clearest heading and is dragged out of a tight gap instead of crashing again (00254), soldiers say Synth's communist lines word for word when a player is close and nothing is in sight (00259), and a clear view of the torch march with four camera scenes (00261); tasks now live in yymmdd-NNNNN-name folders with plain text task.txt (6888, R21)
- 2026-12-17 v8 step 2d: every declaration in its own numbered file, 26 files to 710 (math 14, render 73, world 84, player 41, item 20, radio 6, vehicle 20, npc 74, combat 22, invasion 139, site 169, survival 48), made by scripts/split.sh; the two call cycles broken with outboxes (playerHurt and gliderLeave, moleDamage and invasionBlast); R02, R03, R04 and R18 at 0 and their 48 task folders done (Synth 6886)
- 2026-12-17 v8 step 3: main calls every bake, build, reset and system update itself, R08 R09 R10 at 0 and their 14 task folders done; per object updates (zombie, mole, girl boss, panicky, pan, finisher stomp, boat, marchers) inlined into their system update; the area load and unload split and the scene table are still open
- 2026-12-17 v8 step 4: every global is a field of survivalState.shared or survivalState.area (SurvivalStateGlobal, SurvivalStateArea), 145 globals to the one instance; initial values in survivalStateInit; draw functions point into the pools; R11 and R12 at 0, R13 down to the area load and unload and the save and load; found that CX copies the whole state on x := expr when expr reads it, so state reads use var x T (scene 0 had fallen to 14 fps)
- 2026-12-17 v8 scene table: sceneStartsInit holds where 75 test scenes put the player and with which weapon and health, and sceneLoad applies that row before the code of the scene, which keeps glider mounts, zombie adds and story flags; sceneSetup is gone (Synth default after step 4)
- 2026-12-17 v8 step 5: survivalSay(table, line) is the one function that formats a text, survivors say lines by number, soldier warnings are global text, R16 9 to 0 and its task folders done
- 2026-12-17 v8 runs on runtime/cx/sha1-0c0c9010c4, cx.wasm built with the skycoin-cx #874 fix of the := whole struct copy; v1 to v7 stay on sha1-d6d4e8abd0
- 2026-12-17 v8 step 6a: every function, type and constant renamed to System[Object]Name, functions with Fof or Fon (898 names, 554 files), made by a name map from each file system and object; R01, R05, R06 and R15 at 0
- 2026-12-17 v8 step 6b: helpers that lower systems call moved down to them (28 functions), calls up the system order go through an outbox of requests (SurvivalStateRequestPushFon, 17 kinds) that main runs after each update with SurvivalRequestsRunFon; the say formatter and the companions move live in the runner; R18 cycles 0
- 2026-12-17 v8 locality (Synth 6919): constants in one GlobalSettings<System> file per system (241 files to 12, none with one constant), 66 one reader constants are locals of their reader, 2 unused deleted, 32 scene ids moved to the survival scene list, MathFractOfFof moved to invasion; review in docs/rules/LOCALITY.md
- 2026-12-17 v8 step 6c: one package per system, every type and constant in package state, verbs in package <system>, survival in main; 166 := declarations that name another package now typed, because CX gets them wrong across packages; the mouse callback lives in main
- 2026-12-17 v8 step 6d (R07): every state field has one owner system, which alone writes it; other systems call the owner's verbs, or push an outbox request when they sit below the owner (38 request kinds); duplicated damage code went into one owner verb each, and the test scenes set fields through owner setters
- 2026-12-17 v8 step 7 (R13): the game saves the area and the player, inventory, radio and recipe choice to local storage and loads them back; every system has an area unload and a load verb for its own fields, run by main; scene 108 and the save-load test check a save, unload and load
- 2026-12-18 v8 performance: the invasion slot updates run only during the invasion as in v7, main runs the request outbox only when it holds requests, interact and the zombie update use cheaper checks, and the capture branches of the part and object draws are functions of their own again (R14 exception, Synth 6987)
- 2026-12-18 v8 step 8: v8 is live and linked from the top page. On scene 0 it runs about 10% below v7 (median 33 against 36.5 fps on a shared machine); the refactor added calls and frame size in many places, and a call costs about 10 us in the browser cx
