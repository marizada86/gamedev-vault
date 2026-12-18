---
title: "Enums"
tags:
  - roblox
  - roblox/api/datatype
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/datatypes/Enums.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/datatypes/Enums.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/datatypes/Enums
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 59a02191ab3a3717b6d2d44d03a7ba55599bd64d1df28847d807e9b41e775c58
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Enums

A root access point of all [`Enums`](Enum.md).

- **Kind:** datatype

## Description

The [`Datatype.Enums`](Enums.md) data type, more commonly known as [`Datatype.Enum`](Enum.md) by its
global variable in Luau), acts as the root access point for all available
enums on Roblox. All enums on Roblox are indexed via their name through this
data type, and developers can also utilize the `GetEnums()` method to get a
list of all enums on Roblox.

## Methods

### Enums:GetEnums

Returns an array of all [`Enums`](Enum.md).

Returns an array containing all available [`Enums`](Enum.md) on Roblox.

**Returns**

- `Array`
