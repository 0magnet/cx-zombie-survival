# v3 changes

v3 is a copy of v2 changed in place. v1 and v2 stay as they were.

Synth set the direction for v3: move the look toward the late 1990s low
poly games of that time, night streets and grime, and give the city
height to climb, with ledges, ladders and walkways. v3 does that, and the
underground and the invasion that the stage plan had for v3 move to v4.
The look is original. No names, characters, layouts, textures or other
assets come from any other game.

## The night look

- The city is at night: moonlight, a dark sky with stars and a moon, thick
  dark fog that hides the city between about 60 and 110 m, and a dull glow
  at the horizon.
- Light comes from the things that make it: 35 sodium street lamps with
  their arms over the road, some flickering, a bulb over the roof door and
  a red beacon on the start tower, and 8 neon signs that light the walls
  around them in their color. The shader lights each pixel with the 12
  lights nearest the camera, picked again every 12th frame.
- Textures are drawn in the shader at 8 or 16 texels a meter, low
  resolution on purpose: brick with mortar, concrete panels with seams,
  rain streaks and grime that darkens toward the ground, roll down shutters
  with rust and torn posters on the shop floors, cracked pavement, tar
  roofs, rusty steel and planks.
- Windows are mostly dark glass that reflects the lights. A few are lit
  warm behind blinds and a few flicker blue with a television.
- The streets are wet. Puddles darken the road, and wet surfaces show a
  glint of each light near them.
- Faces are lit flat, and the color is cut to 15 bits with an ordered
  dither. The canvas draws at most 480 lines and the page scales it up
  without smoothing.
- The neon signs have made up names: Hotel Meridian, Blue Comet Bar,
  Liquor, Lounge 88, Pawn & Loan, Cafe Orbita, Vacancy and Golden Lantern.
  The motel sign flickers. The letters use the sign font of v2 with a glow
  around each tube.
- The cast keeps its 1950s poster style, two tone and halftone, and is now
  lit by the same lamps and neon as the street.

## Height

- Ladders. Walk into one to climb: W up, S down, Shift faster, Space jumps
  off backward. At the top the player steps off onto the landing or roof.
  Standing at the top, E climbs down.
- Ledges. In the air, holding W at a wall whose top the hands can reach,
  the player grabs it and hangs. A and D shimmy along it while there is a
  hold, W or Space climbs up and S or C lets go. This works on any wall top
  in the city, the fire escape landings included.
- The north west block is a climbing route now. The Bellmore building has
  a fire escape on the avenue side, three landings and four ladders up to
  its roof at 16 m. A brick wall closes the alley between the Bellmore and
  the Hotel Meridian: hang from it, shimmy and climb over. In the alley a
  scaffold of three plank decks and ladders reaches 2.4 m under the
  Bellmore roof, close enough to climb up. From the Bellmore roof a catwalk
  crosses the alley to a narrow ledge along the hotel, and at the end of
  the ledge a ladder goes up to the hotel roof at 28 m. From the Bellmore
  roof a running jump over the 6 m gap reaches the lower roof to its
  north. That jump works out on paper and has no test.
- Up high is worth the climb: a third workbench and a saw chain, a motor
  and blades on the hotel roof, a fuel can at the end of the ledge, cloth
  on the top fire escape landing and a bottle on the top scaffold deck.
- The garage where the panicky survivor waits has a ladder.
- Zombies chasing someone above them walk to a ladder within 18 m and
  climb it, slowly. A hit knocks them off. With no ladder near they gather
  below.
- A companion following the player upward heads for a ladder within 30 m
  and climbs it. With none she says she will wait and stays below.
- Both hands show on the rungs or the ledge while climbing and hanging.

## Tests

The 16 test folders of v2 run unchanged in v3, and six are new:

| test | scene | checks |
|---|---|---|
| ledge | 24 | jump at the alley wall, hang, shimmy, climb onto it |
| ladder | 25 | up the fire escape ladder to the 4 m landing, down with E and S, up again and jump off |
| walkway | 26 | across the catwalk, along the hotel ledge, up the ladder to the hotel roof at 28 m |
| zombie-ladder | 27 | a zombie in the street climbs the ladder to the player's landing |
| companion-ladder | 28 | the panicky survivor climbs the garage ladder after the player |
| night | 29, 30 | the night street and the rooftops load and draw |

