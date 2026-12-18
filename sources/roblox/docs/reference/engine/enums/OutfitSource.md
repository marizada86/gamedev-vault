---
title: "OutfitSource"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/OutfitSource.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/OutfitSource.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/OutfitSource
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 36a318f4f338aa3bf7611d5bb7b6d714fa850692e57d2ecc51456f4e71079443
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# OutfitSource

Filters which outfits are returned by
[`Class.AvatarEditorService:GetOutfitsAsync()`](../classes/AvatarEditorService.md) based on how they were obtained.

- **Kind:** enum

## Description

Specifies whether [`Class.AvatarEditorService:GetOutfitsAsync()`](../classes/AvatarEditorService.md) should return
all of a user's outfits, only outfits the user created themselves, or only
outfits the user purchased. Pass this value as the `outfitSource` parameter of
[`Class.AvatarEditorService:GetOutfitsAsync()`](../classes/AvatarEditorService.md).

## Items

- **All** (value 1) — Return all outfits regardless of whether they were created or purchased.
- **Created** (value 2) — Return only outfits that the user created themselves (editable outfits).
- **Purchased** (value 3) — Return only outfits that the user purchased (non-editable outfits).
