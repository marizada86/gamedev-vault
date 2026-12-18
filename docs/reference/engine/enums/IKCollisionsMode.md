---
title: "IKCollisionsMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/IKCollisionsMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/IKCollisionsMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/IKCollisionsMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a7d8fc7ccf742a8dc56ad75a7d1bcf3641ff64a2a9667a6ae0df5ee8f146dc63
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# IKCollisionsMode

Controls which parts in the workspace participate in collision resolution when
[`Class.WorldRoot:IKMoveTo()`](../classes/WorldRoot.md) drives a part toward a target [`Datatype.CFrame`](../datatypes/CFrame.md).

- **Kind:** enum

## Description

Controls which parts in the workspace participate in collision resolution when
[`Class.WorldRoot:IKMoveTo()`](../classes/WorldRoot.md) drives a part toward a target [`Datatype.CFrame`](../datatypes/CFrame.md)
via inverse kinematics.

The three [`Enum.IKCollisionsMode`](IKCollisionsMode.md) values offer a spectrum of collision
fidelity. [`Enum.IKCollisionsMode.NoCollisions`](IKCollisionsMode.md) ignores the rest of the
workspace and moves only the mechanism being dragged (fastest, most
permissive). [`Enum.IKCollisionsMode.OtherMechanismsAnchored`](IKCollisionsMode.md) keeps the dragged
mechanism physically correct against the scene but treats other objects as
immovable anchors. [`Enum.IKCollisionsMode.IncludeContactedMechanisms`](IKCollisionsMode.md) lets the
dragged mechanism push unanchored objects, so the entire contacted set
participates in resolution.

[`Class.WorldRoot:IKMoveTo()`](../classes/WorldRoot.md) defaults to
[`Enum.IKCollisionsMode.OtherMechanismsAnchored`](IKCollisionsMode.md) when no collisions mode is
supplied.

## Items

- **NoCollisions** (value 0) — Only the part and any parts directly joined to it via joints/[`constraints`](../classes/Constraint.md) will be involved in the resolution; everything else in the workspace will be treated as though it doesn't exist.
- **OtherMechanismsAnchored** (value 1) — Only the part and any parts directly joined to it via joints/[`constraints`](../classes/Constraint.md) will be moved during resolution, but they will collide with other objects in the workspace.
- **IncludeContactedMechanisms** (value 2) — The part, any parts directly joined to it via joints/[`constraints`](../classes/Constraint.md), and any parts which it comes into contact with during the solve will be moved during the resolution. That is, the moved parts will be allowed to "push" other unanchored parts in the workspace out of the way in order to get to the target position.
