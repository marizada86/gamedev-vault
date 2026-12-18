---
title: "SurfaceSelection"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/SurfaceSelection.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/SurfaceSelection.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/SurfaceSelection
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 70123eb304f50360df9b439555785f2d4ce9c17312ddcae08c2e41eda3e4a662
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SurfaceSelection

Highlights a face of a surface in a configurable color.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** PartAdornment

## Description

A `SurfaceSelection` highlights a particular face
([`TargetSurface`](SurfaceSelection.md)) of its
[`Adornee`](PartAdornment.md). The highlight's color is configurable
using the [`Color3`](GuiBase3d.md) property.

The `SurfaceSelection` object is typically used by [`Class.Plugin`](Plugin.md) when the
user is selecting the face of a [`Class.BasePart`](BasePart.md).

## Properties

### SurfaceSelection.TargetSurface

Sets which side the SurfaceSelection will appear on, on the adorned
[`Class.BasePart`](BasePart.md).

Sets which side the SurfaceSelection will appear on, on the adorned
[`Class.BasePart`](BasePart.md).

- **Type:** `NormalId`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI
