---
title: "OutfitType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/OutfitType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/OutfitType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/OutfitType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 76d7e5105317883f24cdfb4ad833a4d6bdd2f27c69c4da007e445750bd29f143
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# OutfitType

Categorizes a saved player outfit by its content type, used to filter or
specify outfit type in [`Class.AvatarEditorService`](../classes/AvatarEditorService.md) methods.

- **Kind:** enum

## Description

`OutfitType` is an enum used with [`Class.AvatarEditorService`](../classes/AvatarEditorService.md) to distinguish
saved player outfits by their content. It is accepted by
[`Class.AvatarEditorService:GetOutfitsAsync()`](../classes/AvatarEditorService.md) and
[`Class.AvatarEditorService:GetOutfits()`](../classes/AvatarEditorService.md) as a filter.

The most common values are [`Enum.OutfitType.Avatar`](OutfitType.md) (a full-body outfit) and
[`Enum.OutfitType.Makeup`](OutfitType.md) (a makeup-only configuration). Passing
[`Enum.OutfitType.All`](OutfitType.md) to a query method returns outfits of every type with no
filtering applied.

## Items

- **All** (value 1) — Returns outfits of every type, with no filtering applied.
- **Avatar** (value 2) — A full-body avatar outfit.
- **DynamicHead** (value 3) — An outfit containing a dynamic head.
- **Shoes** (value 4) — An outfit consisting of a pair of shoes.
- **Makeup** (value 5) — An outfit consisting of makeup items applied to the avatar's face.
