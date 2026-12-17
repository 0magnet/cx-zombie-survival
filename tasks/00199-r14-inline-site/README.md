# 00199 R14: inline functions with one or two uses, system site

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R14, inline functions with one or two uses. See docs/rules/RULES.md.
- Plan step: 2 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R14`
- Count: 40 (line numbers count without the `// task` comments)

## Fix

Write the function into its callers and delete it. Delete this folder and the `// task 00199` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `base.cx:190` `zombiesBaseSpawn`: 1 use(s), inline
- `base.cx:209` `soldierCandidatesFind`: 1 use(s), inline
- `base.cx:246` `soldierThink`: 1 use(s), inline
- `base.cx:353` `soldierHurt`: 1 use(s), inline
- `base.cx:366` `soldierSay`: 1 use(s), inline
- `base.cx:432` `soldierParts`: 1 use(s), inline
- `base.cx:73` `sandbagsAdd`: 2 use(s), inline
- `base.cx:79` `tentAdd`: 2 use(s), inline
- `clues.cx:131` `interactV4`: 1 use(s), inline
- `clues.cx:210` `stationEnter`: 1 use(s), inline
- `clues.cx:232` `stationLeave`: 1 use(s), inline
- `clues.cx:261` `foodSay`: 1 use(s), inline
- `clues.cx:47` `clueSay`: 1 use(s), inline
- `clues.cx:62` `clueNear`: 1 use(s), inline
- `clues.cx:73` `clueRead`: 1 use(s), inline
- `coast.cx:412` `boatParts`: 1 use(s), inline
- `coast.cx:429` `leninParts`: 1 use(s), inline
- `coast.cx:554` `boatMount`: 2 use(s), inline
- `coast.cx:575` `boatLeave`: 1 use(s), inline
- `coast.cx:603` `boatBlocked`: 1 use(s), inline
- `coast.cx:677` `coastInteract`: 2 use(s), inline
- `coast.cx:786` `storyEnd`: 1 use(s), inline
- `coast.cx:795` `companionsFound`: 1 use(s), inline
- `coast.cx:807` `coastPromptText`: 1 use(s), inline
- `coast.cx:888` `hudSendV6`: 1 use(s), inline
- `coast.cx:903` `sceneSetupV6`: 1 use(s), inline
- `coast.cx:977` `sceneUpdateV6`: 1 use(s), inline
- `farm.cx:126` `farmTanksLeft`: 2 use(s), inline
- `farm.cx:203` `farmTankInReach`: 1 use(s), inline
- `farm.cx:224` `farmTankShot`: 1 use(s), inline
- `farm.cx:244` `farmTankDamage`: 2 use(s), inline
- `farm.cx:301` `farmShaftNear`: 1 use(s), inline
- `farm.cx:309` `farmShaftUse`: 1 use(s), inline
- `hall.cx:209` `hallFlamesParts`: 1 use(s), inline
- `hall.cx:222` `hallRankParts`: 1 use(s), inline
- `hall.cx:27` `hallColumnParts`: 2 use(s), inline
- `hall.cx:65` `hallStatueParts`: 1 use(s), inline
- `under.cx:147` `zombiesUnderSpawn`: 1 use(s), inline
- `under.cx:198` `generatorInReach`: 2 use(s), inline
- `under.cx:209` `generatorDamage`: 2 use(s), inline
