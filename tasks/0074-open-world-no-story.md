# 0074 Open world: no story, no ending

- Status: open, design decision recorded, removal needs a plan with Synth
- Version: v8 or later
- Kind: design (Synth's direction)

## Decision

Synth, trading chat 6742, word for word:

> no story; no ending; its open world

From v7 on the Lenin hall is an open world location with a boss fight,
not an ending. v7 adds no ending scene and no story text there. The
story placeholders already in the game stay as they are until the
removal is planned with Synth.

## What would go

All in `coast.cx` unless named:

- `goalLines` and the goal line at the top of the screen
  (`goalSet`), the marked story texts at the top of the file.
- The coast call: `story.called`, `story.surfaceTime`, the six invaders
  or 90 s trigger and its `@ev story call` event.
- The ending: `storyEnd`, `story.ended`, the E in front of the podium,
  the ending card in `game.js`, scene 86 and its test `ending`.
- The play-through scene 87 and its test `play-through`, which walks
  the story to the ending, and the `@ev trail v6 ...` steps.
- The Lenin lines (task 0012) as story text; the figure stays as the
  boss of the hall (task 0061).
- Tasks that assume a story: 0046 (route and ending), 0055 (coast walk
  test of the call branch).
