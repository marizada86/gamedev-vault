---
title: "CompositeValueCurveType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/CompositeValueCurveType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/CompositeValueCurveType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/CompositeValueCurveType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 57ac86a36eb1052cd86ed53f2c4959edbccf52b5fc05cdb024bcb8091575615c
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CompositeValueCurveType

Describes the type of value animated by a [`Class.CompositeValueCurve`](../classes/CompositeValueCurve.md).

- **Kind:** enum

## Description

Describes the type of value animated by a [`Class.CompositeValueCurve`](../classes/CompositeValueCurve.md).

## Items

- **ColorRGB** (value 0) — The [`Class.CompositeValueCurve`](../classes/CompositeValueCurve.md) will animate children of type [`Class.FloatCurve`](../classes/FloatCurve.md) named `"R"`, `"G"`, and `"B"` to animate the corresponding components of the [`Datatype.Color3`](../datatypes/Color3.md) value returned by the method [`Class.CompositeValueCurve:GetValueAtTime()`](../classes/CompositeValueCurve.md).
- **ColorHSV** (value 1) — The [`Class.CompositeValueCurve`](../classes/CompositeValueCurve.md) will animate children of type [`Class.FloatCurve`](../classes/FloatCurve.md) named `"H"`, `"S"`, and `"V"` to animate hue, saturation, and value of a color that will be converted to RGB before returning a [`Datatype.Color3`](../datatypes/Color3.md) value from the method [`Class.CompositeValueCurve:GetValueAtTime()`](../classes/CompositeValueCurve.md).
- **NumberRange** (value 2) — The [`Class.CompositeValueCurve`](../classes/CompositeValueCurve.md) will animate children of type [`Class.FloatCurve`](../classes/FloatCurve.md) named `"Min"` and `"Max"` to animate the corresponding components of the [`Datatype.NumberRange`](../datatypes/NumberRange.md) value returned by the method [`Class.CompositeValueCurve:GetValueAtTime()`](../classes/CompositeValueCurve.md).
- **Rect** (value 3) — The [`Class.CompositeValueCurve`](../classes/CompositeValueCurve.md) will animate children of type [`Class.FloatCurve`](../classes/FloatCurve.md) named `"MinX"`, `"MaxX"`, `"MinY"`, and `"MaxY"` to animate the corresponding components of the [`Datatype.Rect`](../datatypes/Rect.md) value returned by the method [`Class.CompositeValueCurve:GetValueAtTime()`](../classes/CompositeValueCurve.md).
- **UDim** (value 4) — The [`Class.CompositeValueCurve`](../classes/CompositeValueCurve.md) will animate children of type [`Class.FloatCurve`](../classes/FloatCurve.md) named `"Scale"` and `"Offset"` to animate the corresponding components of the [`Datatype.UDim`](../datatypes/UDim.md) value returned by the method [`Class.CompositeValueCurve:GetValueAtTime()`](../classes/CompositeValueCurve.md).
- **UDim2** (value 5) — The [`Class.CompositeValueCurve`](../classes/CompositeValueCurve.md) will animate children of type [`Class.FloatCurve`](../classes/FloatCurve.md) named `"ScaleX"`, `"OffsetX"`, `"ScaleY"`, and `"OffsetY"` to animate the corresponding components of the [`Datatype.UDim2`](../datatypes/UDim2.md) value returned by the method [`Class.CompositeValueCurve:GetValueAtTime()`](../classes/CompositeValueCurve.md).
- **Vector2** (value 6) — The [`Class.CompositeValueCurve`](../classes/CompositeValueCurve.md) will animate children of type [`Class.FloatCurve`](../classes/FloatCurve.md) named `"X"` and `"Y"` to animate the corresponding components of the [`Datatype.Vector2`](../datatypes/Vector2.md) value returned by the method [`Class.CompositeValueCurve:GetValueAtTime()`](../classes/CompositeValueCurve.md).
- **Vector3** (value 7) — The [`Class.CompositeValueCurve`](../classes/CompositeValueCurve.md) will animate children of type [`Class.FloatCurve`](../classes/FloatCurve.md) named `"X"`, `"Y"`, and `"Z"` to animate the corresponding components of the [`Datatype.Vector3`](../datatypes/Vector3.md) value returned by the method [`Class.CompositeValueCurve:GetValueAtTime()`](../classes/CompositeValueCurve.md).
