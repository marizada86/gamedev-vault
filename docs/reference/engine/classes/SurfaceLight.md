---
title: "SurfaceLight"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/SurfaceLight.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/SurfaceLight.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/SurfaceLight
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c166eacde63d3f8f529ecd9098211294af74362b71912a2c3608b36a27efbe29
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SurfaceLight

A light source that emits illumination of a specified color and brightness
from a face for a specified range.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Light
- **Code samples:** surfacelight

## Description

A SurfaceLight is a light source that emits illumination of a specified
[`Class.Light.Color`](Light.md) and [`Class.Light.Brightness`](Light.md) from a
[`Class.SurfaceLight.Face`](SurfaceLight.md) for a specified [`Class.SurfaceLight.Range`](SurfaceLight.md).

In order for a SurfaceLight to provide illumination, it must be the direct
child of a [`Class.BasePart`](BasePart.md) or [`Class.Attachment`](Attachment.md) (the part or attachment
itself must be a descendant of the Workspace). If a SurfaceLight is parented
to a part, then the light will emanate from the part's selected face(s). If
parented to an attachment SurfaceLight is equivalent to a [`Class.SpotLight`](SpotLight.md).

For more light types, please see the **see also** section.

#### See Also

- [`Class.PointLight`](PointLight.md)
- [`Class.SpotLight`](SpotLight.md)

## Properties

### SurfaceLight.Angle

The angle of which the light is shone from the SurfaceLight.

The angle of which the light is shone from the SurfaceLight.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### SurfaceLight.Face

Sets the side of the parent that the SurfaceLight comes from.

Sets the side of the parent that the SurfaceLight comes from.

- **Type:** `NormalId`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### SurfaceLight.Range

The distance from the SurfaceLight's face that will illuminate.

The distance from the SurfaceLight's face that will illuminate.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
