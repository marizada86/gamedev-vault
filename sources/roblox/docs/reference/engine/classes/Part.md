---
title: "Part"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Part.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Part.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Part
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 70fc6f58f93cf7f296bc81accc6c9f21df33e49d0cff29cb6b648854459ddbf8
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Part

A common type of [`Class.BasePart`](BasePart.md) that comes in different primitive shapes.

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** FormFactorPart
- **Code samples:** using-a-script-to-create-a-part
- **Descendants:** FlagStand, Platform, Seat, SkateboardPlatform, SpawnLocation

## Description

The Part object is a type of [`Class.BasePart`](BasePart.md). It comes in five different
primitive shapes: Ball, Block, Cylinder, Wedge, and CornerWedge.

## Properties

### Part.Shape

Sets the overall shape of the object.

The Shape property sets the overall shape of the object to one of a
predetermined list of built-in shapes.

The [`Enum.PartType`](../enums/PartType.md) enum controls the shape value, and has five possible
shapes:

| Shape/Value | Description                             |
| ----------- | --------------------------------------- |
| Ball        | A spherical shape.                      |
| Block       | A block shape.                          |
| Cylinder    | A cylinder shape.                       |
| Wedge       | A wedge shape with a slope on one side. |
| CornerWedge | A wedge shape with slopes on two sides. |

[`Class.MeshPart`](MeshPart.md) and [solid modeling](../../../parts/solid-modeling.md)
can be used to obtain completely custom part shapes.

Collisions between balls, blocks, and wedges, and corner wedges are exact,
whereas collisions between terrain, cylinders, TriangleMeshes, and other
geometry types are approximations. This means that the ball shape can be
useful to create stable colliders for car wheels.

- **Type:** `PartType`
- **Tags:** NotReplicated
- **Code samples:** using-a-script-to-create-a-part
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Part
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Basic