The tests press keys with synthetic key events from the page. Play with a
real keyboard and mouse was not tested.

## Speed

The new lighting is all in the shader, on the GPU. On the CX side the
neon signs cost one draw each and the light picker runs every 12th frame.
The first v3 build lost about 4 fps on the roof against v2, mostly to
the neon draws and the pickups up high. Since the night fog hides nearly
everything past 75 m, v3 now draws less far than v2:

- far zombies out to 76 m instead of 100 m
- far survivors out to 90 m instead of 120 m
- marchers out to 70 m instead of 80 m
- pickups out to 36 m instead of 50 m

That brings the roof from 202 draws a frame in v2 to 169 in v3.

Measured in headless Brave with the GPU on the same machine, v2 and v3
alternating, three rounds of four 2 second samples each, load 2.5 to 5:

| scene | v2 fps | v3 fps | v2 draws | v3 draws |
|---|---|---|---|---|
| 0, the roof | 30 to 36 | 33 to 36 | 202 | 169 |
| 7, the survivor | 21 to 24 | 21 to 23 | 270 | 266 |

The roof is about the same or a little faster. Scene 7 is within a frame
or so of v2; its cost is the zombie update, which v3 did not change for
zombies on the ground. The canvas also draws fewer pixels in v3, at most
480 lines against 720, which helps the GPU but not the CX side.

## Fixed in review

Two death bugs carried over from v2, found in the review of the prompt
export and the game code:

- Dying mid-finisher left the grabbed zombie held forever, since nothing
  releases it once the finisher stops running. Death now lets it go with
  an @ev release event, but only while the target is still held: late in
  the finisher the target is already dying, and reviving it would stand
  a dead zombie back up. Scene 31 (death before the kill) and scene 32
  (death after it), tests finisher-death and finisher-late-death; each
  fails without its half of the fix.
- gliderLeave set StateWalk unconditionally, which would stand a dead
  pilot back up if death ever came from a source other than the glider's
  own crash or landing damage while mounted. No current damage path
  reaches that, so this is a guard, not a visible fix: a dead pilot now
  stays dead.

## Melee swings

Synth asked to check the weapon swings. Each swing was filmed frame by
frame in headless Brave at `?slow=8`, and its hits were checked against
still zombies in front, behind, beside and out of reach (scene 33).
Every swing hits the zombie in front once and none of the others. These
were wrong and are fixed:

- The knife and the axe jumped from rest to the start of their swing in
  one frame, held the end pose and jumped back. Both now wind up, swing
  and come back to rest smoothly. The knife cut turned the wrong way, the
  tip going right while the hand went left. It is now a slash from the
  right shoulder across the middle with the tip leading. The axe chopped
  straight down the right edge of the view and now chops in toward the
  middle. The axe hit moved from 0.30 s to 0.27 s, the middle of the chop.
- The kick leg was drawn below the bottom of the view, so a kick showed
  nothing. The foot now comes up into the view.
- A punching forearm hung straight down from the fist at full reach. It
  now turns back toward the shoulder.
- A swing hit zombies through walls. The knife hit a zombie behind the
  0.4 m alley wall. A wall between the player and a zombie now blocks
  the hit (scene 34, test melee-wall).
- Switching weapons mid swing kept the old swing, so an axe hit landed
  with the knife in hand. Switching now ends the swing (test
  melee-switch).
- A swing kept going after the player grabbed a ladder or a ledge, or
  vaulted, and could land from there. It now ends (scene 35, test
  melee-ladder).
- Companions raised the pan overhead in one frame and dropped it back
  the same way. Their swing now winds up and returns smoothly, and the
  pan is level with the zombie when the hit lands (scene 36, test
  companion-pan).

Tests melee-knife, melee-axe, melee-punch and melee-kick check that each
swing hits only the zombie in front, and save screenshots of the swing.
Swinging on a ladder, while hanging and on the glider was already
blocked. On the catwalk a swing works as on the ground.
