# 00187 R13: global (singleton) data apart from area (instance) data, with load, unload, save and load, system site

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R13, global (singleton) data apart from area (instance) data, with load, unload, save and load. See docs/rules/RULES.md.
- Plan step: 4 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R13`
- Count: 29 (line numbers count without the `// task` comments)

## Fix

Classify the global as G or A (docs/rules/NAMING.md) and move it into SurvivalStateGlobal or SurvivalStateArea; add area load and unload and state save and load. Delete this folder and the `// task 00187` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `base.cx:205` `soldierCandidates`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `base.cx:206` `soldierCandidateCount`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `base.cx:207` `soldierCandidateWait`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `base.cx:50` `soldiers`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `base.cx:51` `soldierCount`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `base.cx:52` `soldierLineWait`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `base.cx:53` `soldierLineLast`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `base.cx:58` `soldierLines`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `clues.cx:17` `clueFound`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `clues.cx:18` `clueX`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `clues.cx:19` `clueY`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `clues.cx:20` `clueZ`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `clues.cx:21` `cluesFound`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `clues.cx:22` `tremorDone`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `clues.cx:260` `foodNames`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `clues.cx:267` `foodNext`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `clues.cx:28` `manholeWait`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `coast.cx:131` `story`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `coast.cx:147` `boat`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `coast.cx:23` `storyLines`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `coast.cx:32` `leninLines`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `coast.cx:38` `goalLines`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `farm.cx:35` `farm`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `farm.cx:36` `farmTankHp`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `farm.cx:37` `farmTankX`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `farm.cx:38` `farmTankZ`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `farm.cx:39` `farmVatX`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `farm.cx:40` `farmVatZ`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `under.cx:24` `generator`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
