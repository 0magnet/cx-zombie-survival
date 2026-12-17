# 00081 R01: Fof and Fon suffix on every function and its file, system invasion

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R01, Fof and Fon suffix on every function and its file. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R01`
- Count: 53 (line numbers count without the `// task` comments)

## Fix

Rename each function with the suffix the scan asks for (Fon writes state, draws, prints or calls a Fon; Fof does none of these). Delete this folder and the `// task 00081` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `invasion.cx:1048` `invadersBake`: no suffix, wants Fon
- `invasion.cx:1345` `trooperParts`: no suffix, wants Fon
- `invasion.cx:1361` `trooperDraw`: no suffix, wants Fon
- `invasion.cx:1391` `trooperFarDraw`: no suffix, wants Fon
- `invasion.cx:1409` `moleDraw`: no suffix, wants Fon
- `invasion.cx:1430` `moleFarDraw`: no suffix, wants Fon
- `invasion.cx:1439` `zeppelinDraw`: no suffix, wants Fon
- `invasion.cx:1459` `emblemDraw`: no suffix, wants Fon
- `invasion.cx:1480` `starFlatDraw`: no suffix, wants Fon
- `invasion.cx:1494` `moleAt`: no suffix, wants Fon
- `invasion.cx:1507` `zeppelinAt`: no suffix, wants Fon
- `invasion.cx:165` `invasionReset`: no suffix, wants Fon
- `invasion.cx:194` `invasionBuild`: no suffix, wants Fon
- `invasion.cx:200` `invasionUpdate`: no suffix, wants Fon
- `invasion.cx:376` `troopersActive`: no suffix, wants Fof
- `invasion.cx:389` `trooperSlot`: no suffix, wants Fof
- `invasion.cx:402` `trooperAdd`: no suffix, wants Fon
- `invasion.cx:414` `troopersUpdate`: no suffix, wants Fon
- `invasion.cx:466` `trooperThink`: no suffix, wants Fon
- `invasion.cx:593` `trooperDamage`: no suffix, wants Fon
- `invasion.cx:629` `molesUpdate`: no suffix, wants Fon
- `invasion.cx:646` `moleUpdate`: no suffix, wants Fon
- `invasion.cx:771` `moleDamage`: no suffix, wants Fon
- `invasion.cx:799` `zeppelinsUpdate`: no suffix, wants Fon
- `invasion.cx:848` `bombsUpdate`: no suffix, wants Fon
- `invasion.cx:876` `invasionBlast`: no suffix, wants Fon
- `invasion.cx:966` `invasionDraw`: no suffix, wants Fon
- `rally.cx:102` `hammerSickleDraw`: no suffix, wants Fon
- `rally.cx:128` `wolfHeadDraw`: no suffix, wants Fon
- `rally.cx:156` `wolfInsigniaDraw`: no suffix, wants Fon
- `rally.cx:174` `bannerParts`: no suffix, wants Fon
- `rally.cx:236` `bannerStyleSet`: no suffix, wants Fon
- `rally.cx:244` `bannerMastParts`: no suffix, wants Fon
- `rally.cx:259` `facadeBannerParts`: no suffix, wants Fon
- `rally.cx:269` `brazierParts`: no suffix, wants Fon
- `rally.cx:282` `torchPostParts`: no suffix, wants Fon
- `rally.cx:290` `flameParts`: no suffix, wants Fon
- `rally.cx:311` `brownShirtParts`: no suffix, wants Fon
- `rally.cx:380` `rallyBake`: no suffix, wants Fon
- `rally.cx:412` `rallyBakeStep`: no suffix, wants Fon
- `rally.cx:59` `emblemPlace`: no suffix, wants Fon
- `rally.cx:705` `rallyOuterAngle`: no suffix, wants Fof
- `rally.cx:712` `rallyCrowdDraw`: no suffix, wants Fon
- `rally.cx:737` `streetDressingParts`: no suffix, wants Fon
- `rally.cx:76` `emblemBox`: no suffix, wants Fon
- `rally.cx:794` `rallyBuild`: no suffix, wants Fon
- `rally.cx:819` `rallyReset`: no suffix, wants Fon
- `rally.cx:837` `rallyUpdate`: no suffix, wants Fon
- `rally.cx:867` `rallyDraw`: no suffix, wants Fon
- `rally.cx:86` `emblemBar`: no suffix, wants Fon
- `rally.cx:91` `emblemDisc`: no suffix, wants Fon
- `rally.cx:922` `rallyMarcherFight`: no suffix, wants Fon
- `rally.cx:937` `rallyMarchersUpdate`: no suffix, wants Fon
