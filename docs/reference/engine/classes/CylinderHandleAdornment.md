---
title: "CylinderHandleAdornment"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/CylinderHandleAdornment.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/CylinderHandleAdornment.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/CylinderHandleAdornment
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1dba05a525afbbd14cb9014ecfaa7e7190ff660de699d17b0ebef905be9e7df3
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CylinderHandleAdornment

A cylinder-shaped handle that can be adorned to a [`Class.BasePart`](BasePart.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** HandleAdornment

## Description

`CylinderHandleAdornment` is a cylinder-shaped handle that can be adorned to a
[`Class.BasePart`](BasePart.md). If parented to a player's [`Class.PlayerGui`](PlayerGui.md) or the
[`Class.CoreGui`](CoreGui.md), handles can listen to input events for purposes such as
making dragger tools.

## Properties

### CylinderHandleAdornment.Angle

Angle of the cylinder handle as in a "pie slice" sector.

The angle of the cylinder handle as in a "pie slice" sector. For example,
if set to `90`, a quarter cylinder will render instead of a full cylinder.
This property can be combined with
[`InnerRadius`](CylinderHandleAdornment.md) to render a sector
of a hollow cylinder.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI

### CylinderHandleAdornment.DoubleSided

Determines whether to render both faces of polygons in the adornment.

This property determines whether to render both faces of polygons in the
adornment.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI

### CylinderHandleAdornment.Height

Height of the cylinder adornment.

The height of the cylinder adornment in studs.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI

### CylinderHandleAdornment.InnerRadius

Inner radius with which to render a hollow cylinder.

The inner radius with which to render a hollow cylinder, in studs. For
example, if [`Radius`](CylinderHandleAdornment.md) is `2` and
`InnerRadius` is `1`, the adornment will be a hollow cylinder with a "wall
thickness" of 1 stud. This property can be combined with
[`Angle`](CylinderHandleAdornment.md) to render a sector of a hollow
cylinder.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI

### CylinderHandleAdornment.Radius

Radius of the cylinder adornment.

The radius of the cylinder adornment in studs.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI

### CylinderHandleAdornment.Shading

Determines how the cylinder adornment is shaded and whether it draws
through geometry that would otherwise occlude it.

`Shading` selects the material and render pass used to draw the cylinder,
using a value of the [`Enum.AdornShading`](../enums/AdornShading.md) enum. It defaults to
[`Default`](../enums/AdornShading.md), which draws the cylinder unlit and occluded
by scene geometry like an ordinary world object.

[`Shaded`](../enums/AdornShading.md) and [`XRayShaded`](../enums/AdornShading.md) light the
cylinder with the scene's lighting instead of drawing it unlit, while
[`XRay`](../enums/AdornShading.md) and [`XRayShaded`](../enums/AdornShading.md) draw the
cylinder through geometry that would otherwise occlude it.
[`AlwaysOnTop`](../enums/AdornShading.md) draws the cylinder on top of everything
else with no depth testing.

The legacy [`Class.HandleAdornment.AlwaysOnTop`](HandleAdornment.md) property only takes effect
while `Shading` is [`Default`](../enums/AdornShading.md); any other `Shading` value
determines the render pass on its own.

- **Type:** `AdornShading`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI
