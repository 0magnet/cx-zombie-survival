# v6 changes

v6 is a copy of v5 changed in place. v1 to v5 stay as they were.

v6 makes the invasion run faster, fixes the v5 review bugs and adds the
last stages of the stage plan: the coast, the oil rig, the secret base,
the Lenin figure and an ending. Each change below has a task file in
`tasks/` at the repo root.

Everything is original: the names, the models, the sounds and the music.
Texts Synth has not written yet are placeholders. Each is marked in the
game with `[PLACEHOLDER nnnn]` or `NEEDS SYNTH` and has a "needs Synth"
task.

## One draw per model (task 00043)

- Troopers (eight walk frames, aim, down, far), mole tanks (six drill
  frames, wreck, far), zeppelins (four propeller frames, falling, wreck),
  zombie bodies (eight looks, near and far) and Army soldiers are baked
  once at start into the shared vertex buffer, after the cube and the
  wedge. Each is then one draw with one transform. The parts that move
  on their own (zombie arms, legs and jaws, muzzle flashes) stay parts.
- The vertex shader takes a third attribute, the corner of the unit cube
  each vertex came from, so the materials that need it still work on a
  baked model.
- Why: each part cost four uniform calls from CX. Draws in the city
  invasion scene fell from about 335 to about 165.

## Invasion thinking and the grid

- Troopers think every frame within 14 m, every second frame within
  40 m and every fourth beyond. Mole tanks think every other frame when
  far and not digging.
- The collision grid has 5 m cells instead of 10 m, so each check looks
  at fewer boxes.

## Particles (task 00049)

- Live particles are packed at the front of the array. Update and draw
  loop over the live ones only, and a dead one is replaced by the last
  live one.

## Fixes

- 00044: a near blast no longer floods the view red. The blast light is
  orange, short (0.28 s) and weaker the nearer the player is, and the
  hurt tint is strongest at the screen edges and light in the middle.
- 00045: the zeppelin reads from below. A dark keel, six lamps and lit
  side windows, a red star under the keel and an emblem on each side
  with a dark backing.
- 00047: when the invasion starts the protesters drop their signs and
  run home, then leave the street. Whether some should join the fight
  is task 00050.
- 00048: M steps the music through full, half and off. In a lull, with
  no invader within 35 m (45 m for a zeppelin) or below the street, the
  guitars drop out.

## The coast (stage 7)

- North of the city a promenade road runs along the bay with lamps,
  benches and a sea wall. The sea starts at z 118. The north alleys of
  the city and the open outskirts lead to it.
- Gull Point Marina: a hut, a neon sign and a pier on posts.
- A smugglers' cove at the east end, empty for now (task 00052).
- Walking into the sea is blocked. A player who lands in the bay, from
  the glider, is put back on the promenade.

## The speed boat (task 00053)

- A 1950s wooden runabout at the end of the pier. E takes it, W and S
  throttle, A and D steer, E at a dock ties up. The docks are the pier
  and the rig. A buoy channel with red lamps leads out to the rig.

## The oil rig (task 00051)

- Merrow Bank 7, a made up name: four legs, a railed deck 12 m up, a
  floating dock with a cargo lift, crew quarters, a drill shack, fuel
  tanks, a crane, a flare boom with a flickering flame and a lattice
  derrick with a red beacon over the drill shaft.
- Three turned rig hands on the deck.
- The drill log in the shack is a placeholder clue (task 00016).

## The secret base and the Lenin figure (tasks 00054, 00012)

- The lift down the drill shaft reaches a base 40 m under the bay: a
  lift room, a bored tunnel with rails and red lamps, and a command room
  with a podium, two red banners with gold stars, a lit map table and
  wall screens.
- Four invader guards in the command room.
- The Lenin figure stands on the podium. His look is a placeholder: a
  big cartoon figure in a long grey coat with a red armband and a cap,
  one arm thrown forward. Signs over the podium say PLACEHOLDER: LENIN
  FIGURE and LOOK & LINES NEED SYNTH. His three lines are marked
  placeholders that repeat.

## The route and the ending (tasks 00046, 00012)

- A placeholder trigger sends the player to the coast: once six invaders
  are down, or after 90 s of the invasion on the street, a radio call
  says to head for the marina. A goal line at the top of the screen then
  leads on: the marina, the boat to the rig, the way down, the Lenin
  figure.
- E in front of the podium ends the game with a placeholder ending card
  that shows zombies and invaders downed, companions found and the time.
  How the game really ends is Synth's call.

## Scenes and tests

Scenes 76 to 87, each with a test folder in `tests/`:

| Scene | What | Test |
| --- | --- | --- |
| 76 | a shell lands 3 m from the player (00044) | blast-near |
| 77 | a zeppelin passes overhead, seen from below (00045) | zeppelin-below |
| 78 | the outskirts march when the invasion starts (00047) | protest-scatter |
| 79 | the promenade and the bay | coast-view |
| 80 | the marina pier and the boat | marina-boat |
| 81 | the boat aimed at the rig: ride, dock, lift up | boat-ride |
| 82 | the rig deck | rig-view |
| 83 | the drill log and the shaft lift | drill-log |
| 84 | the secret base tunnel | base-view, music-level |
| 85 | the command room and the Lenin figure | lenin-view |
| 86 | in front of the podium, the ending | ending |
| 87 | play-through from the invasion to the ending | play-through |
