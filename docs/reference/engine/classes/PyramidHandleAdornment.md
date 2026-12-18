---
title: "PyramidHandleAdornment"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/PyramidHandleAdornment.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/PyramidHandleAdornment.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/PyramidHandleAdornment
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7ccaeb2fd5c3bf4de7291407dff9f23fd2d1405d0d4a2cb1a7f13e83aa0730bc
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PyramidHandleAdornment

A pyramid-shaped handle that can be adorned to a [`Class.BasePart`](BasePart.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** HandleAdornment

## Description

`PyramidHandleAdornment` is a pyramid-shaped handle that can be adorned to a
[`Class.BasePart`](BasePart.md). If parented to a player's [`Class.PlayerGui`](PlayerGui.md) or the
[`Class.CoreGui`](CoreGui.md), handles can listen to input events for purposes such as
making dragger tools.

## Properties

### PyramidHandleAdornment.DoubleSided

Determines whether to render both faces of polygons in the adornment.

This property determines whether to render both faces of polygons in the
adornment.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI

### PyramidHandleAdornment.Height

Height of the pyramid adornment.

The height of the pyramid adornment in studs.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI

### PyramidHandleAdornment.Shading

The [`Enum.AdornShading`](../enums/AdornShading.md) mode that controls shading and whether the pyramid
draws through occluding geometry.

An [`Enum.AdornShading`](../enums/AdornShading.md) value that selects the material and render pass
used to draw the pyramid. Defaults to [`Default`](../enums/AdornShading.md), which
draws the pyramid unlit and occluded by scene geometry like an ordinary
world object.

[`Shaded`](../enums/AdornShading.md) and [`XRayShaded`](../enums/AdornShading.md) light the
pyramid with the scene's lighting instead of drawing it unlit, while
[`XRay`](../enums/AdornShading.md) and [`XRayShaded`](../enums/AdornShading.md) draw the
pyramid through geometry that would otherwise occlude it.
[`AlwaysOnTop`](../enums/AdornShading.md) draws the pyramid on top of everything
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

### PyramidHandleAdornment.Sides

Number of sides for the pyramid adornment.

The number of sides for the pyramid adornment. Default is `4`, minimum is
`3`, and maximum is `32`.

- **Type:** `int`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI

### PyramidHandleAdornment.Size

Size of the pyramid adornment's base.

The size of the pyramid adornment's base in studs.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI
