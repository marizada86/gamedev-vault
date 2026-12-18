---
title: "Limb"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/Limb.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/Limb.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/Limb
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5b263106cb32c37bd9336b580df3cb591bc87607b8950edb84e6e729bf4f4e93
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Limb

Describes which limb a particular Instance belongs to (assuming the Instance
is part of a Humanoid).

- **Kind:** enum

## Description

Describes which limb a particular Instance belongs to (assuming the Instance
is part of a Humanoid). Passing an Instance to the Humanoid:GetLimb() function
will return the Limb for the Instance.

## Items

- **Head** (value 0) — If the limb is a part of the Humanoid's Head.
- **Torso** (value 1) — If the limb is a part of the Humanoid's Torso. This includes UpperTorso and LowerTorso for R15 rigs.
- **LeftArm** (value 2) — If the limb is a part of the Humanoid's Left Arm. This includes UpperLeftArm, LowerLeftArm, and LeftHand for R15 rigs.
- **RightArm** (value 3) — If the limb is a part of the Humanoid's Right Arm. This includes UpperRightArm, LowerRightArm and RightHand for R15 rigs.
- **LeftLeg** (value 4) — If the limb is a part of the Humanoid's Left Leg. This includes UpperLeftLeg, LowerLeftLeg and LeftFoot for R15 rigs.
- **RightLeg** (value 5) — If the limb is a part of the Humanoid's Right Leg. This includes UpperRightLeg, LowerRightLeg, and RightFoot for R15 rigs.
- **Unknown** (value 6) — If a part is not a limb (e.g. running the [`Class.Humanoid:GetLimb()`](../classes/Humanoid.md) function and passing it an accessory which is a sibling of the Humanoid will return this value).
