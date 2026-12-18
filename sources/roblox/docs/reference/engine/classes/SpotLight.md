---
title: "SpotLight"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/SpotLight.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/SpotLight.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/SpotLight
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5b97e24d8689482f38b6d869ed9e9a2486e44621c751f3c743a0bd5c26de5be9
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SpotLight

A light source that emits light directionally in the shape of a cone with a
spherical base.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Light

## Description

A **Spotlight** emits light of a specified [`Color`](Light.md) and
[`Brightness`](Light.md) in the shape of a cone with a spherical
base. This object is ideal for **directional** light sources like flashlights
and headlights.

[`Range`](SpotLight.md) controls the distance of illumination and
[`Angle`](SpotLight.md) defines the angle of light emission from the
cone's apex as illustrated below.

A spotlight must be a direct child of a [`Class.BasePart`](BasePart.md) or [`Class.Attachment`](Attachment.md)
and will exhibit the following behavior:

- When the spotlight is parented to a [`Class.BasePart`](BasePart.md), the
  [`Face`](SpotLight.md) property determines the face of the part from
  which light emanates.

- Although [`Attachments`](Attachment.md) don't have faces, the
  [`Face`](SpotLight.md) property determines the axis of the attachment
  from which light emanates; **-Z** is front, **+X** is right, **+Y** is top,
  etc.

See also [`Class.SurfaceLight`](SurfaceLight.md) and [`Class.PointLight`](PointLight.md).

## Properties

### SpotLight.Angle

The angle of which the light is shone from the SpotLight.

The angle of which the light is shone from the SpotLight.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### SpotLight.Face

Sets the side of the parent that the SpotLight comes from.

Sets the side of the parent that the SpotLight comes from.

- **Type:** `NormalId`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### SpotLight.Range

The size of the area that the SpotLight will illuminate.

The size of the area that the SpotLight will illuminate.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
