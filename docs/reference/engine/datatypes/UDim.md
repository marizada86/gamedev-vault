---
title: "UDim"
tags:
  - roblox
  - roblox/api/datatype
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/datatypes/UDim.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/datatypes/UDim.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/datatypes/UDim
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7c0524201f1d88ca3e3c79c46f9864570035df9bd21fd67e39025f0063eea615
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# UDim

Represents a one-dimensional value with two components, a relative scale and
an absolute offset.

- **Kind:** datatype

## Description

The [`Datatype.UDim`](UDim.md) data type represents a one-dimensional value with two
components: a relative scale and an absolute offset in logical pixels. At
evaluation time, the engine computes the final pixel value as
`Scale * referenceMeasurement + Offset`, where the reference measurement is
typically the size of a parent [`Class.GuiObject`](../classes/GuiObject.md) along the corresponding axis.

UDim values appear individually in properties such as
[`Class.UICorner.CornerRadius`](../classes/UICorner.md), [`Class.UIPadding.PaddingTop`](../classes/UIPadding.md), and
[`Class.UIStroke.Thickness`](../classes/UIStroke.md), or paired as a [`Datatype.UDim2`](UDim2.md) for
two-dimensional sizing and positioning.

## Constructors

### UDim.new

Returns a [`Datatype.UDim`](UDim.md) from the given components.

Returns a new [`Datatype.UDim`](UDim.md) from the given `Scale` and `Offset`
components. Both parameters are optional and default to `0` when omitted;
calling `UDim.new()` with no arguments produces a UDim equivalent to
`UDim.new(0, 0)`.

- **Code samples:** datatype-UDim-new

**Parameters**

- `Scale` (`number`, default `0`) — The relative scale component, expressed as a fraction of the reference measurement (for example, `0.5` for 50% of the parent size along the corresponding axis).
- `Offset` (`number`, default `0`) — The absolute pixel offset added after the scale is applied. Stored as an integer.

## Properties

### UDim.Scale

The relative scale component of the [`Datatype.UDim`](UDim.md).

The relative scale component of the [`Datatype.UDim`](UDim.md), expressed as a
fraction of a reference measurement (typically the corresponding axis of a
parent [`Class.GuiObject`](../classes/GuiObject.md)). A value of `1` represents the full reference
measurement, `0.5` represents half, and `0` means the scale contributes
nothing to the resolved pixel value. Defaults to `0` when not specified in
the constructor. This property is read-only.

- **Type:** `number`
- **Code samples:** datatype-UDim-Scale

### UDim.Offset

The absolute offset component of the [`Datatype.UDim`](UDim.md).

The absolute offset component of the [`Datatype.UDim`](UDim.md) in pixels. This value
is added to the resolved scale portion (`Scale * referenceMeasurement`) to
produce the final pixel measurement. The offset is stored as an integer.
Defaults to `0` when not specified in the constructor. This property is
read-only.

- **Type:** `number`
- **Code samples:** datatype-UDim-Offset

## Math operations

### +

Produces a [`Datatype.UDim`](UDim.md) representing the sum of the two [`Datatype.UDim`](UDim.md)
values.

Produces a [`Datatype.UDim`](UDim.md) whose `Scale` is the sum of the two operands'
scales and whose `Offset` is the sum of their offsets. Each component is
added independently: `UDim.new(a.Scale + b.Scale, a.Offset + b.Offset)`.

- **Code samples:** datatype-UDim-Add
- **operation:** +
- **type_a:** UDim
- **type_b:** UDim
- **return_type:** UDim

### -

Produces a [`Datatype.UDim`](UDim.md) representing the difference between the two
[`Datatype.UDim`](UDim.md) values.

Produces a [`Datatype.UDim`](UDim.md) whose `Scale` is the difference of the two
operands' scales and whose `Offset` is the difference of their offsets.
Each component is subtracted independently:
`UDim.new(a.Scale - b.Scale, a.Offset - b.Offset)`.

- **Code samples:** datatype-UDim-Subtract
- **operation:** -
- **type_a:** UDim
- **type_b:** UDim
- **return_type:** UDim
