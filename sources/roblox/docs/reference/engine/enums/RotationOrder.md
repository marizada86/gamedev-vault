---
title: "RotationOrder"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/RotationOrder.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/RotationOrder.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/RotationOrder
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 913832af983105b90d39fe0ec314806e86f1a7a90ddc9bb44cccfcac8a2123a7
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# RotationOrder

The order of rotation axes used for Euler angles encoding of rotations.

- **Kind:** enum

## Description

Euler angles encode a rotation in 3D space via a sequence of three rotations
along the X, Y, and Z axes. The `RotationOrder` enum specifies the order in
which the engine performs these rotations.

To help visualize the many rotation orders, you can test them manually in
Studio with the [Rotate](../../../parts#rotate) tool or by inserting
[`Library.task.wait()`](../libraries/task.md) statements between individual rotations of a cube with a
unique face:

```lua
local cube = Instance.new("Part")
cube.Shape = Enum.PartType.Block
local rx, ry, rz = math.rad(90), math.rad(90), math.rad(90)

task.wait(5)
cube.CFrame *= CFrame.fromEulerAngles(rx, 0, 0)  -- X
task.wait(5)
cube.CFrame *= CFrame.fromEulerAngles(0, ry, 0)  -- Y
task.wait(5)
cube.CFrame *= CFrame.fromEulerAngles(0, 0, rz)  -- Z
```

An equivalent operation is:

```lua
local cube = Instance.new("Part")
cube.Shape = Enum.PartType.Block
local rx, ry, rz = math.rad(90), math.rad(90), math.rad(90)

cube.CFrame = CFrame.fromEulerAngles(rx, ry, rz, Enum.RotationOrder.XYZ)
```

## Items

- **XYZ** (value 0) — X, Y, Z order.
- **XZY** (value 1) — X, Z, Y order.
- **YZX** (value 2) — Y, Z, X order.
- **YXZ** (value 3) — Y, X, Z order.
- **ZXY** (value 4) — Z, X, Y order.
- **ZYX** (value 5) — Z, Y, X order.
