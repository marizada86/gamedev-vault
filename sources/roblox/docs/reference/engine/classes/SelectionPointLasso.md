---
title: "SelectionPointLasso"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/SelectionPointLasso.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/SelectionPointLasso.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/SelectionPointLasso
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4f94c6c7770e1865e309730c55ecfc2da6d3d6d289da3800eaf1d850f5e4c81e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SelectionPointLasso

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** SelectionLasso
- **Tags:** Deprecated
- **Deprecated:** The SelectionPointLasso class is deprecated. It should not be used for new
work.

## Description

A 3D GUI object which displays a lasso between the defined Humanoid and a
given Vector3 point.

## Properties

### SelectionPointLasso.Point

Sets the Vector3 target of the lasso object.

Sets the Vector3 target of the lasso object.

- **Type:** `Vector3`
- **Deprecated:** SelectionPartLasso has been deprecated. Developers are advised to use the
[`Class.Beam`](Beam.md) object instead.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI
