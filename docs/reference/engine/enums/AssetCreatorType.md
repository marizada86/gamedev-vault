---
title: "AssetCreatorType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AssetCreatorType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AssetCreatorType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AssetCreatorType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2971dd0ba9f3762db419afd6c5bf7fa2a9869b1e17ade2b2f23187bc032a5d8a
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AssetCreatorType

Indicates whether an asset is owned by an individual user or a group.

- **Kind:** enum

## Description

Indicates whether an asset is owned by an individual user or a group. Used as
the `CreatorType` field in the request parameters of
[`Class.AssetService:CreateAssetAsync()`](../classes/AssetService.md) and
[`Class.AssetService:CreateAssetVersionAsync()`](../classes/AssetService.md) to specify the type of entity
that will own the resulting asset. When set to [`Enum.AssetCreatorType.User`](AssetCreatorType.md),
the accompanying `CreatorId` is interpreted as a user ID; when set to
[`Enum.AssetCreatorType.Group`](AssetCreatorType.md), it is interpreted as a group ID.

## Items

- **User** (value 0) — The asset is owned by an individual user; the accompanying creator ID is a user ID.
- **Group** (value 1) — The asset is owned by a group; the accompanying creator ID is a group ID.
