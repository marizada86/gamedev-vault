---
title: "Axes"
tags:
  - roblox
  - roblox/api/datatype
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/datatypes/Axes.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/datatypes/Axes.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/datatypes/Axes
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 77ac0f4a165878db92d9f6ea97a9ded2c04a3de44b0b242f8625eeeaef4feeb2
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Axes

The `Axes` data type is for the [`Class.ArcHandles`](../classes/ArcHandles.md) class to control which
rotation axes are currently enabled.

- **Kind:** datatype

## Description

The [`Datatype.Axes`](Axes.md) data type contains a set of enabled 3D axes, represented
as a bitmask. It is used by the [`Class.ArcHandles`](../classes/ArcHandles.md) class through its
[`Axes`](../classes/ArcHandles.md) property to control which rotation arc handles
are visible.

[`Datatype.Axes`](Axes.md) exposes three axis properties (`X`, `Y`, `Z`) and six face
properties (`Top`, `Bottom`, `Left`, `Right`, `Front`, `Back`). Because faces
map to their corresponding axis, face pairs always share the same value: `Top`
and `Bottom` both reflect the Y axis, `Left` and `Right` both reflect the X
axis, and `Front` and `Back` both reflect the Z axis.

```lua
-- Enable arc handles for the X and Y axes only
local arcHandles = Instance.new("ArcHandles")
arcHandles.Axes = Axes.new(Enum.Axis.X, Enum.Axis.Y)
```

Like most data types on Roblox, the [`Datatype.Axes`](Axes.md) data type is immutable:
you cannot assign to its properties once created.

## Constructors

### Axes.new

Creates a new Axes using list of axes and/or faces. NormalIds (faces) are
converted to the corresponding axes.

Creates a new [`Datatype.Axes`](Axes.md) from up to 6 [`Enum.Axis`](../enums/Axis.md) or [`Enum.NormalId`](../enums/NormalId.md)
values. Each [`Enum.NormalId`](../enums/NormalId.md) is converted to its corresponding axis (for
example, [`Enum.NormalId.Top`](../enums/NormalId.md) and [`Enum.NormalId.Bottom`](../enums/NormalId.md) both enable the Y
axis). Calling `Axes.new()` with no arguments returns an Axes with all
properties set to `false`.

```lua
-- Using Enum.Axis values
local axes = Axes.new(Enum.Axis.X, Enum.Axis.Z)
print(axes.X) -- true
print(axes.Y) -- false

-- Using Enum.NormalId values (converted to axes)
local axes2 = Axes.new(Enum.NormalId.Top, Enum.NormalId.Right)
print(axes2.Y) -- true (Top -> Y axis)
print(axes2.X) -- true (Right -> X axis)
```

**Parameters**

- `axes` (`Tuple`) — Any combination of [`Enum.Axis`](../enums/Axis.md) and/or [`Enum.NormalId`](../enums/NormalId.md) values (up to 6) specifying which axes to enable.

## Properties

### Axes.X

Whether the X axis is enabled.

Whether the X axis is enabled. Defaults to `false` when constructed via
`Axes.new()` with no arguments. This property is equivalent to both `Left`
and `Right`, which also reflect the X axis state.

- **Type:** `bool`

### Axes.Y

Whether the Y axis is enabled.

Whether the Y axis is enabled. Defaults to `false` when constructed via
`Axes.new()` with no arguments. This property is equivalent to both `Top`
and `Bottom`, which also reflect the Y axis state.

- **Type:** `bool`

### Axes.Z

Whether the Z axis is enabled.

Whether the Z axis is enabled. Defaults to `false` when constructed via
`Axes.new()` with no arguments. This property is equivalent to both
`Front` and `Back`, which also reflect the Z axis state.

- **Type:** `bool`

### Axes.Top

Whether the top face is included.

Whether the top face is included. This corresponds to the positive Y
direction ([`Enum.NormalId.Top`](../enums/NormalId.md)) and is always equal to the `Y` property.
Defaults to `false`.

- **Type:** `bool`

### Axes.Bottom

Whether the bottom face is included.

Whether the bottom face is included. This corresponds to the negative Y
direction ([`Enum.NormalId.Bottom`](../enums/NormalId.md)) and is always equal to the `Y`
property. Defaults to `false`.

- **Type:** `bool`

### Axes.Left

Whether the left face is included.

Whether the left face is included. This corresponds to the negative X
direction ([`Enum.NormalId.Left`](../enums/NormalId.md)) and is always equal to the `X` property.
Defaults to `false`.

- **Type:** `bool`

### Axes.Right

Whether the right face is included.

Whether the right face is included. This corresponds to the positive X
direction ([`Enum.NormalId.Right`](../enums/NormalId.md)) and is always equal to the `X` property.
Defaults to `false`.

- **Type:** `bool`

### Axes.Back

Whether the back face is included.

Whether the back face is included. This corresponds to the positive Z
direction ([`Enum.NormalId.Back`](../enums/NormalId.md)) and is always equal to the `Z` property.
Defaults to `false`.

- **Type:** `bool`

### Axes.Front

Whether the front face is included.

Whether the front face is included. This corresponds to the negative Z
direction ([`Enum.NormalId.Front`](../enums/NormalId.md)) and is always equal to the `Z` property.
Defaults to `false`.

- **Type:** `bool`
