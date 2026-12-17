# v2 changes

v2 is a copy of v1 improved in place. v1 stays as it was.

## Fixed and now tested

v1 shipped several moves without a test that drove them. Each has a scene
and a browser test in `tests/` now.

- Vault: v1 only tried one landing spot 2.1 m ahead, so a deeper wall left
  the player standing on top of it. It now tries 2.1 m to 3.3 m.
- Wall run: the wall probe reaches 0.7 m instead of touching distance, so a
  run along a wall starts reliably.
- Glider: running out of fuel, landing and flying into a wall print events
  and have their own scenes.
- Three zombies started inside buildings at the foot of the tower and could
  never move. They start in the street now, and a check at start reports any
  zombie inside a solid.
- Slide, slide kick, the pistol and the box of rounds have tests.

## New

- The girl boss, two of her, red hair in the city and blue hair in the
  outskirts, drawn in a 1950s poster style. She shouts "You won't oppress
  me!" with a WebAudio voice and charges any zombie she sees. Told to follow
  she stays, told to stay she follows. G and H give the orders.
- Frying pans in three tiers: plain, with blades and spikes, and with a
  chainsaw. Find them, give one to a companion with E. Higher tiers hit
  harder, spill more blood and look it.
- A workbench in the city and one in the hardware store. Cloth and a bottle
  make a bandage (B uses it), a pan and blades make a tier 2 pan, a tier 2
  pan, a motor and a saw chain make a tier 3 pan. T picks the recipe.
- Street protest groups march loops with 1950s style signs. The sign texts
  are placeholders in one marked list at the top of `signs.cx`.
- Two finishers: kick the knee and stomp the head, and tear off the jaw.
- The first stretch of the outskirts east of the city: houses, a diner, a
  motel, a hardware store, a lumber yard, a water tower and eleven more
  zombies.
- A poster shading style in the renderer: two tone light, halftone dots and
  ink edges, used for the girl boss, the marchers and the signs. Sign
  letters are drawn in the shader from a packed font.

## Speed

The new people and props cost frame time, so v2 trims elsewhere:

- The sign font moved from a global const array into the function that
  reads it, so only sign pixels pay for it. The roof draw time came down
  to within a millisecond of v1's after the move. The run before it was
  noisy, so how much of that was the font is not certain.
- An unfound girl boss more than 35 m from the player waits, as an idle
  zombie does.
- Survivors past 30 m draw as four blocks, far zombies only out to 100 m,
  where the fog has hidden most of them.
- Zombies find their survivor targets once a frame, not once per zombie,
  and push apart from a list of chasers.
- Marchers more than 26 m away move every fourth frame.

The `?fps` line splits the update into zombies and people.

Measured in headless Brave on the same machine, v1 and v2 alternating,
three rounds each, load about 1.5:

| scene | v1 fps | v2 fps |
|---|---|---|
| 0, the roof | 40 to 44 | 39 to 41 |
| 7, the survivor | 30 to 34 | 25 to 30 |

Scene 7 looks east, and the new outskirts zombies 70 to 100 m away are
drawn even though a wall hides them. Culling hidden objects is left for v3.
