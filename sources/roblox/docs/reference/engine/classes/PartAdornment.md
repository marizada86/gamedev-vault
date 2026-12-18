---
title: "PartAdornment"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/PartAdornment.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/PartAdornment.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/PartAdornment
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a2b8b8996dbe73af955b72539a7c402d87ce9d99b49cdb935fadc5a3e511ea56
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PartAdornment

An abstract class for GUI elements that are adorned to (displayed as attached
to) objects deriving from [`Class.BasePart`](BasePart.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** GuiBase3d
- **Tags:** NotCreatable
- **Descendants:** HandlesBase, SurfaceSelection

## Description

An abstract class for GUI elements that are adorned to (displayed as attached
to) objects deriving from [`Class.BasePart`](BasePart.md).

## Properties

### PartAdornment.Adornee

Sets the object to adorn to.

Sets the object to adorn to.

- **Type:** `BasePart`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI
