# Locality review of v8 (message 6919, 2026-12-17)

The designer asked (trading chat 6919) for constants to be merged into a few
Global prefixed settings groups, for a constant with one user to live at
that user, and for a review of the whole v8 tree for locality: code and
data used together live together, and a thing is global only when it is
shared. This file is that review.

## The rule

- A constant read by one function is a local of that function, declared
  at its top as `var name T = value`. CX has no `const` inside a function
  (tested on both runtimes: `syntax error: unexpected const`).
- A constant read by two or more functions is global and lives in its
  system's one `GlobalSettings<System>` file, sorted by category, with an
  enum sorted by value.
- A constant nothing reads is deleted, except a member of an enum, which
  keeps the numbering complete.
- No settings file holds a single constant. A system whose only shared
  constant would stand alone keeps its group partner global beside it.
- A function whose callers all sit in one other system moves to that
  system, unless it reads or writes what its own system owns.

## Counts

| | before | after |
|---|---|---|
| .cx files in v8 | 568 | 339 |
| const only files | 241 | 12 (one `GlobalSettings<System>` each, vehicle has none) |
| files holding one constant | 128 | 0 |
| global constants | 601 | 533 |
| constants localized into their one user | | 66, in 31 functions |
| constants deleted (unused) | | 2 |
| scene ids renamed and moved to survival | | 32 |
| functions moved to their only calling system | | 1 |

## What moved

- 66 tuning values with one reader became locals of that reader: the
  bus shape and speeds (VehicleBusUpdateFon), the glider fuel
  (VehicleGliderResetFon, VehicleGliderUpdateFon), the fog colour
  (RenderFrameBeginFon), the trooper, mole and zeppelin damage and
  ranges (the invasion update and think verbs), Lenin's health scale
  (SiteCoastSecretBaseEnterFon), the kiosk and station stairs
  (PlayerInteractFon, SiteCluesBuildFon) and the others in the table
  below.
- The 32 scene ids that system 11 and 12 declared (`SiteCoastScene*`,
  `SiteHallScene*`, `InvasionRallyScene*`) are read only by the scene
  table and `SurvivalSceneLoadFon` in system 13. They are now
  `SurvivalSceneCoast*`, `SurvivalSceneHall*` and `SurvivalSceneRally*`
  in `GlobalSettingsSurvival`, where all 107 scene ids form one list in
  number order, so a clash shows at a glance.
- Enum fragments that the old R02 split had cut off (`PlayerStateWallRun`,
  `PlayerPromptNoFuel`, `ItemCraftFuelCan`, `WorldKindWaterTank` and the
  others) are back in their enum, sorted by value.
- `MathFractOfFof` was read only by the invasion draw verbs. It is now
  `InvasionFractOfFof` in system 11.
- `RenderModelMax` and `SurvivalTrailSteps` were never read and are gone.

## What stayed global, and why

- Ids in a shared number space stay in their enum even with one reader:
  scene ids, key indices, player states, prompts, regions, survivor
  lines, models, materials, world kinds. Taking one out hides its number
  from the rest of the list, and a clash then shows only at run time.
- `*Max` and `*Count` constants that mirror the size of a state array
  stay global (`RenderLightMax`, `WorldSolidMax`, `WorldGridItemMax`,
  `CombatParticleMax`, `SurvivalStateRequestMax`, `PlayerKeyCount`,
  `ItemCraftBenchCount` and the others). CX takes only a literal as an
  array size (`syntax error: unexpected name Max, expected literal`), so
  the constant is the named copy of that literal and changes with it.
- A member of an X/Y/Z, R/G/B or X0/X1 set stays global while another
  member of the set is shared (`SiteCoastRigLiftZ`,
  `RenderViewStompHipX`): a point is one value.
- `MathTwoPi` stays global though `MathAngleWrapFof` is its one reader.
  That helper runs for every entity many times a frame, and a local
  `var` costs a store on every call (below), while a global constant is
  as cheap as a literal. Keeping it also keeps math at two constants.
- `RadioChannels` stays beside `RadioSurvivorChannel`: a channel count
  and a channel number change together, and radio would otherwise hold a
  single constant.
- The three render primitives that only one other system calls
  (`RenderWedgeDrawFon`, `RenderBoxDrawFon`, `RenderWorldMeshDrawFon`)
  stay in render: they read the renderer's uniform locations and mesh
  layout, which render owns.
- `NpcZombieSlotFon` is called only by site code but finds a free slot
  in the zombie pool, which npc owns, so it stays in npc.
- The entry verbs main calls (Reset, Update, Draw, Build, Bake) are the
  interface of their system and stay there (R14 keeps them too).
