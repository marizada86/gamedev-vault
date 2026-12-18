---
title: "Path2DControlPoint"
tags:
  - roblox
  - roblox/api/datatype
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/datatypes/Path2DControlPoint.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/datatypes/Path2DControlPoint.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/datatypes/Path2DControlPoint
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 95cff641f37fb02f89e918cbef1193ba36c4388686f59de63c1aa0c3d0f373f8
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Path2DControlPoint

Stores the info for a single control point used with the [`Class.Path2D`](../classes/Path2D.md)
instance.

- **Kind:** datatype

## Description

The `Path2DControlPoint` data type represents a single control point used with
the [`Class.Path2D`](../classes/Path2D.md) instance.

## Constructors

### Path2DControlPoint.new

Returns an empty [`Datatype.Path2DControlPoint`](Path2DControlPoint.md).

Returns an empty [`Datatype.Path2DControlPoint`](Path2DControlPoint.md).

### Path2DControlPoint.new

Returns a [`Datatype.Path2DControlPoint`](Path2DControlPoint.md) with only the position set.

Returns a [`Datatype.Path2DControlPoint`](Path2DControlPoint.md) with the position set. This
constructor will set the tangents to default [`Datatype.UDim2`](UDim2.md) values.

**Parameters**

- `Position` (`UDim2`) — The [`Datatype.UDim2`](UDim2.md) position of the control point.

### Path2DControlPoint.new

Returns a [`Datatype.Path2DControlPoint`](Path2DControlPoint.md) with the position, left tangent,
and right tangent set.

Returns a [`Datatype.Path2DControlPoint`](Path2DControlPoint.md) with the position, left tangent,
and right tangent set.

**Parameters**

- `Position` (`UDim2`) — The [`Datatype.UDim2`](UDim2.md) position of the control point.
- `Left Tangent` (`UDim2`) — The [`Datatype.UDim2`](UDim2.md) left tangent of the control point.
- `Right Tangent` (`UDim2`) — The [`Datatype.UDim2`](UDim2.md) right tangent of the control point.

## Properties

### Path2DControlPoint.Position

The position of the [`Datatype.Path2DControlPoint`](Path2DControlPoint.md).

The position of the [`Datatype.Path2DControlPoint`](Path2DControlPoint.md) relative to the path's
container.

- **Type:** `UDim2`

### Path2DControlPoint.LeftTangent

The left tangent of the [`Datatype.Path2DControlPoint`](Path2DControlPoint.md).

The left tangent of the [`Datatype.Path2DControlPoint`](Path2DControlPoint.md).

- **Type:** `UDim2`

### Path2DControlPoint.RightTangent

The right tangent of the [`Datatype.Path2DControlPoint`](Path2DControlPoint.md).

The right tangent of the [`Datatype.Path2DControlPoint`](Path2DControlPoint.md).

- **Type:** `UDim2`
