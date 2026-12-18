---
title: "CreatorType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/CreatorType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/CreatorType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/CreatorType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f2889418096ae5180864ca46e670f5873e63d932eca1282095b2b71f2cbbd921
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CreatorType

Indicates whether the currently running place is owned by an individual user
or a group.

- **Kind:** enum

## Description

Indicates whether the currently running place is owned by an individual user
([`Enum.CreatorType.User`](CreatorType.md)) or a group ([`Enum.CreatorType.Group`](CreatorType.md)). Read from
properties such as [`Class.DataModel.CreatorType`](../classes/DataModel.md).

## Items

- **User** (value 0) — The place is owned by a single user.
- **Group** (value 1) — The place is owned by a group.
