# 0001 Stomp finisher knee kick is drawn below the view

- Status: done
- Version: v4
- Kind: bug

## Problem or area

In the stomp finisher the player kicks the zombie's knee first. In v3 the
leg is drawn from a hip under the eye with the camera looking almost
level, so the foot never rises into the view: the kick happens off
screen (v3 scene 14, frames at 0.1 to 0.4 s show no leg).

## Plan

Look down at the knee for the kick (pitch to -0.5 in the first 0.2 s),
put the hip ahead of the eye and raise the leg further, so the foot comes
up into the middle of the view. Print where the foot is at the top of the
kick and test that it is on screen.

## Result

`stompKneeRaise` and `viewPointShown` in `v4/view.cx`, camera look in
`finisherStompUpdate` (`v4/combat.cx`). The game prints
`@ev stomp kick foot 1` when the foot is inside the view at the top of the
kick. Test `v4/tests/stomp-kick-view`. Commit: see CHANGELOG.
