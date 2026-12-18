---
title: "FACSDataLod"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/FACSDataLod.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/FACSDataLod.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/FACSDataLod
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9e4306c207ec5cb7ef10f722ddf9eeac892a92a37ac1f6c0fef91a21b9dccd9c
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# FACSDataLod

Specifies the level of detail for FACS blendshape data transmitted by the face
tracking system.

- **Kind:** enum

## Description

`FACSDataLod` controls how many FACS (Facial Action Coding System) blendshape
weights the face tracking system transmits and processes. Higher LOD numbers
transmit fewer controls, reducing network and CPU cost at the expense of
facial animation fidelity. The active LOD is selected automatically at runtime
based on performance.

## Items

- **LOD0** (value 0) — Full-fidelity FACS data transmitting all 50 blendshape controls.
- **LOD1** (value 1) — Reduced FACS data transmitting 6 blendshape controls: JawDrop, RightEyeClosed, LeftEyeClosed, RightLipCornerPuller, LeftLipCornerPuller, and Pucker.
- **LODCount** (value 2) — Sentinel value equal to the total number of FACSDataLod levels; not a valid LOD to assign.
