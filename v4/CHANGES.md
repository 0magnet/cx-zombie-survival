# v4 changes

v4 is a copy of v3 changed in place. v1, v2 and v3 stay as they were.

Synth split the rest of the story over v4, v5 and v6 and asked for an
improvement loop between versions (6712). v4 holds the clue trail, the
Army base with its soldiers and food, the battle bus with its first
upgrade, and the first metro station and sewer with the flashlight and
one zombie generator. The farm, the trigger, the rock track and the
invasion are v5. The coast, the oil rig, the secret base, the Lenin
figure and the ending are v6. Each change below has a task file in
`tasks/` at the repo root.

Everything is original. Texts Synth has not written yet are placeholders
and each has a "needs Synth" task.

## The clue trail (task 00013)

- Five clues, read with E: a burst manhole in the city that zombies climb
  out of every 30 s, a sunken lawn in the outskirts that shakes the
  ground when the player comes near, the seismograph in the base's
  command tent, a bore hole in the metro station that goes down further,
  and the maker's plate on the zombie generator.
- The HUD counts the clues found. The clue texts are placeholders (task
  00016).
- Breaking the generator stops the manhole zombies.

## The Army base (task 00014)

- A fenced base south of the outskirts road: barbed wire with a gate and
  a boom, a broken corner where zombies got in, sandbags, a guard tower
  with a ladder and a searchlight, a command tent with the seismograph, a
  mess tent, a supply hut, and a motor pool with a truck, a jeep, a tool
  rack and a workbench.
- Five soldiers in olive drab at their posts. They shoot zombies that
  chase within 24 m, or any zombie within 9 m, when they have a clear
  line, and say Synth's four lines from 6668. They ignore the player
  (task 00020 asks Synth what they should do).
- Food: canned food in the mess tent and in the city. V eats a can, which
  heals 30 over five seconds. The labels are placeholders (task 00017).
- The flashlight lies in the supply hut. L turns it on and off.

## The battle bus (task 00015)

- A 1950s school bus in the motor pool. E at its door gets in. W drives,
  S brakes and reverses, A D steer, the mouse looks around the cab, E
  gets out.
- It runs zombies down above walking pace and pushes them aside below
  it. It stops at walls and fences.
- Standing still or crawling, zombies at its sides reach in through the
  windows and hurt the driver.
- The first upgrade: two steel sheets and a box of bolts (both in the
  base) make window plates at a workbench. E at the bus door bolts them
  on: steel over the side windows with a slit to see through and a grille
  over the windshield. Zombies then only bang on steel.

## Below the street (task 00018)

- A metro kiosk in the city leads down. Without a flashlight the player
  will not go; with it, the stairs lead to a station.
- The station: a tiled platform with the station's name on enamel
  boards (a placeholder, task 00019), a stopped train, columns, benches, a
  few dim bulbs and the bore hole.
- A corridor leads to a sewer: a channel of water with walkways on both
  sides, a bridge, pipes, and a chamber at the end with the zombie
  generator.
- It is dark. The moon and the sky are gone, the ambient light drops to
  almost nothing, and the flashlight throws a cone of light 18 m ahead.
- The generator makes a zombie every 9 s while it runs, up to three at a
  time. Melee and the pistol break it (300 health). Broken, its light
  goes out.

## Fixes

- The stomp finisher's knee kick now shows: the camera looks down at the
  knee and the foot comes up into the view (task 00001).
- The slide's contact kick no longer hits through walls (task 00002).
- The finisher holds the zombie, and the stomp steps the player, short of
  a wall instead of into it (task 00004).
- `finisher-death` and `finisher-late-death` wait on the game's state
  instead of fixed times, so they pass on a busy machine (task 00003).
- A full solid list no longer flips the wrong solid when a decoration or
  a gable is added (`solidLastSet`, review findings section 2). The list
  grew from 420 to 960 solids for the base and the underground.

## Scenes

| N | scene |
|---|---|
| 37 | the base gate, a zombie inside comes at the soldiers |
| 38 | a can of food in the mess tent, at half health |
| 39 | the flashlight in the supply hut |
| 40 | the seismograph |
| 41 | the burst manhole, a zombie climbs out |
| 42 | walking up to the sunken lawn, the ground shakes |
| 43 | at the bus door, a zombie on the road ahead |
| 44 | at the bus door with window plates, a zombie at the side |
| 45 | at the bus door, no plates, a zombie at the side |
| 46 | the base workbench with two steel sheets and bolts |
| 47 | the metro kiosk with a flashlight |
| 48 | the metro kiosk without one |
| 49 | at the generator with the axe |
| 50 | the whole clue trail, step by step, to the broken generator |
| 51 | sliding at the alley wall, a zombie behind it |
| 52 | a stomp finisher against the alley wall |
| 53, 54, 56 | the base, the station and the plated bus, for screenshots |
| 55 | the generator makes a zombie |

Each has a test in `v4/tests/`, as does `stomp-kick-view` on scene 19.

## Frame rate

Measured in headless Brave on the GPU, v3 and v4 run one after the other
on the same scenes, 12 s each, average of the `@perf` samples:

| scene | v3 fps | v4 fps |
|---|---|---|
| 0, the roof | 34.7 | 39.7 |
| 7, the street | 22.4 | 21.0 |
| 29, the night street | 26.2 | 24.7 |
| 30, the rooftops | 37.5 | 36.5 |
| 53, the base | | 30.6 |
| 54, the metro station | | 58.2 |
| 49, the generator | | 59.8 |
| 56, the plated bus | | 45.8 |

One run each, so a few fps either way is noise. The zombie update is still
the largest cost in the city (task 00005).
