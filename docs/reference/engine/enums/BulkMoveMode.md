---
title: "BulkMoveMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/BulkMoveMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/BulkMoveMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/BulkMoveMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a53aa2e8cf5c0c15c6bacd199e2943b7f237e7a346397604c6572c4e12471652
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# BulkMoveMode

Determines the set of property changed events that fire when parts are moved
by [`Class.WorldRoot:BulkMoveTo()`](../classes/WorldRoot.md).

- **Kind:** enum

## Description

Determines which property [`Changed`](../classes/Object.md) events fire when
[`Class.WorldRoot:BulkMoveTo()`](../classes/WorldRoot.md) repositions parts. Passing
[`Enum.BulkMoveMode.FireCFrameChanged`](BulkMoveMode.md) instead of
[`Enum.BulkMoveMode.FireAllEvents`](BulkMoveMode.md) reduces per-part event overhead by
suppressing [`Position`](../classes/BasePart.md),
[`Orientation`](../classes/BasePart.md), and
[`Rotation`](../classes/BasePart.md) changed signals while still firing the
[`CFrame`](../classes/BasePart.md) changed signal. The default value of the
`eventMode` parameter in [`Class.WorldRoot:BulkMoveTo()`](../classes/WorldRoot.md) is
[`Enum.BulkMoveMode.FireAllEvents`](BulkMoveMode.md).

## Items

- **FireAllEvents** (value 0) — Every property changed event fires for each moved part, including [`CFrame`](../classes/BasePart.md), [`Position`](../classes/BasePart.md), [`Orientation`](../classes/BasePart.md), and [`Rotation`](../classes/BasePart.md).
- **FireCFrameChanged** (value 1) — Only the [`CFrame`](../classes/BasePart.md) property changed event fires for each moved part; [`Position`](../classes/BasePart.md), [`Orientation`](../classes/BasePart.md), and [`Rotation`](../classes/BasePart.md) changed events are suppressed.
