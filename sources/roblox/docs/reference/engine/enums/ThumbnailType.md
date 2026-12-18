---
title: "ThumbnailType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ThumbnailType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ThumbnailType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ThumbnailType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 458b090649199ca4ec3d74db8370288d1ce6b058259ce159f8e4864fa3405810
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ThumbnailType

Describes the type of user thumbnail returned by
[`Class.Players:GetUserThumbnailAsync()`](../classes/Players.md).

- **Kind:** enum

## Description

Describes the type of user thumbnail that should be returned by
GetUserThumbnailAsync.

## Items

- **HeadShot** (value 0) — The returned thumbnail shows just the headshot (head and up) of the user's avatar.
- **AvatarBust** (value 1) — The returned thumbnail shows the bust (chest up) of the user's avatar.
- **AvatarThumbnail** (value 2) — The returned thumbnail shows the entire body of the user's avatar.
