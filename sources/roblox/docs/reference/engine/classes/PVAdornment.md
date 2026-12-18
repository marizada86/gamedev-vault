---
title: "PVAdornment"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/PVAdornment.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/PVAdornment.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/PVAdornment
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: cd8eeabab669242bb7c8e7bd323840197ac2e5ec796500c1afb07c21d8ee5388
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PVAdornment

An abstract class of which the inheritors can be adorned to objects of the
[`Class.PVInstance`](PVInstance.md) class.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** GuiBase3d
- **Tags:** NotCreatable
- **Descendants:** HandleAdornment, SelectionSphere

## Description

The [`Class.PVAdornment`](PVAdornment.md) class is an abstract class of which the inheritors can
be adorned to objects of the [`Class.PVInstance`](PVInstance.md) class.

## Properties

### PVAdornment.Adornee

The [`Class.PVInstance`](PVInstance.md) which this [`Class.PVAdornment`](PVAdornment.md) is attached to.

The [`Class.PVInstance`](PVInstance.md) which this [`Class.PVAdornment`](PVAdornment.md) is attached to. An
adornment will stay positioned and rotated relative to its adornee, even
if the adornee moves.

- **Type:** `PVInstance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI
