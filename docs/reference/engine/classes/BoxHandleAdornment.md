---
title: "BoxHandleAdornment"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/BoxHandleAdornment.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/BoxHandleAdornment.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/BoxHandleAdornment
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: cd1e7cc5f68f564cb239a6a75398603a0408a87b82cdc330b2d06897bd257dbd
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# BoxHandleAdornment

A box-shaped handle that can be adorned to a [`Class.BasePart`](BasePart.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** HandleAdornment

## Description

`BoxHandleAdornment` is a box-shaped handle that can be adorned to a
[`Class.BasePart`](BasePart.md). If parented to a player's [`Class.PlayerGui`](PlayerGui.md) or the
[`Class.CoreGui`](CoreGui.md), handles can listen to input events for purposes such as
making dragger tools.

## Properties

### BoxHandleAdornment.DoubleSided

Determines whether to render both faces of polygons in the adornment.

This property determines whether to render both faces of polygons in the
adornment.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI

### BoxHandleAdornment.Shading

Determines how the box adornment is shaded and whether it draws through
geometry that would otherwise occlude it.

`Shading` selects the material and render pass used to draw the box, using
a value of the [`Enum.AdornShading`](../enums/AdornShading.md) enum. It defaults to
[`Default`](../enums/AdornShading.md), which draws the box unlit and occluded by
scene geometry like an ordinary world object.

[`Shaded`](../enums/AdornShading.md) and [`XRayShaded`](../enums/AdornShading.md) light the
box with the scene's lighting instead of drawing it unlit, while
[`XRay`](../enums/AdornShading.md) and [`XRayShaded`](../enums/AdornShading.md) draw the box
through geometry that would otherwise occlude it.
[`AlwaysOnTop`](../enums/AdornShading.md) draws the box on top of everything else
with no depth testing.

The legacy [`Class.HandleAdornment.AlwaysOnTop`](HandleAdornment.md) property only takes effect
while `Shading` is [`Default`](../enums/AdornShading.md); any other `Shading` value
determines the render pass on its own.

- **Type:** `AdornShading`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI

### BoxHandleAdornment.Size

Size of the adornment.

The size of the adornment in studs.

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI
