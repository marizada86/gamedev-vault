---
title: "RaycastResult"
tags:
  - roblox
  - roblox/api/datatype
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/datatypes/RaycastResult.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/datatypes/RaycastResult.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/datatypes/RaycastResult
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c34b453b6c73ad8b94a61406cae71b669fc16300e6decdb460971fcd7aebb65b
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# RaycastResult

Stores results from a raycast operation.

- **Kind:** datatype

## Description

The [`Datatype.RaycastResult`](RaycastResult.md) data type stores the result of a successful
raycasting operation performed by [`Class.WorldRoot:Raycast()`](../classes/WorldRoot.md). It contains the
properties listed below.

This object should not be confused with the similarly-named
[`Datatype.RaycastParams`](RaycastParams.md) which is used to perform a raycast.

## Properties

### RaycastResult.Distance

The distance between the ray origin and the intersection point.

The distance between the ray origin and the intersection point.

- **Type:** `number`

### RaycastResult.Instance

The [`Class.BasePart`](../classes/BasePart.md) or [`Class.Terrain`](../classes/Terrain.md) cell that the ray intersected.

The [`Class.BasePart`](../classes/BasePart.md) or [`Class.Terrain`](../classes/Terrain.md) cell that the ray intersected.

- **Type:** `BasePart`

### RaycastResult.Material

The [`Enum.Material`](../enums/Material.md) at the intersection point.

The [`Enum.Material`](../enums/Material.md) at the intersection point. For normal parts this is
the [`Class.BasePart.Material`](../classes/BasePart.md); for [`Class.Terrain`](../classes/Terrain.md) this can vary depending
on terrain data.

- **Type:** `Material`

### RaycastResult.Position

The world space point at which the intersection occurred.

The world space point at which the intersection occurred, usually a point
directly on the surface of the [`Class.BasePart`](../classes/BasePart.md) or [`Class.Terrain`](../classes/Terrain.md) cell.

- **Type:** `Vector3`

### RaycastResult.Normal

The normal vector of the intersected face.

The normal vector of the intersected face.

- **Type:** `Vector3`
