# v7 changes

v7 is a copy of v6 changed in place. v1 to v6 stay as they were.

v7 follows two messages from Synth. 6738: the invaders are "not
communist enough", with hammer and sickle, revolution red, banners,
fire and torches, brown shirts and the Order of the Wolf. 6740: deck out
the Lenin hall, the final boss area, for awe, power and reverence. Each
change has a task file in `tasks/` (00062 to 00076).

Everything is original art in the game's low poly style. The hammer and
sickle and the wolf head of the Order of the Wolf are the only symbols.
There are no swastikas or other real Nazi symbols; the fascist feel
comes from staging, uniforms, scale and pageantry. The five pointed
star is gone from the invaders.

## Design decisions recorded

- Open world (task 00074). Synth, 6742: "no story; no ending; its open
  world". The Lenin hall is an open world location with a boss fight,
  not an ending, and v7 adds no ending or story text there. The v6
  story placeholders are kept; task 00074 lists what would go.
- Three escalating crises (task 00075, Synth 6744): the zombie attack,
  the Leninist front, then a late game attack from a moon base. This is
  for v8 and is not built in v7. Its end (6746, 6753): Elon Musk
  (really Alex Karp in a Musk mask) staged the drop as an ad for Grok,
  whose mega bot then levels the city; building destruction is task 00076.

## The emblems (tasks 00063, 00065)

- One hammer and sickle drawing that places in any plane: a blade from
  the handle round to its point, the hammer across it with its head at
  the upper left. Gold on a black disc on red.
- The wolf head of the Order of the Wolf: an angular face, ears up,
  fangs, red eyes, in a red ring on black.

## The invaders (tasks 00063 to 00065)

- Brown shirts with a black leather belt and cross strap, breeches,
  jackboots, a peaked cap with a red band and a gold badge, and a red
  armband with the gold emblem.
- One soldier in three is an officer of the Order of the Wolf: a long
  black leather coat, red collar tabs and the wolf badge on his cap.
- Mole tanks are dark iron with a red and gold band, the emblem on a
  black disc on each side and a red flag behind the turret.
- Zeppelins have black and gold bands, the emblem under the keel in
  place of the star, black tail fins with the wolf head, and two long
  banners hanging from the gondola.

## The rally (task 00066)

When the invasion starts the army holds a night rally on the north lawn
of the outskirts, over the farm: a fire on a stepped plinth, eighteen
brown shirts in a circle raising their fists on the beat, twenty four
torch bearers round them, ten torch posts, a torch procession walking
round it all, four banner masts, a backdrop of three tall banners under
a great emblem, the standard of the Order guarded by four wolf
officers, a banner down the water tower and eight searchlight beams.

## Banners over the streets (task 00067)

Once the invasion starts, banners hang down the facades of the city
avenue, one spans it, and banner masts, fire braziers and two banner
gates line the outskirts avenue.

## The farm (task 00068)

Revolution and wolf banners hang over the aisle in front of the feed
tanks, banners hang on the end walls, and the tanks carry the hammer
and sickle. When the farm blows the red alarm light falls on them.

## The Lenin hall (task 00071)

The command room becomes a hall 28 m high with an apse:

- two rows of colossal marble columns with gilded capitals carrying
  beams with a red frieze
- two tiers of galleries down each side with red drapery and ranks of
  wolf officers
- a coffered ceiling and a stepped dome with gilded ribs, open to a red
  oculus with the emblem
- banners the full height of the walls
- a colossal bronze statue in the apse, a torch raised high and the
  emblem on its shield, under a gold sunburst
- the rostrum clad in red and gold with the wolf insignia, great
  braziers beside it, torch lines down the aisle, searchlight beams
  rising into the dome and two blocks of the Order on the floor

The Lenin figure and his lines stay the v6 placeholders.

## Sound (task 00069)

- Low war drums under the battle track, on 1 and 3 and on every beat in
  the chorus.
- Near the rally a crowd chant answers the drums.

## Startup (task 00073)

The new models would have made the startup bake 25.8 s. Emblem strokes
and banner cloth keep only the faces that show, a vertex keeps its color
in four bytes, the crowd draws one small model per figure, and the
rally, street, farm and hall models bake after startup, one unit a
frame. The startup bake is about 3.5 s.

## Scenes and tests

| Scene | What | Test |
| --- | --- | --- |
| 88 | the rally from the lawn | rally |
| 89 | the wolf standard and its guard | rally-guard |
| 90 | banners over the city avenue | street-banners |
| 91 | a squad with its wolf officer, close | wolf-squad |
| 92 | the farm the moment it blows | farm-trigger |
| 93 | the Lenin hall from the door | hall-view |
| 94 | the statue and the rostrum from the aisle | hall-statue |
