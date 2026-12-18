---
title: "PathfindingModifier"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/PathfindingModifier.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/PathfindingModifier.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/PathfindingModifier
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e3f2a6eb0f74f4d923579250b8822a445c933d638b3faabdcfe53047add458db
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PathfindingModifier

Modifiers used to represent space that has a higher or lower cost to be
traversed when creating paths using [`Class.PathfindingService`](PathfindingService.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

Pathfinding modifiers can be used to represent space that has a higher or
lower cost to be traversed. You can include pathfinding modifiers in the
[`Class.PathfindingService:CreatePath()`](PathfindingService.md) parameters and compute smarter paths
across various materials or around defined regions. See
[Pathfinding](../../../characters/pathfinding.md#pathfinding-modifiers) for
details.

## Properties

### PathfindingModifier.Label

The name of the navigation area inside or on top of the parts enclosed by
the modifier.

The name of the navigation area inside or on top of the parts enclosed by
the modifier.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### PathfindingModifier.PassThrough

Determines if the parts enclosed by the modifier are traversable, even if
they would normally be collided with.

Determines if the parts enclosed by the modifier are traversable, even if
they would normally be collided with.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
