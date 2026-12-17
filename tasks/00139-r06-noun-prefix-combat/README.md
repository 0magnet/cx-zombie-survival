# 00139 R06: nouns named <System>[<Object>]<Noun>, system combat

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R06, nouns named <System>[<Object>]<Noun>. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R06`
- Count: 18 (line numbers count without the `// task` comments)

## Fix

Rename each noun to <System>[<Object>]<Noun> with its owning system, and move it to that system's package. Delete this folder and the `// task 00139` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `combat.cx:12` `FinisherHead`: const lacks system prefix Combat
- `combat.cx:13` `FinisherHeart`: const lacks system prefix Combat
- `combat.cx:14` `FinisherArm`: const lacks system prefix Combat
- `combat.cx:15` `FinisherStomp`: const lacks system prefix Combat
- `combat.cx:16` `FinisherJaw`: const lacks system prefix Combat
- `combat.cx:17` `FinisherCount`: const lacks system prefix Combat
- `combat.cx:19` `ParticleMax`: const lacks system prefix Combat
- `combat.cx:21` `Particle`: type lacks system prefix Combat
- `combat.cx:39` `particles`: var lacks system prefix Combat
- `combat.cx:3` `SwingPunch`: const lacks system prefix Combat
- `combat.cx:40` `particleNext`: var lacks system prefix Combat
- `combat.cx:45` `particleLive`: var lacks system prefix Combat
- `combat.cx:46` `particleLast`: var lacks system prefix Combat
- `combat.cx:4` `SwingKick`: const lacks system prefix Combat
- `combat.cx:5` `SwingKnife`: const lacks system prefix Combat
- `combat.cx:6` `SwingAxe`: const lacks system prefix Combat
- `combat.cx:7` `SwingShot`: const lacks system prefix Combat
- `combat.cx:8` `SwingSlideKick`: const lacks system prefix Combat
