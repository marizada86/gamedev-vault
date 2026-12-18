---
title: "SphereHandleAdornment"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/SphereHandleAdornment.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/SphereHandleAdornment.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/SphereHandleAdornment
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4810c9f059243b8f1f325c2cc25f1496c1cb80276eb1bb4c91936202c166615f
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SphereHandleAdornment

A sphere-shaped handle that can be adorned to a [`Class.BasePart`](BasePart.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** HandleAdornment

## Description

`SphereHandleAdornment` is a sphere-shaped handle that can be adorned to a
[`Class.BasePart`](BasePart.md). If parented to a player's [`Class.PlayerGui`](PlayerGui.md) or the
[`Class.CoreGui`](CoreGui.md), handles can listen to input events for purposes such as
making dragger tools.

## Properties

### SphereHandleAdornment.DoubleSided

Determines whether to render both faces of polygons in the adornment.

This property determines whether to render both faces of polygons in the
adornment.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI

### SphereHandleAdornment.Radius

Radius of the sphere adornment.

The radius of the sphere adornment in studs.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI

### SphereHandleAdornment.Shading

Determines how the sphere adornment is shaded and whether it draws through
geometry that would otherwise occlude it.

`Shading` selects the material and render pass used to draw the sphere,
via [`Enum.AdornShading`](../enums/AdornShading.md). It defaults to [`Enum.AdornShading.Default`](../enums/AdornShading.md), which
draws the sphere unlit and occluded by scene geometry like an ordinary
world object.

[`Enum.AdornShading.Shaded`](../enums/AdornShading.md) and [`Enum.AdornShading.XRayShaded`](../enums/AdornShading.md) light the
sphere with the scene's lighting instead of drawing it unlit, while
[`Enum.AdornShading.XRay`](../enums/AdornShading.md) and [`Enum.AdornShading.XRayShaded`](../enums/AdornShading.md) draw the
sphere through geometry that would otherwise occlude it.
[`Enum.AdornShading.AlwaysOnTop`](../enums/AdornShading.md) draws the sphere on top of everything else
with no depth testing.

The legacy [`Class.HandleAdornment.AlwaysOnTop`](HandleAdornment.md) property only takes effect
while `Shading` is [`Enum.AdornShading.Default`](../enums/AdornShading.md); any other `Shading` value
determines the render pass on its own.

- **Type:** `AdornShading`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI
