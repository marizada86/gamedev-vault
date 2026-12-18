---
title: "Region3"
tags:
  - roblox
  - roblox/api/datatype
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/datatypes/Region3.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/datatypes/Region3.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/datatypes/Region3
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: bb0576da8d406192688a6b3e1fb7e37bca597840bdaa7e1c0168f615d42e3baa
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Region3

Describes a rectangular volume in 3D space.

- **Kind:** datatype

## Description

The [`Datatype.Region3`](Region3.md) data type describes a volume in 3D space similar to an
**axis-aligned rectangular prism**. It is commonly used with [`Class.Terrain`](../classes/Terrain.md)
functions and functions that detect parts within a volume, such as
[`Class.WorldRoot:FindPartsInRegion3()`](../classes/WorldRoot.md).

The prism's center is accessible using the [`Datatype.Region3.CFrame`](Region3.md) property
and the prism's size is accessible through the [`Datatype.Region3.Size`](Region3.md)
property. Note that the components of this property may be **negative**.

The [`Datatype.Region3:ExpandToGrid()`](Region3.md) method returns a new [`Datatype.Region3`](Region3.md)
whose bounds comply with a provided resolution value. The resulting volume may
be equal to or greater than the original volume, but never smaller.

See also:

- [`Datatype.Region3int16`](Region3int16.md)

## Constructors

### Region3.new

Returns a new [`Datatype.Region3`](Region3.md) using the provided vectors as boundaries.

Returns a new [`Datatype.Region3`](Region3.md) given the [`Datatype.Vector3`](Vector3.md) bounds of
the rectangular prism volume.

Note that the order of the provided bounds matters: by switching them, the
polarity of the size components will switch. It is possible to create a
[`Datatype.Region3`](Region3.md) with a **negative volume**.

- **Code samples:** datatype-Region3-new

**Parameters**

- `min` (`Vector3`, default `Vector3.zero`) — The lower corner of the rectangular volume.
- `max` (`Vector3`, default `Vector3.zero`) — The upper corner of the rectangular volume.

## Properties

### Region3.CFrame

The center location and rotation of the [`Datatype.Region3`](Region3.md).

The [`Datatype.CFrame`](CFrame.md) representing the center position and orientation of
the [`Datatype.Region3`](Region3.md). The position component is the midpoint of the
`min` and `max` vectors passed to [`Datatype.Region3.new()`](Region3.md), computed as
`(min + max) / 2`. Because a [`Datatype.Region3`](Region3.md) is always axis-aligned,
the rotation component of the returned [`Datatype.CFrame`](CFrame.md) is always the
identity (no rotation). This property is read-only.

- **Type:** `CFrame`

### Region3.Size

The 3D size of the [`Datatype.Region3`](Region3.md).

The size of the [`Datatype.Region3`](Region3.md) as a [`Datatype.Vector3`](Vector3.md), equal to
`max - min` from the constructor arguments. Individual components may be
**negative** if the corresponding component of `min` is greater than `max`
in the call to [`Datatype.Region3.new()`](Region3.md). This property is read-only.

- **Type:** `Vector3`

## Methods

### Region3:ExpandToGrid

Expands the [`Datatype.Region3`](Region3.md) to fit a grid based on the provided
resolution.

Expands the [`Datatype.Region3`](Region3.md) based on the provided resolution and
returns the expanded [`Datatype.Region3`](Region3.md) aligned to the [`Class.Terrain`](../classes/Terrain.md)
voxel grid.

**Parameters**

- `resolution` (`number`) — The grid resolution to align the region bounds to, in studs. Must be a positive number.

**Returns**

- `Region3` — A new Region3 whose minimum bounds are floored and maximum bounds are ceiled to the nearest multiple of `resolution`.