- Types stay in system 00 as nouns of the state (R12, R18). State
  fields read by one system are a matter of ownership, step 6c (R07).

## What a local costs in CX

Native, 300000 calls of a function that reads two values, three rounds
on each runtime (runs/localconst-bench.txt):

| form | runtime d6d4e8abd0 | runtime 0c0c9010c4 (#874) |
|---|---|---|
| global const | 25 to 27 ms | 25 to 28 ms |
| local `var` | 38 to 43 ms | 39 to 41 ms |
| literal | 25 to 33 ms | 26 ms |

A local `var` costs about 20 ns per variable per call. The localized
constants sit in functions that run once a frame or once per entity, so
the cost is a few microseconds a frame. The game's frame rate in
headless Brave, this step against step 6b, three warm rounds each:

| scene | this step | step 6b |
|---|---|---|
| 0 | 34, 33, 35 | 34, 36, 35 |
| 60 | 28, 28, 28 | 29, 27, 33 |
| 75 | 24, 23, 23 | 23, 24, 22 |

## Eliminated files

Every const only file of v8 before this step and what happened to its
constants. "merged into X" means every constant of the file moved to X
unchanged.

| old file | outcome |
|---|---|
| 00-07-survival.state.SurvivalStateRequestKind.cx | merged into GlobalSettingsState |
| 00-08-survival.state.SurvivalStateRequestMax.cx | merged into GlobalSettingsState |
| 01-01-survival.math.MathPi.cx | merged into GlobalSettingsMath |
| 01-02-survival.math.MathTwo.cx | merged into GlobalSettingsMath |
| 03-01-survival.render.RenderMeshCube.cx | merged into GlobalSettingsRender |
| 03-02-survival.render.RenderMeshWedge.cx | merged into GlobalSettingsRender |
| 03-03-survival.render.RenderMaterial.cx | merged into GlobalSettingsRender |
| 03-04-survival.render.RenderMaterialRoad.cx | merged into GlobalSettingsRender |
| 03-05-survival.render.RenderFog.cx | localized to RenderFrameBeginFon (RenderFogR, RenderFogG, RenderFogB, RenderFogDensity) |
| 03-06-survival.render.RenderLight.cx | merged into GlobalSettingsRender |
| 03-07-survival.render.RenderLightShader.cx | merged into GlobalSettingsRender |
| 03-08-survival.render.RenderModel.cx | deleted, unused (RenderModelMax) |
| 03-09-survival.render.signs.RenderSignsSign.cx | merged into GlobalSettingsRender; localized to RenderSignsSignPackFon (RenderSignsSignColumns) |
| 03-10-survival.render.signs.RenderSignsNeonSign.cx | merged into GlobalSettingsRender |
| 03-11-survival.render.signs.RenderSignsStationSign.cx | merged into GlobalSettingsRender |
| 03-12-survival.render.view.RenderViewSleeve.cx | merged into GlobalSettingsRender |
| 03-13-survival.render.view.RenderViewHand.cx | merged into GlobalSettingsRender |
| 03-14-survival.render.view.RenderViewStompHip.cx | merged into GlobalSettingsRender |
| 03-15-survival.render.view.RenderViewLeg.cx | localized to CombatFinisherUpdateFon (RenderViewLegLength) |
| 04-01-survival.world.night.WorldNightNeon.cx | merged into GlobalSettingsWorld |
| 04-02-survival.world.outskirts.WorldOutskirtsStart.cx | localized to SurvivalRegionUpdateFon (WorldOutskirtsStartX) |
| 04-03-survival.world.vertical.WorldVerticalKind.cx | merged into GlobalSettingsWorld |
| 04-04-survival.world.vertical.WorldVerticalLadder.cx | merged into GlobalSettingsWorld |
| 04-05-survival.world.vertical.WorldVerticalLadderClimb.cx | localized to PlayerUpdateFon (WorldVerticalLadderClimbSpeed) |
| 04-06-survival.world.vertical.WorldVerticalLadderZombie.cx | localized to NpcZombiesUpdateFon (WorldVerticalLadderZombieSpeed) |
| 04-07-survival.world.vertical.WorldVerticalLadderSurvivor.cx | localized to NpcSurvivorsUpdateFon (WorldVerticalLadderSurvivorSpeed) |
| 04-08-survival.world.WorldKind.cx | merged into GlobalSettingsWorld |
| 04-09-survival.world.WorldKindWater.cx | merged into GlobalSettingsWorld |
| 04-10-survival.world.WorldRegion.cx | merged into GlobalSettingsWorld |
| 04-11-survival.world.WorldSolidConstants.cx | merged into GlobalSettingsWorld |
| 04-12-survival.world.WorldMapMin.cx | merged into GlobalSettingsWorld |
| 04-13-survival.world.WorldMapMax.cx | merged into GlobalSettingsWorld |
| 04-14-survival.world.WorldRoof.cx | merged into GlobalSettingsWorld |
| 04-15-survival.world.WorldUnder.cx | merged into GlobalSettingsWorld; localized to WorldGroundAtFof (WorldUnderVoid) |
| 04-16-survival.world.WorldGridCells.cx | merged into GlobalSettingsWorld |
| 04-17-survival.world.WorldGrid.cx | merged into GlobalSettingsWorld |
| 04-18-survival.world.WorldGridItem.cx | merged into GlobalSettingsWorld |
| 05-01-survival.player.PlayerState.cx | merged into GlobalSettingsPlayer |
| 05-02-survival.player.PlayerStateWall.cx | merged into GlobalSettingsPlayer |
| 05-03-survival.player.PlayerWeapon.cx | merged into GlobalSettingsPlayer |
| 05-04-survival.player.PlayerKey.cx | merged into GlobalSettingsPlayer |
| 05-05-survival.player.PlayerGravity.cx | merged into GlobalSettingsPlayer |
| 05-06-survival.player.PlayerBody.cx | merged into GlobalSettingsPlayer |
| 05-07-survival.player.PlayerStep.cx | merged into GlobalSettingsPlayer |
| 05-08-survival.player.PlayerPrompt.cx | merged into GlobalSettingsPlayer |
| 05-09-survival.player.PlayerPromptNo.cx | merged into GlobalSettingsPlayer |
| 05-10-survival.player.PlayerPromptBench.cx | merged into GlobalSettingsPlayer |
| 05-11-survival.player.PlayerPromptLadder.cx | merged into GlobalSettingsPlayer |
| 05-12-survival.player.PlayerPromptBus.cx | merged into GlobalSettingsPlayer |
| 05-13-survival.player.PlayerPromptStation.cx | merged into GlobalSettingsPlayer |
| 05-14-survival.player.PlayerPromptFarm.cx | merged into GlobalSettingsPlayer |
| 05-15-survival.player.PlayerPromptShaft.cx | merged into GlobalSettingsPlayer |
| 05-16-survival.player.PlayerAxe.cx | merged into GlobalSettingsPlayer |
| 05-17-survival.player.PlayerAmmo.cx | merged into GlobalSettingsPlayer |
| 05-18-survival.player.PlayerStairs.cx | localized to PlayerInteractFon (PlayerStairsX, PlayerStairsZ) |
| 06-01-survival.item.craft.ItemCraft.cx | merged into GlobalSettingsItem |
| 06-02-survival.item.craft.ItemCraftFuel.cx | merged into GlobalSettingsItem |
| 06-03-survival.item.craft.ItemCraftRecipe.cx | merged into GlobalSettingsItem |
| 06-04-survival.item.craft.ItemCraftRecipePan.cx | merged into GlobalSettingsItem |
| 06-05-survival.item.craft.ItemCraftPickupConstants.cx | merged into GlobalSettingsItem |
| 06-06-survival.item.craft.ItemCraftBench.cx | merged into GlobalSettingsItem |
| 07-01-survival.radio.RadioConstants.cx | merged into GlobalSettingsRadio |
| 07-02-survival.radio.RadioSurvivor.cx | merged into GlobalSettingsRadio |
| 08-01-survival.vehicle.bus.VehicleBusConstants.cx | localized to VehicleBusUpdateFon (VehicleBusLength, VehicleBusFront, VehicleBusBack) |
| 08-02-survival.vehicle.bus.VehicleBusHalf.cx | localized to VehicleBusUpdateFon (VehicleBusHalfWidth) |
| 08-03-survival.vehicle.bus.VehicleBusTop.cx | localized to VehicleBusUpdateFon (VehicleBusTopSpeed) |
| 08-04-survival.vehicle.bus.VehicleBusReverse.cx | localized to VehicleBusUpdateFon (VehicleBusReverseSpeed) |
| 08-05-survival.vehicle.glider.VehicleGliderFuel.cx | localized to VehicleGliderResetFon (VehicleGliderFuelStart); localized to VehicleGliderUpdateFon (VehicleGliderFuelBurn) |
| 09-01-survival.npc.protest.NpcProtestGroupConstants.cx | merged into GlobalSettingsNpc |
| 09-02-survival.npc.protest.NpcProtestMarcherPer.cx | merged into GlobalSettingsNpc |
| 09-03-survival.npc.protest.NpcProtestMarcherConstants.cx | merged into GlobalSettingsNpc |
| 09-04-survival.npc.survivor.NpcSurvivorConstants.cx | merged into GlobalSettingsNpc |
| 09-05-survival.npc.survivor.NpcSurvivorGirl.cx | merged into GlobalSettingsNpc |
| 09-06-survival.npc.survivor.NpcSurvivorHair.cx | merged into GlobalSettingsNpc |
| 09-07-survival.npc.survivor.NpcSurvivorPanTier.cx | merged into GlobalSettingsNpc |
| 09-08-survival.npc.survivor.NpcSurvivorOrder.cx | merged into GlobalSettingsNpc |
| 09-09-survival.npc.survivor.NpcSurvivorBurst.cx | merged into GlobalSettingsNpc |
| 09-10-survival.npc.survivor.NpcSurvivorStart.cx | merged into GlobalSettingsNpc |
| 09-11-survival.npc.survivor.NpcSurvivorGirlBossRed.cx | merged into GlobalSettingsNpc |
| 09-12-survival.npc.survivor.NpcSurvivorGirlBossBlue.cx | merged into GlobalSettingsNpc |
| 09-13-survival.npc.zombie.NpcZombieConstants.cx | merged into GlobalSettingsNpc |
| 09-14-survival.npc.zombie.NpcZombieWeak.cx | merged into GlobalSettingsNpc |
| 09-15-survival.npc.zombie.NpcZombieModel.cx | merged into GlobalSettingsNpc |
| 09-16-survival.npc.zombie.NpcZombieModelZombie.cx | merged into GlobalSettingsNpc |
| 09-75-survival.npc.survivor.NpcSurvivorLine.cx | merged into GlobalSettingsNpc |
| 10-01-survival.combat.CombatSwing.cx | merged into GlobalSettingsCombat |
| 10-02-survival.combat.CombatRifleDamage.cx | localized to CombatAttackStartFon (CombatRifleDamageScale) |
| 10-03-survival.combat.CombatSwingSlide.cx | merged into GlobalSettingsCombat |
| 10-04-survival.combat.CombatFinisher.cx | merged into GlobalSettingsCombat |
| 10-05-survival.combat.CombatParticleConstants.cx | merged into GlobalSettingsCombat |
| 11-001-survival.invasion.InvasionTrooperConstants.cx | merged into GlobalSettingsInvasion; localized to InvasionTrooperThinkFon (InvasionTrooperRange) |
| 11-002-survival.invasion.InvasionTrooperAmmo.cx | localized to InvasionTroopersUpdateFon (InvasionTrooperAmmoDrop) |
| 11-003-survival.invasion.InvasionTrooperFoodDrop.cx | localized to InvasionTrooperDamageFon (InvasionTrooperFoodDropChance) |
| 11-004-survival.invasion.InvasionTrooperRifleDrop.cx | localized to InvasionTrooperDamageFon (InvasionTrooperRifleDropChance) |
| 11-005-survival.invasion.InvasionTrooperRifle.cx | localized to InvasionTroopersUpdateFon (InvasionTrooperRifleRounds) |
| 11-006-survival.invasion.InvasionLeninHealth.cx | localized to SiteCoastSecretBaseEnterFon (InvasionLeninHealthScale) |
| 11-007-survival.invasion.InvasionLeninCommand.cx | localized to InvasionTrooperThinkFon (InvasionLeninCommandScale) |
| 11-008-survival.invasion.InvasionLeninShot.cx | localized to InvasionTrooperThinkFon (InvasionLeninShotHurt) |
| 11-009-survival.invasion.InvasionLeninGuardCall.cx | merged into GlobalSettingsInvasion |
| 11-010-survival.invasion.InvasionMoleConstants.cx | merged into GlobalSettingsInvasion |
| 11-011-survival.invasion.InvasionMoleBurn.cx | localized to InvasionMoleDamageFon (InvasionMoleBurnTime) |
| 11-012-survival.invasion.InvasionMoleBlast.cx | localized to InvasionMolesUpdateFon (InvasionMoleBlastRadius, InvasionMoleBlastDamage) |
| 11-013-survival.invasion.InvasionZeppelinConstants.cx | merged into GlobalSettingsInvasion; localized to InvasionWavesUpdateFon (InvasionZeppelinHeight) |
| 11-014-survival.invasion.InvasionZeppelinBomb.cx | merged into GlobalSettingsInvasion; localized to InvasionZeppelinsUpdateFon (InvasionZeppelinBombRadius, InvasionZeppelinBombDamage) |
| 11-015-survival.invasion.InvasionZeppelinCrash.cx | localized to InvasionZeppelinsUpdateFon (InvasionZeppelinCrashRadius, InvasionZeppelinCrashDamage) |
| 11-016-survival.invasion.InvasionBombConstants.cx | merged into GlobalSettingsInvasion |
| 11-017-survival.invasion.InvasionBlastGlow.cx | merged into GlobalSettingsInvasion |
| 11-018-survival.invasion.InvasionModelTrooper.cx | merged into GlobalSettingsInvasion |
| 11-019-survival.invasion.InvasionModel.cx | merged into GlobalSettingsInvasion |
| 11-020-survival.invasion.InvasionModelMole.cx | merged into GlobalSettingsInvasion |
| 11-021-survival.invasion.InvasionModelZeppelin.cx | merged into GlobalSettingsInvasion |
| 11-022-survival.invasion.InvasionTrooperWalk.cx | merged into GlobalSettingsInvasion |
| 11-023-survival.invasion.InvasionMoleDrill.cx | merged into GlobalSettingsInvasion |
| 11-024-survival.invasion.InvasionZeppelinProp.cx | merged into GlobalSettingsInvasion |
| 11-025-survival.invasion.rally.InvasionRallyModelTrooper.cx | merged into GlobalSettingsInvasion |
| 11-026-survival.invasion.rally.InvasionRallyModelTrooperWolf.cx | merged into GlobalSettingsInvasion |
| 11-027-survival.invasion.rally.InvasionRallyModelRally.cx | merged into GlobalSettingsInvasion |
| 11-028-survival.invasion.rally.InvasionRallyModelStreet.cx | merged into GlobalSettingsInvasion |
| 11-029-survival.invasion.rally.InvasionRallyModelFarm.cx | merged into GlobalSettingsInvasion |
| 11-030-survival.invasion.rally.InvasionRallyRank.cx | merged into GlobalSettingsInvasion |
| 11-031-survival.invasion.rally.InvasionRallyCrowd.cx | localized to InvasionRallyBakeStepFon (InvasionRallyCrowdFrames) |
| 11-032-survival.invasion.rally.InvasionRallyFlame.cx | merged into GlobalSettingsInvasion |
| 11-033-survival.invasion.rally.InvasionRally.cx | merged into GlobalSettingsInvasion |
| 11-034-survival.invasion.rally.InvasionRallyPath.cx | merged into GlobalSettingsInvasion |
| 11-035-survival.invasion.rally.InvasionRallyLight.cx | merged into GlobalSettingsInvasion |
| 11-036-survival.invasion.rally.InvasionRallyRed.cx | merged into GlobalSettingsInvasion |
| 11-037-survival.invasion.rally.InvasionRallyGold.cx | merged into GlobalSettingsInvasion |
| 11-038-survival.invasion.rally.InvasionRallyBakeConstants.cx | localized to InvasionRallyBakeStepFon (InvasionRallyBakeUnits) |
| 11-039-survival.invasion.rally.InvasionRallyScene.cx | renamed to SurvivalScene*, merged into GlobalSettingsSurvival (InvasionRallySceneRally) |
| 11-040-survival.invasion.rally.InvasionRallySceneRally.cx | renamed to SurvivalScene*, merged into GlobalSettingsSurvival (InvasionRallySceneRallyGuard, InvasionRallySceneRallyFight, InvasionRallySceneRallyHigh, InvasionRallySceneRallySide, InvasionRallySceneRallyClose, InvasionRallySceneRallyWide) |
| 11-041-survival.invasion.rally.InvasionRallySceneStreet.cx | renamed to SurvivalScene*, merged into GlobalSettingsSurvival (InvasionRallySceneStreetBanners) |
| 11-042-survival.invasion.rally.InvasionRallySceneWolf.cx | renamed to SurvivalScene*, merged into GlobalSettingsSurvival (InvasionRallySceneWolfSquad) |
| 11-043-survival.invasion.rally.InvasionRallySceneFarm.cx | renamed to SurvivalScene*, merged into GlobalSettingsSurvival (InvasionRallySceneFarmTrigger) |
| 11-044-survival.invasion.rally.InvasionRallySceneCompanions.cx | renamed to SurvivalScene*, merged into GlobalSettingsSurvival (InvasionRallySceneCompanionsStairs) |
| 11-045-survival.invasion.rally.InvasionRallySceneRig.cx | renamed to SurvivalScene*, merged into GlobalSettingsSurvival (InvasionRallySceneRigLeave) |
| 11-046-survival.invasion.rally.InvasionRallySceneTrooper.cx | renamed to SurvivalScene*, merged into GlobalSettingsSurvival (InvasionRallySceneTrooperLoot) |
| 11-047-survival.invasion.rally.InvasionRallySceneMole.cx | renamed to SurvivalScene*, merged into GlobalSettingsSurvival (InvasionRallySceneMoleView) |
| 11-048-survival.invasion.rally.InvasionRallySceneSoldier.cx | renamed to SurvivalScene*, merged into GlobalSettingsSurvival (InvasionRallySceneSoldierWarning) |
| 11-049-survival.invasion.rally.InvasionRallySceneCompanion.cx | renamed to SurvivalScene*, merged into GlobalSettingsSurvival (InvasionRallySceneCompanionInvader) |
| 11-050-survival.invasion.rally.InvasionRallySceneBaseSign.cx | renamed to SurvivalScene*, merged into GlobalSettingsSurvival (InvasionRallySceneBaseSignAvenue, InvasionRallySceneBaseSignKiosk) |
| 11-051-survival.invasion.rally.InvasionRallyMarcherFight.cx | localized to InvasionRallyUpdateFon (InvasionRallyMarcherFightRange) |
| 12-001-survival.site.base.SiteBaseKind.cx | merged into GlobalSettingsSite |
| 12-002-survival.site.base.SiteBaseKindTrain.cx | merged into GlobalSettingsSite |
| 12-003-survival.site.base.SiteBaseKindBore.cx | merged into GlobalSettingsSite |
| 12-004-survival.site.base.SiteBaseMin.cx | merged into GlobalSettingsSite |
| 12-005-survival.site.base.SiteBaseMax.cx | merged into GlobalSettingsSite |
| 12-006-survival.site.base.SiteBaseCenter.cx | localized to SiteBaseSoldiersUpdateFon (SiteBaseCenterX, SiteBaseCenterZ) |
| 12-007-survival.site.base.SiteBaseTowerLight.cx | merged into GlobalSettingsSite |
| 12-008-survival.site.base.SiteBaseSoldierConstants.cx | merged into GlobalSettingsSite; localized to SiteBaseSoldiersUpdateFon (SiteBaseSoldierRange) |
| 12-009-survival.site.base.SiteBaseSoldierClose.cx | localized to SiteBaseSoldiersUpdateFon (SiteBaseSoldierCloseRange) |
| 12-010-survival.site.base.SiteBaseModel.cx | merged into GlobalSettingsSite |
| 12-011-survival.site.base.SiteBaseModelSoldier.cx | merged into GlobalSettingsSite |
| 12-012-survival.site.clues.SiteCluesClue.cx | merged into GlobalSettingsSite |
| 12-013-survival.site.clues.SiteCluesClueBore.cx | merged into GlobalSettingsSite |
| 12-014-survival.site.clues.SiteCluesManhole.cx | merged into GlobalSettingsSite |
| 12-015-survival.site.clues.SiteCluesManholeZombie.cx | localized to SiteCluesUpdateFon (SiteCluesManholeZombieMax) |
| 12-016-survival.site.clues.SiteCluesKiosk.cx | localized to PlayerInteractFon (SiteCluesKioskX, SiteCluesKioskZ) |
| 12-017-survival.site.clues.SiteCluesKioskStairs.cx | merged into GlobalSettingsSite; localized to SiteCluesBuildFon (SiteCluesKioskStairsSteps, SiteCluesKioskStairsRise, SiteCluesKioskStairsBottom) |
| 12-018-survival.site.clues.SiteCluesStationStairs.cx | localized to PlayerInteractFon (SiteCluesStationStairsX, SiteCluesStationStairsZ) |
| 12-019-survival.site.coast.SiteCoastShore.cx | merged into GlobalSettingsSite |
| 12-020-survival.site.coast.SiteCoastPier.cx | merged into GlobalSettingsSite |
| 12-021-survival.site.coast.SiteCoastDock.cx | merged into GlobalSettingsSite |
| 12-022-survival.site.coast.SiteCoastRig.cx | merged into GlobalSettingsSite |
| 12-023-survival.site.coast.SiteCoastWater.cx | merged into GlobalSettingsSite |
| 12-024-survival.site.coast.SiteCoastSecret.cx | merged into GlobalSettingsSite |
| 12-025-survival.site.coast.SiteCoastLenin.cx | localized to SiteCoastSecretBaseEnterFon (SiteCoastLeninX, SiteCoastLeninZ) |
| 12-026-survival.site.coast.SiteCoastPodium.cx | merged into GlobalSettingsSite |
| 12-027-survival.site.coast.SiteCoastBoatPier.cx | merged into GlobalSettingsSite |
| 12-028-survival.site.coast.SiteCoastPierDock.cx | merged into GlobalSettingsSite |
| 12-029-survival.site.coast.SiteCoastBoatRig.cx | merged into GlobalSettingsSite |
| 12-030-survival.site.coast.SiteCoastRigDock.cx | localized to PlayerInteractFon (SiteCoastRigDockX, SiteCoastRigDockZ) |
| 12-031-survival.site.coast.SiteCoastRigLift.cx | merged into GlobalSettingsSite |
| 12-032-survival.site.coast.SiteCoastDrillLog.cx | merged into GlobalSettingsSite |
| 12-033-survival.site.coast.SiteCoastShaftLift.cx | merged into GlobalSettingsSite |
| 12-034-survival.site.coast.SiteCoastBaseLift.cx | merged into GlobalSettingsSite |
| 12-035-survival.site.coast.SiteCoastState.cx | merged into GlobalSettingsSite |
| 12-036-survival.site.coast.SiteCoastPrompt.cx | merged into GlobalSettingsSite |
| 12-037-survival.site.coast.SiteCoastPromptBoat.cx | merged into GlobalSettingsSite |
| 12-038-survival.site.coast.SiteCoastPromptRigLift.cx | merged into GlobalSettingsSite |
| 12-039-survival.site.coast.SiteCoastPromptDrill.cx | merged into GlobalSettingsSite |
| 12-040-survival.site.coast.SiteCoastPromptShaft.cx | merged into GlobalSettingsSite |
| 12-041-survival.site.coast.SiteCoastPromptBaseLift.cx | merged into GlobalSettingsSite |
| 12-042-survival.site.coast.SiteCoastKind.cx | merged into GlobalSettingsSite |
| 12-043-survival.site.coast.SiteCoastModel.cx | merged into GlobalSettingsSite |
| 12-044-survival.site.coast.SiteCoastSign.cx | merged into GlobalSettingsSite |
| 12-045-survival.site.coast.SiteCoastSignBase.cx | merged into GlobalSettingsSite |
| 12-046-survival.site.coast.SiteCoastSceneBlast.cx | renamed to SurvivalScene*, merged into GlobalSettingsSurvival (SiteCoastSceneBlastNear) |
| 12-047-survival.site.coast.SiteCoastSceneZeppelin.cx | renamed to SurvivalScene*, merged into GlobalSettingsSurvival (SiteCoastSceneZeppelinBelow) |
| 12-048-survival.site.coast.SiteCoastSceneProtest.cx | renamed to SurvivalScene*, merged into GlobalSettingsSurvival (SiteCoastSceneProtestScatter) |
| 12-049-survival.site.coast.SiteCoastSceneCoast.cx | renamed to SurvivalScene*, merged into GlobalSettingsSurvival (SiteCoastSceneCoastView) |
| 12-050-survival.site.coast.SiteCoastScene.cx | renamed to SurvivalScene*, merged into GlobalSettingsSurvival (SiteCoastSceneMarina) |
| 12-051-survival.site.coast.SiteCoastSceneBoat.cx | renamed to SurvivalScene*, merged into GlobalSettingsSurvival (SiteCoastSceneBoatRide) |
| 12-052-survival.site.coast.SiteCoastSceneRig.cx | renamed to SurvivalScene*, merged into GlobalSettingsSurvival (SiteCoastSceneRigView) |
| 12-053-survival.site.coast.SiteCoastSceneDrill.cx | renamed to SurvivalScene*, merged into GlobalSettingsSurvival (SiteCoastSceneDrillLog) |
| 12-054-survival.site.coast.SiteCoastSceneSecretBase.cx | renamed to SurvivalScene*, merged into GlobalSettingsSurvival (SiteCoastSceneSecretBaseView) |
| 12-055-survival.site.coast.SiteCoastSceneLenin.cx | renamed to SurvivalScene*, merged into GlobalSettingsSurvival (SiteCoastSceneLeninView, SiteCoastSceneLeninFight) |
| 12-056-survival.site.coast.SiteCoastScenePlay.cx | renamed to SurvivalScene*, merged into GlobalSettingsSurvival (SiteCoastScenePlayThrough) |
| 12-057-survival.site.farm.SiteFarmMin.cx | merged into GlobalSettingsSite |
| 12-058-survival.site.farm.SiteFarmMax.cx | merged into GlobalSettingsSite |
| 12-059-survival.site.farm.SiteFarmDoor.cx | merged into GlobalSettingsSite |
| 12-060-survival.site.farm.SiteFarmShaft.cx | merged into GlobalSettingsSite |
| 12-061-survival.site.farm.SiteFarmTank.cx | merged into GlobalSettingsSite |
| 12-062-survival.site.farm.SiteFarmVat.cx | merged into GlobalSettingsSite |
| 12-063-survival.site.farm.SiteFarmSpawn.cx | localized to SiteFarmUpdateFon (SiteFarmSpawnMax) |
| 12-064-survival.site.hall.SiteHall.cx | merged into GlobalSettingsSite |
| 12-065-survival.site.hall.SiteHallModel.cx | merged into GlobalSettingsSite |
| 12-066-survival.site.hall.SiteHallModelHall.cx | merged into GlobalSettingsSite |
| 12-067-survival.site.hall.SiteHallModelWolf.cx | merged into GlobalSettingsSite |
| 12-068-survival.site.hall.SiteHallMarble.cx | merged into GlobalSettingsSite |
| 12-069-survival.site.hall.SiteHallGranite.cx | merged into GlobalSettingsSite |
| 12-070-survival.site.hall.SiteHallBronze.cx | localized to InvasionRallyHallPartsFon (SiteHallBronzeR, SiteHallBronzeG, SiteHallBronzeB) |
| 12-071-survival.site.hall.SiteHallSceneHall.cx | renamed to SurvivalScene*, merged into GlobalSettingsSurvival (SiteHallSceneHallView, SiteHallSceneHallStatue) |
| 12-072-survival.site.under.SiteUnderGeneratorConstants.cx | merged into GlobalSettingsSite; localized to SiteUnderGeneratorResetFon (SiteUnderGeneratorHealth) |
| 12-073-survival.site.under.SiteUnderGeneratorSpawn.cx | localized to SiteUnderGeneratorUpdateFon (SiteUnderGeneratorSpawnMax) |
| 12-074-survival.site.under.SiteUnderStationBand.cx | localized to SiteUnderBuildFon (SiteUnderStationBandR, SiteUnderStationBandG, SiteUnderStationBandB) |
| 13-01-survival.SurvivalScene.cx | merged into GlobalSettingsSurvival |
| 13-02-survival.SurvivalSceneFinisher.cx | merged into GlobalSettingsSurvival |
| 13-03-survival.SurvivalSceneGliderNo.cx | merged into GlobalSettingsSurvival |
| 13-04-survival.SurvivalSceneGlider.cx | merged into GlobalSettingsSurvival |
| 13-05-survival.SurvivalSceneWall.cx | merged into GlobalSettingsSurvival |
| 13-06-survival.SurvivalSceneGirl.cx | merged into GlobalSettingsSurvival |
| 13-07-survival.SurvivalSceneGirlBoss.cx | merged into GlobalSettingsSurvival |
| 13-08-survival.SurvivalScenePan.cx | merged into GlobalSettingsSurvival |
| 13-09-survival.SurvivalSceneZombie.cx | merged into GlobalSettingsSurvival |
| 13-10-survival.SurvivalSceneCompanion.cx | merged into GlobalSettingsSurvival |
| 13-11-survival.SurvivalSceneNight.cx | merged into GlobalSettingsSurvival |
| 13-12-survival.SurvivalSceneFinisherLate.cx | merged into GlobalSettingsSurvival |
| 13-13-survival.SurvivalSceneMelee.cx | merged into GlobalSettingsSurvival |
| 13-14-survival.SurvivalSceneBase.cx | merged into GlobalSettingsSurvival |
| 13-15-survival.SurvivalSceneBus.cx | merged into GlobalSettingsSurvival |
| 13-16-survival.SurvivalSceneMetro.cx | merged into GlobalSettingsSurvival |
| 13-17-survival.SurvivalSceneClue.cx | merged into GlobalSettingsSurvival |
| 13-18-survival.SurvivalSceneSlide.cx | merged into GlobalSettingsSurvival |
| 13-19-survival.SurvivalSceneStation.cx | merged into GlobalSettingsSurvival |
| 13-20-survival.SurvivalSceneGenerator.cx | merged into GlobalSettingsSurvival |
| 13-21-survival.SurvivalSceneFarm.cx | merged into GlobalSettingsSurvival |
| 13-22-survival.SurvivalSceneTower.cx | merged into GlobalSettingsSurvival |
| 13-23-survival.SurvivalSceneInvasion.cx | merged into GlobalSettingsSurvival |
| 13-24-survival.SurvivalSceneMole.cx | merged into GlobalSettingsSurvival |
| 13-25-survival.SurvivalTrail.cx | deleted, unused (SurvivalTrailSteps) |
| 13-51-survival.SurvivalSayTable.cx | merged into GlobalSettingsSurvival |
