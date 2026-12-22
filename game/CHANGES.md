# v9 changes

v9 is a copy of v8 that adds the designer's combat and save tasks 00273 to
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

## Emblem orientation (task 00277)

The designer asked whether the hammer and sickle is upside down. The banners,
the flags, the tanks, the hall and the zeppelin's belly all show it the
right way round: the hammer's head at the upper left, the sickle's
handle at the lower left and its blade round the right. Two places were
wrong. The zeppelin's sides drew their own emblem inside the envelope,
so only broken strokes showed, and the one on the left side was a
mirror image of the right. The crown of the rally backdrop drew two
emblems back to back with nothing between them, so each side showed
the other one mirrored through it. The zeppelin sides now carry the
shared emblem on a dark plaque on the ridge of the envelope, and the
backdrop has a red disc between its two faces. Scene 112 shows a side
of each zeppelin, and the test `emblem-orientation` matches each
emblem on screen against the upright, mirrored, upside down and turned
shapes. The held knife was checked too and is the right way round.

Frame rate with task 00277 against v9 before it, load under 4, median
of 15 samples over five interleaved runs: scene 0 36 against 36, scene
60 21 against 21, scene 75 22 against 22. The new parts are baked into
the zeppelin and rally models, so they add no draw calls.

## Emblem geometry (task 00279)

The designer said the hammer sat too high and the emblem had bad geometry: the
hammer should be centred, at 45 degrees, and cross the sickle's blade
at 45 degrees. The shared emblem is now an exact construction on one
circle of radius R round the emblem centre, so every banner, flag,
tank, the hall shield and plinth, the zeppelins and the rally crown
change with it.

The square inscribed in that circle is the square of the 1955 USSR
flag statute (https://en.wikipedia.org/wiki/Flag_of_the_Soviet_Union):
the two handles rest in its bottom corners, the hammer is 3/4 of its
diagonal long and the sickle's tip lies on its top side.

- The hammer lies on the down right diagonal through the centre, 1.5R
  from the bottom right corner to R/2 up left of the centre. Its head,
  3R/4 (half the hammer) by 2R/9, lies across the upper end, and its
  handle is R/7 wide, which puts the hammer's centroid on the centre.
- The blade's centre line is a circle on the up right diagonal,
  centred R(1 - 1/sqrt(2)) along each axis, R(sqrt(2) - 1) from the
  centre, with radius twice that, R(2 - sqrt(2)). It touches the grid
  circle, and the hammer's diagonal is a side of the square inscribed
  in it, so the handle crosses the blade at exactly 45 degrees, at the
  blade's lowest point.
- The blade runs from its heel on the down left diagonal round the
  right to its tip on the square's top side, R/6 wide at the heel and
  R/16 at the tip, in 15 straight chords of 18 degrees. That centres a
  chord on the crossing, so the chord there runs along the tangent.
  Detail 0, for the farm tanks and the small baked emblems, takes 6
  chords of 45 degrees, sides of the inscribed octagon, two of them
  meeting on the crossing symmetric about the tangent.
- The sickle's handle, R/4 wide, lies on the down left diagonal from
  the heel to the bottom left corner, so the blade's centre and the
  handle share that diagonal. The hammer is symmetric about its own
  diagonal, and the two handles end in the square's bottom corners,
  mirror points about the vertical axis, as in the statute.

The whole emblem's centroid is 0.07R from the centre, down the hammer
toward its handle end, because the blade sits up and right of the
hammer. Balancing that would move the hammer off the centre again, so
the hammer's centroid is the one kept on the centre.

Scene 113 holds the glider level with the rally crown, 5 m away, so the
emblem is seen square on. The test `emblem-geometry` reads the centre
from the red disc behind it and measures the rendered emblem over
seven frames: the handle at 45.00 degrees and 0.000R from the centre,
the crossing at 44.80 degrees (44.6 to 45.0 per frame), the hammer's
centroid 0.006R from the centre and the whole emblem's 0.070R. The
same code on an exact raster of the design reads 45.00, 44.56 and
0.001R, so a few tenths of a degree is the measure itself, from the
straight chords and the pixels. `emblem-orientation` uses the new
shape as its model and still finds every emblem upright.

The frame rate holds. Medians of interleaved runs against the previous
v9 at load under 4 are 36 against 36 fps in scene 0, 23 against 24 in
scene 60, 24 against 22 in scene 75 and 39 against 38 in the farm
(scene 58), where three tanks draw the emblem every frame. The emblem's
boxes now skip the two capture calls outside a bake.

## Traditional emblem (task 00280)

The designer rejected the construction of task 00279 ("The crescent should be
the circle"). The shared emblem now follows the standard hammer and
sickle of the 1923-1991 flag.

The flag statute (Положение о Государственном флаге СССР, decree of the
Presidium of the Supreme Soviet of 19 August 1955, kept unchanged in
the 1980 statute) fixes only a square of 1/4 the flag's height: the
sickle's sharp tip at the middle of its top side, the handles of the
sickle and the hammer in its bottom corners, and the hammer 3/4 of its
diagonal long. The emblem keeps the old square, the one inscribed in
the grid circle 0.9. The statute gives no arcs or widths, so those
follow the standard drawing and are not cited to a source:

- The blade is a crescent of two circles through the tip. Its outer
  edge is a circle round (0.02, 0.04)s, radius 0.46s, where s is the
  square's side. Its inner edge is a circle 0.089s up and left of
  that one, so the blade is 0.15s wide at the lower right and tapers
  to the point at the top. The blade runs from its heel at -130
  degrees round the right to the tip, so it opens to the left, round
  the hammer head.
- The sickle's handle, 0.10s wide, runs from the bottom left corner
  to the heel.
- The hammer lies on the other diagonal, from the bottom right corner
  up 3/4 of it, over the blade's lower part: a handle 0.08s wide and a
  head 0.30s by 0.12s across its top end. The two handles meet at
  about 86 degrees, an X low in the emblem.

Box edges are straight, so each blade step of detail 1 draws two
boxes, one hanging in from a chord of the outer circle and one standing
out from a chord of the inner circle. Both edges are then clean
polygons, 16 steps and 35 boxes in all. Detail 0, for the farm tanks
and the small baked emblems, takes 8 steps of one box each, 11 boxes.

The test `emblem-geometry` measures the render of scene 113 in units
of s: the tip at (0.003, 0.512), the hammer's end at (0.511, -0.511)
and the sickle's at (-0.505, -0.506), the hammer 0.764 of the diagonal
at -44.98 degrees, the outer arc fitted round (0.019, 0.041) with
radius 0.462 and the inner round (-0.043, 0.103) with radius 0.402,
each within 0.0025s rms, the blade 0.140 thick at -15 degrees and 0.048
at 60, and the opening centred at 158 degrees. `emblem-orientation`
uses the new shape as its model. Each pose now takes its best overlap
over shifts of 2 pixels and scales of 8%, because the thin blade tip of
the small zeppelin emblem drops out of the mask and threw off the fit
to its bounding box. Every emblem still reads upright, and the left
zeppelin seen in a mirror reads mirrored. The right zeppelin is the
closest call, 0.58 upright against 0.39 mirrored, with 0.41 the limit.

The frame rate was not measured for this change. Other work kept the
machine's load above 4 (one run started at 3.8 and ended at 10.3), so
no figure was recorded. Detail 1 now draws 35 boxes against 18 and
detail 0 11 against 9. Most detail 1 emblems are baked into the world
mesh or a model. The farm tanks (scene 58) draw detail 0 every frame,
two boxes more each.
