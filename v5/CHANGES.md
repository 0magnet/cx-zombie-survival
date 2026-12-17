# v5 changes

v5 is a copy of v4 changed in place. v1 to v4 stay as they were.

v5 holds the zombie farm in the sewers, the trigger, the rock battle
track and the open invasion (6670, 6672). The coast, the oil rig, the
secret base, the Lenin figure and the ending are v6. Each change below
has a task file in `tasks/` at the repo root.

Everything is original: the names, the models, the sounds and the music.
Texts Synth has not written yet are placeholders and each has a "needs
Synth" task.

## The zombie farm (task 00034)

- A hall south of the v4 sewer, behind a blast door by the plank bridge.
  The door is sealed while the zombie generator runs and opens when the
  player breaks it.
- Inside: two rows of glowing glass vats that grow zombies, three red
  feed tanks at the far end and a service shaft with a ladder up to a
  hatch on the lawns. While the farm runs a vat lets out a zombie every
  8 s, up to four at a time.
- Melee and the pistol break the feed tanks. The HUD counts the tanks
  left.

## The trigger and the rock track (task 00035)

- Breaking the third tank destroys the farm: the vats go dark, the lights
  turn to a red alarm flicker, the hall shakes and the invasion starts.
- A rock battle track made in code with WebAudio in `game.js`: a
  distorted power chord riff in E minor at 152 beats a minute, bass,
  drums and a lead, 16 bars that loop. It starts when the farm falls and
  keeps playing.
- New sounds made the same way: blasts, falling bomb whistles, tank
  cannon and the invaders' shouts.

## The invasion (tasks 00036, 00037, 00038)

- Once the farm is down the surface is at war around wherever the player
  is (task 00042 asks Synth whether it should cover the whole map). Below
  the street the player feels tremors.
- Foot soldiers in squads of three: long brown greatcoats, tall fur hats
  with a red star, red sashes. They close in, stop and fire. A downed one
  drops four pistol rounds. Their shouts are placeholders (task 00040).
- Mole tanks dig up through the ground: the earth heaves and shakes for
  two seconds, a squat tank with a huge turning drill noses out, two
  soldiers climb out, and it drives at the player and lobs shells.
- Zeppelins in red with the hammer and sickle on their sides (6672) fly
  over and drop bombs. Five pistol hits set one on fire and it crashes
  and blows up.
- Blasts hurt the player, the bus, zombies and invaders alike. The Army
  soldiers at the base shoot invaders too.
- Each kind has a near and a far look so the invasion stays playable
  (task 00039).

## Fixes from the v4 review

- 00005: idle zombies near the player think every other frame and the
  crowd push runs on every other frame.
- 00023: HUD positions round instead of truncating.
- 00024: a sleeping zombie wakes for survivors and soldiers near it, not
  only for the player.
- 00025: the glider prompt says that the first E pours the fuel and the
  second flies.
- 00026: the girl boss charges only a zombie the player can see, or one
  within arm's length; the 26 m home leash is gone.
- 00028: following companions take seats in the bus and come along down
  and up the station stairs and the farm shaft.
- 00029: the guard tower searchlight hangs below the platform so it no
  longer fills the view from the tower.
- 00030: the finisher scenes print the held zombie and the finisher-death
  test checks the release against it.
- 00031: `@hud` lines no longer fill the test log, `@perf` lines have
  their own list, and the log holds 4000 lines.
- 00032: soldiers share one list of zombies near the base, refreshed every
  0.3 s; soldiers far from the player look less often and draw simpler.
- 00033 (part): the bus has 100 health, the window plates halve damage,
  and a wrecked bus throws the driver out. Fuel and upgrades wait on
  task 00021.

## Scenes

| Scene | What it sets up |
| --- | --- |
| 57 | at the sealed farm door, the generator still running |
| 58 | inside the farm with an axe, to break the tanks and climb out |
| 59 | a view of the running farm |
| 60 | the invasion on the outskirts avenue |
| 61 | a mole tank digging up near the player |
| 62 | a zeppelin low in the pistol sights, a second one coming |
| 63 | a squad down the road and one soldier in front of the player |
| 64 | at the foot of the shaft after the farm has blown |
| 65 | on the guard tower platform looking out |
| 66, 67 | a companion and the bus, a companion and the station stairs |
| 68 | the invasion in the city |
| 69 | invaders inside the Army base gate |
| 70 | a sleeping zombie beside a companion told to stay |
| 71 | the girl boss with one zombie in view and a nearer one behind |
| 72 | the bus under bombs |
| 73 | the walk from the broken generator into the farm |
| 74 | the player with an axe next to a surfaced mole tank |
| 75 | the invasion on the avenue in full view, for screenshots |
