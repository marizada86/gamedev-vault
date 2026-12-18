---
title: "PointLight"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/PointLight.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/PointLight.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/PointLight
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0cc08894eda527c05871a19a6e54d37c347da89673087e9bed65a36a60433a2c
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PointLight

A light source that emits illumination from a single point.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Light
- **Code samples:** pointlight

## Description

A PointLight is a light source that emits illumination from a single point.
Light is emitted spherically based on the [`Class.PointLight.Range`](PointLight.md) of the
PointLight.

In order for a PointLight to provide illumination, it must be the direct child
of a [`Class.BasePart`](BasePart.md) or [`Class.Attachment`](Attachment.md) (the part or attachment itself
must be a descendant of the [`Class.Workspace`](Workspace.md)).

If a PointLight is parented to a part, then the light will emanate from the
part's [`Class.BasePart.Position`](BasePart.md). If a PointLight is parented to an
attachment, then the light will emanate from the attachment's
[`Class.Attachment.WorldPosition`](Attachment.md).

For more light types, see the **see also** section.

#### See Also

- [`Class.SurfaceLight`](SurfaceLight.md)
- [`Class.SpotLight`](SpotLight.md)

## Properties

### PointLight.Range

The size of the area that the PointLight will illuminate.

The size of the area that the PointLight will illuminate.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
