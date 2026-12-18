---
title: "CageType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/CageType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/CageType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/CageType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7a4f818f50f13dfc06582b6ea4f2dc78c6a6d56e55d4ab0255b916d6cd538b10
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CageType

Specifies which cage surface — inner or outer — to read or write on a
[`Class.BaseWrap`](../classes/BaseWrap.md) object.

- **Kind:** enum

## Description

Specifies which cage surface to target when calling cage-mesh methods on a
[`Class.BaseWrap`](../classes/BaseWrap.md) object such as `GetVertices()`, `GetFaces()`, `GetUVs()`, and
`ModifyVertices()`.

A [`Class.WrapLayer`](../classes/WrapLayer.md) carries two cage meshes: an inner cage that fits against
the surface beneath it (the avatar body or an underlying accessory) and an
outer cage that defines the surface the next clothing layer conforms to.
`CageType` selects which of those two meshes the called method operates on.

## Items

- **Inner** (value 0) — Selects the inner cage mesh, which defines the surface that conforms to the body or underlying layer beneath the accessory.
- **Outer** (value 1) — Selects the outer cage mesh, which defines the surface that the next clothing layer above this accessory conforms to.
