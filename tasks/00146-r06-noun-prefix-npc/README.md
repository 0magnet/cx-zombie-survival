# 00146 R06: nouns named <System>[<Object>]<Noun>, system npc

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R06, nouns named <System>[<Object>]<Noun>. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R06`
- Count: 52 (line numbers count without the `// task` comments)

## Fix

Rename each noun to <System>[<Object>]<Noun> with its owning system, and move it to that system's package. Delete this folder and the `// task 00146` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `protest.cx:10` `MarcherPerGroup`: const lacks system prefix Npc
- `protest.cx:11` `MarcherMax`: const lacks system prefix Npc
- `protest.cx:13` `ProtestGroup`: type lacks system prefix Npc
- `protest.cx:23` `Marcher`: type lacks system prefix Npc
- `protest.cx:38` `protestGroups`: var lacks system prefix Npc
- `protest.cx:39` `marchers`: var lacks system prefix Npc
- `protest.cx:40` `protestScattered`: var lacks system prefix Npc
- `protest.cx:9` `ProtestGroupMax`: const lacks system prefix Npc
- `survivor.cx:13` `SurvivorPanicky`: const lacks system prefix Npc
- `survivor.cx:14` `SurvivorGirlBoss`: const lacks system prefix Npc
- `survivor.cx:15` `HairRed`: const lacks system prefix Npc
- `survivor.cx:16` `HairBlue`: const lacks system prefix Npc
- `survivor.cx:19` `PanTierPlain`: const lacks system prefix Npc
- `survivor.cx:20` `PanTierBladed`: const lacks system prefix Npc
- `survivor.cx:21` `PanTierChainsaw`: const lacks system prefix Npc
- `survivor.cx:23` `OrderFollow`: const lacks system prefix Npc
- `survivor.cx:24` `OrderStay`: const lacks system prefix Npc
- `survivor.cx:26` `BurstRun`: const lacks system prefix Npc
- `survivor.cx:27` `BurstStop`: const lacks system prefix Npc
- `survivor.cx:28` `BurstScream`: const lacks system prefix Npc
- `survivor.cx:29` `BurstAttack`: const lacks system prefix Npc
- `survivor.cx:31` `SurvivorMax`: const lacks system prefix Npc
- `survivor.cx:35` `SurvivorStartX`: const lacks system prefix Npc
- `survivor.cx:36` `SurvivorStartY`: const lacks system prefix Npc
- `survivor.cx:37` `SurvivorStartZ`: const lacks system prefix Npc
- `survivor.cx:40` `GirlBossRedX`: const lacks system prefix Npc
- `survivor.cx:41` `GirlBossRedZ`: const lacks system prefix Npc
- `survivor.cx:42` `GirlBossBlueX`: const lacks system prefix Npc
- `survivor.cx:43` `GirlBossBlueZ`: const lacks system prefix Npc
- `survivor.cx:45` `Survivor`: type lacks system prefix Npc
- `survivor.cx:81` `survivors`: var lacks system prefix Npc
- `survivor.cx:82` `survivorCount`: var lacks system prefix Npc
- `zombie.cx:11` `ZombieMax`: const lacks system prefix Npc
- `zombie.cx:13` `ZombieWeakHealth`: const lacks system prefix Npc
- `zombie.cx:15` `Zombie`: type lacks system prefix Npc
- `zombie.cx:3` `ZombieIdle`: const lacks system prefix Npc
- `zombie.cx:49` `zombies`: var lacks system prefix Npc
- `zombie.cx:4` `ZombieChase`: const lacks system prefix Npc
- `zombie.cx:52` `preyX`: var lacks system prefix Npc
- `zombie.cx:53` `preyY`: var lacks system prefix Npc
- `zombie.cx:54` `preyZ`: var lacks system prefix Npc
- `zombie.cx:55` `preyIndex`: var lacks system prefix Npc
- `zombie.cx:56` `preyCount`: var lacks system prefix Npc
- `zombie.cx:57` `zombieCount`: var lacks system prefix Npc
- `zombie.cx:58` `groanWait`: var lacks system prefix Npc
- `zombie.cx:5` `ZombieStagger`: const lacks system prefix Npc
- `zombie.cx:638` `ModelZombie`: const lacks system prefix Npc
- `zombie.cx:639` `ModelZombieFar`: const lacks system prefix Npc
- `zombie.cx:6` `ZombieDown`: const lacks system prefix Npc
- `zombie.cx:7` `ZombieDying`: const lacks system prefix Npc
- `zombie.cx:8` `ZombieDead`: const lacks system prefix Npc
- `zombie.cx:9` `ZombieHeld`: const lacks system prefix Npc
