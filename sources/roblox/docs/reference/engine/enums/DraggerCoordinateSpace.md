---
title: "DraggerCoordinateSpace"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/DraggerCoordinateSpace.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/DraggerCoordinateSpace.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/DraggerCoordinateSpace
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: eb68747b30a0ca578557d960d17cc8e1db18a9e9e84d2f698213f4e3c5e36680
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DraggerCoordinateSpace

Determines the coordinate space used when dragging objects in Studio.

- **Kind:** enum

## Description

Determines the coordinate space in which the Studio dragger moves and orients
selected objects. Used as the type of the
[`Class.DraggerService.DraggerCoordinateSpace`](../classes/DraggerService.md) property, which defaults to
[`Enum.DraggerCoordinateSpace.Object`](DraggerCoordinateSpace.md).

## Items

- **Object** (value 0) — Dragging is performed relative to the object's local coordinate space.
- **World** (value 1) — Dragging is performed relative to the world coordinate space.
