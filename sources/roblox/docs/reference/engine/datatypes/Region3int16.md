---
title: "Region3int16"
tags:
  - roblox
  - roblox/api/datatype
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/datatypes/Region3int16.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/datatypes/Region3int16.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/datatypes/Region3int16
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 60087fcee55a486890ce6fa6230ce66c17ed80f6738eaeec84e405dbab38a81a
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Region3int16

Represents a Region3 stored as two boundaries as opposed to position and size
components.

- **Kind:** datatype

## Description

Not to be confused with [`Datatype.Region3`](Region3.md), a separate class that fulfills a
different purpose.

The [`Datatype.Region3int16`](Region3int16.md) data type represents a volume in 3D space similar
to an **axis-aligned rectangular prism**. It uses two [`Datatype.Vector3int16`](Vector3int16.md)
to store the volume's bounds in the `Min` and `Max` properties. It is
constructed using `Region3int16.new(Min, Max)`, given the two
[`Datatype.Vector3int16`](Vector3int16.md) bounds. This data type features no functions or
operations.

#### Calculating Center and Size

This data type differs from [`Datatype.Region3`](Region3.md) in that it stores its bounds
directly, rather than through a center and size combination. Nonetheless, it
is possible to calculate these dimensions using `Min` and `Max`:

```lua
local region = Region3int16.new(Vector3int16.new(0, 0, -3), Vector3int16.new(4, 4, 4))
local size = region.Max - region.Min
local center = (region.Max + region.Min) / 2
```

#### Conversion to Region3

The following function can be used to convert a Region3int16 into a similar
[`Datatype.Region3`](Region3.md). It does this by converting the `Min` and `Max` properties,
which are Vector3int16, into [`Datatype.Vector3`](Vector3.md) used with
[`Datatype.Region3.new()`](Region3.md).

```lua
local function Region3int16toRegion3(region16)
	return Region3.new(
		Vector3.new(region16.Min.X, region16.Min.Y, region16.Min.Z),
		Vector3.new(region16.Max.X, region16.Max.Y, region16.Max.Z)
	)
end
```

See also:

- [`Datatype.Region3`](Region3.md), a similar data type

## Constructors

### Region3int16.new

Returns a new Region3int16 from the provided boundaries.

Returns a new Region3int16 from the provided boundaries.

- **Code samples:** datatype-Region3int16-new

**Parameters**

- `min` (`Vector3int16`, default `Vector3int16.new(0, 0, 0)`) — The lower bound of the region.
- `max` (`Vector3int16`, default `Vector3int16.new(0, 0, 0)`) — The upper bound of the region.

## Properties

### Region3int16.Min

The lower bound of the [`Datatype.Region3int16`](Region3int16.md).

The lower bound of the [`Datatype.Region3int16`](Region3int16.md), as passed to
[`Datatype.Region3int16.new()`](Region3int16.md).

- **Type:** `Vector3int16`

### Region3int16.Max

The upper bound of the [`Datatype.Region3int16`](Region3int16.md).

The upper bound of the [`Datatype.Region3int16`](Region3int16.md), as passed to
[`Datatype.Region3int16.new()`](Region3int16.md).

- **Type:** `Vector3int16`
