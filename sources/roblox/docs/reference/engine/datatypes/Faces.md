---
title: "Faces"
tags:
  - roblox
  - roblox/api/datatype
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/datatypes/Faces.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/datatypes/Faces.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/datatypes/Faces
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 62388897deaaabf74b2b6d0b511412bee7a14f098bf0391c7d0a7fbf0ef4f56e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Faces

A data type containing six booleans, each representing a face of a
[`Class.BasePart`](../classes/BasePart.md).

- **Kind:** datatype

## Description

The [`Datatype.Faces`](Faces.md) data type contains six booleans representing whether a
feature is enabled for each face ([`Enum.NormalId`](../enums/NormalId.md)) of a Part. In other words,
this contains a boolean for each axes (X/Y/Z) in both directions
(positive/negative). The [`Class.Handles`](../classes/Handles.md) object uses this data type to enable
whether a direction has a visible handle on a Part's face.

```lua
local handles = Instance.new("Handles")
handles.Faces = Faces.new(Enum.NormalId.Front, Enum.NormalId.Left)
```

Like most data types on Roblox, the `Faces` data type is immutable and you
cannot assign to its properties once created.

## Constructors

### Faces.new

Returns a `Faces` with the corresponding face of each passed
[`Enum.NormalId`](../enums/NormalId.md) as `true`.

Creates a new `Faces` given some number of [`Enum.NormalId`](../enums/NormalId.md) as arguments.
Each [`Enum.NormalId`](../enums/NormalId.md) provided indicates the property of the same name in
the new `Faces` will be `true`.

- The [`Library.table.unpack()`](../libraries/table.md) function can be used to unpack a table of
  NormalId to be included.
- Passing values that are not a [`Enum.NormalId`](../enums/NormalId.md) will do nothing; they are
  ignored silently.

**Parameters**

- `normalIds...` (`Tuple`) — Any number of [`Enum.NormalId`](../enums/NormalId.md) values indicating which faces to enable in the new `Faces`.

## Properties

### Faces.Top

Whether the top face is included.

Whether the top face (positive **Y** direction, corresponding to
[`Enum.NormalId.Top`](../enums/NormalId.md)) is included in this [`Datatype.Faces`](Faces.md) value. Defaults
to `false` when [`Enum.NormalId.Top`](../enums/NormalId.md) is not passed to the
[`Datatype.Faces.new()`](Faces.md) constructor.

- **Type:** `bool`

### Faces.Bottom

Whether the bottom face is included.

Whether the bottom face (negative **Y** direction, corresponding to
[`Enum.NormalId.Bottom`](../enums/NormalId.md)) is included in this [`Datatype.Faces`](Faces.md) value.
Defaults to `false` when [`Enum.NormalId.Bottom`](../enums/NormalId.md) is not passed to the
[`Datatype.Faces.new()`](Faces.md) constructor.

- **Type:** `bool`

### Faces.Left

Whether the left face is included.

Whether the left face (negative **X** direction, corresponding to
[`Enum.NormalId.Left`](../enums/NormalId.md)) is included in this [`Datatype.Faces`](Faces.md) value. Defaults
to `false` when [`Enum.NormalId.Left`](../enums/NormalId.md) is not passed to the
[`Datatype.Faces.new()`](Faces.md) constructor.

- **Type:** `bool`

### Faces.Right

Whether the right face is included.

Whether the right face (positive **X** direction, corresponding to
[`Enum.NormalId.Right`](../enums/NormalId.md)) is included in this [`Datatype.Faces`](Faces.md) value.
Defaults to `false` when [`Enum.NormalId.Right`](../enums/NormalId.md) is not passed to the
[`Datatype.Faces.new()`](Faces.md) constructor.

- **Type:** `bool`

### Faces.Back

Whether the back face is included.

Whether the back face (positive **Z** direction, corresponding to
[`Enum.NormalId.Back`](../enums/NormalId.md)) is included in this [`Datatype.Faces`](Faces.md) value. Defaults
to `false` when [`Enum.NormalId.Back`](../enums/NormalId.md) is not passed to the
[`Datatype.Faces.new()`](Faces.md) constructor.

- **Type:** `bool`

### Faces.Front

Whether the front face is included.

Whether the front face (negative **Z** direction, corresponding to
[`Enum.NormalId.Front`](../enums/NormalId.md)) is included in this [`Datatype.Faces`](Faces.md) value.
Defaults to `false` when [`Enum.NormalId.Front`](../enums/NormalId.md) is not passed to the
[`Datatype.Faces.new()`](Faces.md) constructor.

- **Type:** `bool`
