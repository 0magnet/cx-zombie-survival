# 00129 R05: verbs named <System>[<Object>]<Verb>Fof|Fon, system invasion

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R05, verbs named <System>[<Object>]<Verb>Fof|Fon. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R05`
- Count: 53 (line numbers count without the `// task` comments)

## Fix

Rename each verb to <System>[<Object>]<Verb>Fof|Fon with the owning system of docs/rules/NAMING.md, and move it to that system's package. Delete this folder and the `// task 00129` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `invasion.cx:1048` `invadersBake`: verb lacks system prefix Invasion
- `invasion.cx:1345` `trooperParts`: verb lacks system prefix Invasion
- `invasion.cx:1361` `trooperDraw`: verb lacks system prefix Invasion
- `invasion.cx:1391` `trooperFarDraw`: verb lacks system prefix Invasion
- `invasion.cx:1409` `moleDraw`: verb lacks system prefix Invasion
- `invasion.cx:1430` `moleFarDraw`: verb lacks system prefix Invasion
- `invasion.cx:1439` `zeppelinDraw`: verb lacks system prefix Invasion
- `invasion.cx:1459` `emblemDraw`: verb lacks system prefix Invasion
- `invasion.cx:1480` `starFlatDraw`: verb lacks system prefix Invasion
- `invasion.cx:1494` `moleAt`: verb lacks system prefix Invasion
- `invasion.cx:1507` `zeppelinAt`: verb lacks system prefix Invasion
- `invasion.cx:165` `invasionReset`: verb lacks system prefix Invasion
- `invasion.cx:194` `invasionBuild`: verb lacks system prefix Invasion
- `invasion.cx:200` `invasionUpdate`: verb lacks system prefix Invasion
- `invasion.cx:376` `troopersActive`: verb lacks system prefix Invasion
- `invasion.cx:389` `trooperSlot`: verb lacks system prefix Invasion
- `invasion.cx:402` `trooperAdd`: verb lacks system prefix Invasion
- `invasion.cx:414` `troopersUpdate`: verb lacks system prefix Invasion
- `invasion.cx:466` `trooperThink`: verb lacks system prefix Invasion
- `invasion.cx:593` `trooperDamage`: verb lacks system prefix Invasion
- `invasion.cx:629` `molesUpdate`: verb lacks system prefix Invasion
- `invasion.cx:646` `moleUpdate`: verb lacks system prefix Invasion
- `invasion.cx:771` `moleDamage`: verb lacks system prefix Invasion
- `invasion.cx:799` `zeppelinsUpdate`: verb lacks system prefix Invasion
- `invasion.cx:848` `bombsUpdate`: verb lacks system prefix Invasion
- `invasion.cx:876` `invasionBlast`: verb lacks system prefix Invasion
- `invasion.cx:966` `invasionDraw`: verb lacks system prefix Invasion
- `rally.cx:102` `hammerSickleDraw`: verb lacks system prefix Invasion
- `rally.cx:128` `wolfHeadDraw`: verb lacks system prefix Invasion
- `rally.cx:156` `wolfInsigniaDraw`: verb lacks system prefix Invasion
- `rally.cx:174` `bannerParts`: verb lacks system prefix Invasion
- `rally.cx:236` `bannerStyleSet`: verb lacks system prefix Invasion
- `rally.cx:244` `bannerMastParts`: verb lacks system prefix Invasion
- `rally.cx:259` `facadeBannerParts`: verb lacks system prefix Invasion
- `rally.cx:269` `brazierParts`: verb lacks system prefix Invasion
- `rally.cx:282` `torchPostParts`: verb lacks system prefix Invasion
- `rally.cx:290` `flameParts`: verb lacks system prefix Invasion
- `rally.cx:311` `brownShirtParts`: verb lacks system prefix Invasion
- `rally.cx:380` `rallyBake`: verb lacks system prefix Invasion
- `rally.cx:412` `rallyBakeStep`: verb lacks system prefix Invasion
- `rally.cx:59` `emblemPlace`: verb lacks system prefix Invasion
- `rally.cx:705` `rallyOuterAngle`: verb lacks system prefix Invasion
- `rally.cx:712` `rallyCrowdDraw`: verb lacks system prefix Invasion
- `rally.cx:737` `streetDressingParts`: verb lacks system prefix Invasion
- `rally.cx:76` `emblemBox`: verb lacks system prefix Invasion
- `rally.cx:794` `rallyBuild`: verb lacks system prefix Invasion
- `rally.cx:819` `rallyReset`: verb lacks system prefix Invasion
- `rally.cx:837` `rallyUpdate`: verb lacks system prefix Invasion
- `rally.cx:867` `rallyDraw`: verb lacks system prefix Invasion
- `rally.cx:86` `emblemBar`: verb lacks system prefix Invasion
- `rally.cx:91` `emblemDisc`: verb lacks system prefix Invasion
- `rally.cx:922` `rallyMarcherFight`: verb lacks system prefix Invasion
- `rally.cx:937` `rallyMarchersUpdate`: verb lacks system prefix Invasion
