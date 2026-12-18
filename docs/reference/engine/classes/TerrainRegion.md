---
title: "TerrainRegion"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/TerrainRegion.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/TerrainRegion.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/TerrainRegion
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b089fc7067150b1c66240b722e6146b98903cf8e9a819890db31c751e84638c5
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TerrainRegion

An object that stores a chunk of terrain voxel data, produced by
[`Class.Terrain:CopyRegion()`](Terrain.md) and consumed by [`Class.Terrain:PasteRegion()`](Terrain.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

A TerrainRegion is a snapshot of [`Class.Terrain`](Terrain.md) retrieved from the
[`Class.Terrain:CopyRegion()`](Terrain.md) method. Can be later pasted into the Terrain
using [`Class.Terrain:PasteRegion()`](Terrain.md).

## Properties

### TerrainRegion.IsSmooth

The state of this property shows whether or not this [`Class.TerrainRegion`](TerrainRegion.md)
contains _smooth terrain_.

The state of this property shows whether or not this [`Class.TerrainRegion`](TerrainRegion.md)
contains _smooth terrain_.

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated, Deprecated
- **Deprecated:** This item is a deprecated function of a legacy [`Class.Terrain`](Terrain.md) engine that
has been removed. Do not use it for new work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Environment

### TerrainRegion.SizeInCells

The size of this TerrainRegion in cells.

Returns a [`Datatype.Vector3`](../datatypes/Vector3.md) whose components indicate the number of
terrain cells along each axis of the stored region. Each terrain cell
occupies 4 studs in world space, so multiplying by 4 gives the region's
world-space dimensions. The value is set when the region is captured by
[`Class.Terrain:CopyRegion()`](Terrain.md) and cannot be changed afterward.

- **Type:** `Vector3`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Environment

## Methods

### TerrainRegion:ConvertToSmooth

Transforms the TerrainRegion so it can be used with smooth terrain.

Calling this method transforms the TerrainRegion into a
[`Class.TerrainRegion`](TerrainRegion.md) usable for [`Class.Terrain`](Terrain.md). This can only be done
from a plugin, when in edit mode.

The game can't be running, nor can it have a [`Class.NetworkServer`](NetworkServer.md).

- **Tags:** Deprecated
- **Deprecated:** This item is a deprecated function of a legacy [`Class.Terrain`](Terrain.md) engine that
has been removed. Do not use it for new work.
- **security:** PluginSecurity
- **thread_safety:** Unsafe
- **capabilities:** Environment

**Returns**

- `()`
