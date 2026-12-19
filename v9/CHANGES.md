# v9 changes

v9 is a copy of v8 that adds Synth's combat and save tasks 00273 to
00276: player shots with a tracer and impact effects, enemy shots that
fly and can be dodged with a hit marker on the HUD, enemy aim in a cone
that widens with distance, and save booths that the player respawns at.
v8 stays as it was.

## Player shots (task 00273)

Every pistol and rifle shot draws a bright tracer from the gun to where
the shot ends, for about 90 ms, so the eye can follow it. Where it ends
there is an impact: sparks on metal (a mole tank, a zeppelin, a feed tank,
the generator), dust on a wall, a red mist on a body. A shot into the open
sky has no impact. The hits work as before; this adds only the effects.

## Invader rounds (task 00274)

Invaders no longer roll a dice to hit. Each shot is a round that flies at
34 m/s with a glowing trail, stops at walls and hurts the player only if it
passes through the body. From 20 m it takes about 0.6 s to arrive, so a
player who steps aside at once can dodge it; from 5 m there is no time. A
round that hits shows a red marker on the screen on the side it came from
and flashes the screen edge, both fading in about a second.

## Invader aim (task 00275)

Each round leaves along the line to the player turned by a random angle
inside a cone: 0.06 rad for a soldier, 0.035 for Lenin, and 0.035 wider
when the player moves or the soldier backs off. The same angle misses by
more at range, so the hit rate falls with distance. Soldiers only open
fire within 26 m, so the test measures 5, 15 and 25 m, not 50.

## Save booths (task 00276)

Three save booths stand at the park, inside the base gate and on the
promenade beside the pier: a glass tube on a round base with an open door
and a light ring that glows while the player stands inside. E inside saves
the game with the save of v8 step 7 and makes that booth the place to
wake. When the player dies, the game loads that save, so the player wakes
at the booth with what he carried then. Before the first save he wakes on
the roof as before.

## Frame rate

Against v8 on a machine with a load under 4, median fps over five or more
interleaved runs: scene 0 35 against 36, scene 60 25 against 26, scene 75
23 against 24 (11 runs). v9 stays within 5% of v8 on all three.
