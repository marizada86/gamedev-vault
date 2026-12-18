---
title: "SelectionLasso"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/SelectionLasso.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/SelectionLasso.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/SelectionLasso
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 95a11faf56607bddc3e9bcf1c3e9bdc14d53583eb475203edac0d77afc2ba26a
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SelectionLasso

Abstract class for [`Class.SelectionPartLasso`](SelectionPartLasso.md) and [`Class.SelectionPartLasso`](SelectionPartLasso.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** GuiBase3d
- **Tags:** NotCreatable
- **Descendants:** SelectionPartLasso, SelectionPointLasso

## Description

The SelectionLasso class is an abstract class of which the inheritors are able
to be attached to an object of the [`Class.Humanoid`](Humanoid.md) class or the
[`Class.BasePart`](BasePart.md) class. They can also be attached to a point in the
tridimensional space indicated by a Vector3 value.

## Properties

### SelectionLasso.Humanoid

The Humanoid that the Lasso belongs to, and will come from.

The Humanoid that the Lasso belongs to, and will come from.

- **Type:** `Humanoid`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI
