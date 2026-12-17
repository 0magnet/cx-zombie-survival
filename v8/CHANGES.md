# v8 changes

v8 is a copy of v7 that is being refactored to the rules in
`docs/rules/RULES.md` (Synth, 12-16). v7 stays as it was.
Phase 1 adds only the rules, the naming scheme, the plan, the
violation tasks with a `// task` comment over each violation, and five
bug tasks; the code stayed v7 code until step 1.

- 2026-12-17 v8 step 1b: Synth's bugs and changes 00219 to 00229, 00231 and 00232 done, each with a play test: girl bosses drawn underground, no camera jump on a click, a finisher no longer stops the player, brighter night streets, more ammo and a rifle from dead invaders (12 rounds, a rifle 34 percent of the time, 10 rifle rounds), Lenin a live boss under the rig whose defeat ends the invasion but not the game, torch marchers fight and die like troopers, food from 25 percent of dead invaders, companions come along at every above and below ground move, real stairs in the metro kiosk, the rig lift leaves you at the boat, zeppelins drop no bombs but their load adds to the crash blast, mole tanks with a fuel tank that burns and blows; rule R18 and tasks 00230 and 00233 to 00246 filed
- 2026-12-17 v8 step 1: the sources load from files.txt as one folder
- 2026-12-17 v8 step 2 (R14): every function with one or two call sites is written into its callers, 468 functions down to 299; early returns became if and else or a flag; the R14 task folders are done. Also the Lenin placeholder sign is gone and the mole tank has treads, fuel tanks and a drill nose.
- 2026-12-17 v8 step 2b: Synth's second batch of bugs and small changes done, each with a play test: no flashlight gate on the metro stairs (00247), searchlights over the army base and road signs to it on the avenue and by the metro kiosk (00248), companions fight invaders as well as zombies (00252), the glider launches along the clearest heading and is dragged out of a tight gap instead of crashing again (00254), soldiers say Synth's communist lines word for word when a player is close and nothing is in sight (00259), and a clear view of the torch march with four camera scenes (00261); tasks now live in yymmdd-NNNNN-name folders with plain text task.txt (6888, R21)
- 2026-12-17 v8 step 2d: every declaration in its own numbered file, 26 files to 710 (math 14, render 73, world 84, player 41, item 20, radio 6, vehicle 20, npc 74, combat 22, invasion 139, site 169, survival 48), made by scripts/split.sh; the two call cycles broken with outboxes (playerHurt and gliderLeave, moleDamage and invasionBlast); R02, R03, R04 and R18 at 0 and their 48 task folders done (Synth 6886)
