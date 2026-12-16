# 0036 The invasion's foot soldiers

- Status: done
- Version: v5
- Kind: feature

## Problem or area

6670 and 6672: the invasion comes with land troops, in a loud cartoon
cold war style (Command and Conquer named as tone only, nothing copied).

## Plan

Squads of three come at the player from 26 to 38 m away, walk up until
they see the player within 26 m, then stand and fire. Original look:
long brown greatcoat, tall fur hat with a red star, red sash, square
jaw and moustache. Melee and the pistol bring them down, a downed one
leaves four pistol rounds, and the Army soldiers shoot them. Their
shouted lines are placeholders (task 0040).

## Result

Done in v5 (0339d72), `v5/invasion.cx`. Tests `v5/tests/troopers` (63: axe a soldier down, pick up his ammo, get shot at) and `base-invasion` (69: the Army soldiers shoot invaders).
