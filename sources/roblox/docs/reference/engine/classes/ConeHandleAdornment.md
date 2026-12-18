---
title: "ConeHandleAdornment"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ConeHandleAdornment.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ConeHandleAdornment.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ConeHandleAdornment
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: fdb9be8504c3adc79f9f65081ca21a9de682df1159512f25b16e2de4e17ddc19
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ConeHandleAdornment

A cone-shaped handle that can be adorned to a [`Class.BasePart`](BasePart.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** HandleAdornment

## Description

`ConeHandleAdornment` is a cone-shaped handle that can be adorned to a
[`Class.BasePart`](BasePart.md). If parented to a player's [`Class.PlayerGui`](PlayerGui.md) or the
[`Class.CoreGui`](CoreGui.md), handles can listen to input events for purposes such as
making dragger tools.

## Properties

### ConeHandleAdornment.DoubleSided

Determines whether to render both faces of polygons in the adornment.

This property determines whether to render both faces of polygons in the
adornment.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI

### ConeHandleAdornment.Height

Height of the cone adornment.

The height of the cone adornment in studs.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI

### ConeHandleAdornment.Hollow

Determines whether the cone is drawn as a hollow shell rather than a
solid, capped cone.

When `Hollow` is `true`, the cone is drawn as an open shell without its
base cap; when `false`, the default, it is drawn as a solid, capped cone.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI

### ConeHandleAdornment.Radius

Radius of the cone adornment.

The radius of the cone adornment in studs.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI

### ConeHandleAdornment.Shading

Determines how the cone adornment is shaded and whether it draws through
geometry that would otherwise occlude it.

Selects the material and render pass used to draw the cone via
[`Enum.AdornShading`](../enums/AdornShading.md). Defaults to [`Default`](../enums/AdornShading.md), which draws
the cone unlit and occluded by scene geometry.

[`Shaded`](../enums/AdornShading.md) and [`XRayShaded`](../enums/AdornShading.md) light the
cone with the scene's lighting. [`XRay`](../enums/AdornShading.md) and
[`XRayShaded`](../enums/AdornShading.md) draw through occluding geometry.
[`AlwaysOnTop`](../enums/AdornShading.md) draws on top of everything with no depth
testing.

The legacy [`Class.HandleAdornment.AlwaysOnTop`](HandleAdornment.md) property only applies while
`Shading` is [`Default`](../enums/AdornShading.md); any other value controls the
render pass on its own.

- **Type:** `AdornShading`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI
