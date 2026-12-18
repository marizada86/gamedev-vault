---
title: "BuoyancySensor"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/BuoyancySensor.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/BuoyancySensor.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/BuoyancySensor
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 32b711867cbdd8c187b2051bee91eb53d37e7f47b00a49e652fdeca2cff85f88
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# BuoyancySensor

A [`Class.SensorBase`](SensorBase.md) that outputs data about how its [`Class.BasePart`](BasePart.md) is
interacting with [`Class.Terrain`](Terrain.md) water.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** SensorBase

## Description

A [`Class.SensorBase`](SensorBase.md) that outputs data about how its [`Class.BasePart`](BasePart.md) is
interacting with [`Class.Terrain`](Terrain.md) water, allowing you to determine if the part
is or is not in water.

## Properties

### BuoyancySensor.FullySubmerged

True when the entirety of the [`Class.BasePart`](BasePart.md) is submerged in
[`Class.Terrain`](Terrain.md) water with at least one voxel of water above it.

This property is true when the entirety of the [`Class.BasePart`](BasePart.md) is
submerged in [`Class.Terrain`](Terrain.md) water with at least one voxel of water above
it.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Output
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
- **simulationAccess:** true

### BuoyancySensor.TouchingSurface

True when any position on the [`Class.BasePart`](BasePart.md) is touching [`Class.Terrain`](Terrain.md)
water.

This property is true when any position on the [`Class.BasePart`](BasePart.md) is
touching [`Class.Terrain`](Terrain.md) water. The detection measurements are not exact
and may use the bounding box of the part instead of its exact geometry.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Output
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
- **simulationAccess:** true
