# 00252 Companions fight invaders as well as zombies

- Status: open
- Version: v8
- Kind: bug (Synth, 2026-12-16)
- When: step 2b, the bug step right after step 2

## Problem

Synth: companions (the waifus/girlbosses) don't attack communists; make them fight invaders as well as zombies. He asked whether this was political correctness. It was not. A companion's target (Survivor.target) is an index into the zombies pool, and all three target searches (the nearest zombie, the charge and girlBossSpot in survivor.cx) loop only over zombies through zombieHittable. Companions were written in v4 (b52fdaf) and given the view check in v5 (0339d72, task 0026), when zombies were the only enemy. The invasion's troopers, moles and zeppelins came later in their own pools and the companion search was never extended to them. Nothing in the code, the tasks or the commits chooses to spare them.

## Plan

Give the target a kind (zombie or trooper) next to its index, search the trooper pool as well in the three searches, and hit troopers through trooperDamage. Lenin stays exempt from knockback as now. Play test: a companion charges and downs a trooper.
