---
title: "InputType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/InputType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/InputType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/InputType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2b047c11e8cd4357ecf93d3e4c6d46a1498971907f0f1667abb1be5286806ba5
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# InputType

The InputType Enum controls the SurfaceInputs of [`Class.Part`](../classes/Part.md).

- **Kind:** enum
- **Deprecated:** This enum is deprecated as it is used by deprecated methods. It should not be
used in new work.

## Description

The InputType Enum controls the SurfaceInputs of [`Class.Part`](../classes/Part.md). Several
parameters here are left-overs from 2005, before Roblox was a multiplayer
game, and are used by [`Class.Part.BackSurfaceInput`](../classes/Part.md),
[`Class.Part.BottomSurfaceInput`](../classes/Part.md), [`Class.Part.FrontSurfaceInput`](../classes/Part.md),
[`Class.Part.LeftSurfaceInput`](../classes/Part.md), [`Class.Part.RightSurfaceInput`](../classes/Part.md),
[`Class.Part.TopSurfaceInput`](../classes/Part.md).

## Items

- **NoInput** (value 0) — Behaves like a weld and does nothing.
- **Constant** (value 12) — Rotate at a constant velocity of [`Class.BasePart`](../classes/BasePart.md) `ParamB`.
- **Sin** (value 13) — Rotate at a velocity of: `ParamA * math.sin(workspace.DistributedGameTime * ParamB)`, where [`Class.BasePart`](../classes/BasePart.md) `ParamA` determines the maximum speed at which the part spins, and [`Class.BasePart`](../classes/BasePart.md) `ParamB` determines how frequently it changes direction.
