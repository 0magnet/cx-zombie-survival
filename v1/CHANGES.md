# v1

The first playable version. Everything is written in CX and drawn with WebGL
in the browser. game.js only starts cx, locks the pointer and makes the
sounds, because CX has no audio in the browser.

## What is in it

- You start on a skyscraper roof with a knife and a pistol. An axe lies on
  the roof.
- WASD to move, Shift to run, mouse look with pointer lock and the left
  button to attack. Space jumps. At a low wall it vaults, and in the air
  beside a wall it starts a wall run. C slides while running.
- A motorized hang glider waits on the roof. E takes hold of it, W opens
  the throttle and the mouse steers. The fuel gauge sits on the control bar
  and the fuel runs out, so you choose where to come down. E lets go.
- A city block of 1950s streets with zombies in period clothes. They wander
  until they notice you, then walk at you.
- Fighting: punch, jump kick, slide kick, knife, axe, and a pistol with
  limited rounds. 1 2 3 4 pick fists, knife, axe and pistol. A box of
  rounds waits at the gas station.
- E on a weak zombie plays a first-person finisher that gives back 35
  health. There are three: tear off the head, rip out the heart, and tear
  off an arm and hit it with it.
- R takes the radio out or puts it away, and T changes the channel.
  Channel 3 has a survivor calling for help. The radio shows no direction.
  Her voice gets louder and clearer when you face her, and distance adds
  static.
- The survivor is the panicky type. She runs, stops, screams and swings her
  frying pan in bursts, and follows you once you find her.

## Why

This is the start of Synth's design. v1 builds the parts he listed for the
first version and keeps the code ready for the rest.

## Ready for later versions

- Survivor types: berserker and girl boss (survivor.cx).
- Frying pan tiers: plain, bladed and spiked, chainsaw (survivor.cx).
- More finishers (combat.cx).
- Map regions: city, outskirts, countryside (world.cx).
- Street protest groups (world.cx).
- Crafting materials (player.cx).

## Known limits

- The frame rate depends on the machine, because CX runs as an interpreter
  in WebAssembly. Add `?fps` to the address to see it in the log.
- The world is built from boxes.
