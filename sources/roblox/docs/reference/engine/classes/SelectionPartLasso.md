---
title: "SelectionPartLasso"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/SelectionPartLasso.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/SelectionPartLasso.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/SelectionPartLasso
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 98db9bc675a34eaccd0c6b3c82db80b30817b8a626caf8f4b94e6e2700937f2a
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SelectionPartLasso

An instance used to display a "lasso" between a [`Class.Humanoid`](Humanoid.md) Torso and a
[`Class.BasePart`](BasePart.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** SelectionLasso
- **Tags:** Deprecated
- **Deprecated:** SelectionPartLasso has been deprecated. Developers are advised to use the
[`Class.Beam`](Beam.md) object instead.

## Description

An instance used to display a "lasso" between a [`Class.Humanoid`](Humanoid.md) Torso and a
[`Class.BasePart`](BasePart.md). It should be noted that the [`Class.GuiBase3d.Transparency`](GuiBase3d.md)
property doesn't currently work.

## Properties

### SelectionPartLasso.Part

Sets the target of the lasso object.

Sets the target of the lasso object.

- **Type:** `BasePart`
- **Deprecated:** SelectionPartLasso has been deprecated. Developers are advised to use the
[`Class.Beam`](Beam.md) object instead.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI
