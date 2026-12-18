---
title: "FaceInstance"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/FaceInstance.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/FaceInstance.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/FaceInstance
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 56bd00e96ead46ef59bccb7f4988b1ea7d3500867e86f81913c821f5b43b1d15
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# FaceInstance

An abstract class from which the [`Class.Decal`](Decal.md) and [`Class.Texture`](Texture.md) classes
inherit.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, NotBrowsable
- **Descendants:** Decal

## Description

[`Class.FaceInstance`](FaceInstance.md) is an abstract class from which the [`Class.Decal`](Decal.md) and
[`Class.Texture`](Texture.md) classes inherit.

## Properties

### FaceInstance.Face

Sets which face of the parent [`Class.BasePart`](BasePart.md) the object appears on.

Sets which face of the parent [`Class.BasePart`](BasePart.md) the object appears on.

- **Type:** `NormalId`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
