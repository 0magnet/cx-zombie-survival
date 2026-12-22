# v10 changes

v10 is v9 with solid zeppelins. The changes of the versions before it are
in `game/CHANGES.md` of their tags, `v0.0.1` to `v0.0.9`.

## Solid zeppelins (task 00281)

A player who jumped from the roof onto a zeppelin fell straight through
it. The zeppelins only existed as drawings and as targets for shots. The
collision code knew only the fixed boxes of the city.

`WorldZeppelinColumnFof` now gives the height span a zeppelin fills over a
point, from the sizes of the drawn model: the envelope with its ridge, the
nose and tail, the fins, the keel, the engine beam and the gondola. It
follows the zeppelin's heading and, when it falls, its tilt. The player's
move and fall check it the way they check the city:

- The player lands on the top, stands, walks, slides and jumps there. The
  feet follow the slope of the ridge.
- The zeppelin carries the player who stands on it, and a jump keeps its
  motion until the next landing. With the player on it, the zeppelin turns
  back before the edge of the map.
- The hull, the keel and the gondola stop the player from the side and
  from below, and a zeppelin that flies into the player pushes them along.
- A shot zeppelin that sinks takes the player down with it. The wreck on
  the street is solid too.
- The envelope gives, so a fall onto it hurts a third as much as a fall
  onto a roof. The drop from the start roof to a zeppelin at its usual
  height costs about 24 health in place of 73.
- The glider lands on top of a zeppelin, rides along and takes off from
  it. It crashes into the side as it does into a wall. When the zeppelin
  goes down, the glider is set down on the roof or the street below.
- On the deck the player shoots over the hull. Aiming down still hits it.

Zeppelins still fly through tall buildings. A player on top is stopped by
the wall and left behind.

Scenes 114 to 117 and the tests `zeppelin-deck`, `zeppelin-hull`,
`zeppelin-glider`, `zeppelin-roof` and `zeppelin-ride-down` cover this.

The saved game of v10 has its own key, as the saved state has two new
fields.

The frame rate holds. Medians of three interleaved runs against v9 on an
idle machine are 42 against 42 fps in scene 0, 27 against 28 in scene 60
and 28 against 28 in scene 75.
