# 0073 The v7 props must not slow the start

- Status: done
- Version: v7
- Kind: performance

## Problem or area

The first v7 build baked every new model at startup: 25.8 s in the bake
alone, against a few seconds in v6. The cost is the CX loop that places
each vertex, linear in the vertex count.

## Plan and result

- Emblem strokes keep only their front face and banner cloth only its
  two faces (`captureFacesSet` in render.cx).
- A vertex keeps its color and material as four bytes and its corner as
  three, five appends instead of ten.
- The crowd at the rally is four small models drawn once per figure.
- The rally, the street dressing, the farm banners and the Lenin hall
  bake after startup, one unit a frame, into a buffer of their own. A
  draw of one of them before the bake is done finishes it at once, so a
  test scene that starts in the invasion still bakes at its start.

The startup bake went from 25.8 s to about 3.5 s.
