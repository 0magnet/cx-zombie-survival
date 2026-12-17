# 00233 Rule R18: numbered files, import order, no cycles

- Status: open
- Version: v8
- Kind: rule (Synth, 2026-12-16)

## Problem

Synth: "name all files NN-NN, where the first NN is the system number and the second NN is the file within the system. System number is import order. File NN is in order within the system. Cycles banned, between systems/modules and within systems." Written up as R18 in docs/rules/RULES.md, with the scan `scripts/scan.sh v8 R18`.

## Plan

The state moves to system 00 `state` (a state in main reached by the systems is an import cycle). The numbering is done in the split step (step 6). Call cycles found by the scan are in the r18 task folders.
