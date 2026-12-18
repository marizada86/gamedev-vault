---
title: "RecommendationItemVisibility"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/RecommendationItemVisibility.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/RecommendationItemVisibility.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/RecommendationItemVisibility
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4eed7999340aa57ab79ad519f6fe3394f9eddf0e02dfc6ab0b5e8a582a7ec716
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# RecommendationItemVisibility

Controls whether a registered recommendation item is publicly discoverable or
restricted to private access.

- **Kind:** enum

## Description

Controls whether a recommendation item registered via
[`Class.RecommendationService:RegisterItemAsync()`](../classes/RecommendationService.md) or updated via
[`Class.RecommendationService:UpdateItemAsync()`](../classes/RecommendationService.md) is publicly discoverable by
the recommendation system or kept private. Pass the desired value in the
`Visibility` field of the request dictionary.

## Items

- **Private** (value 0) — The recommendation item is not surfaced to other players by the recommendation system.
- **Public** (value 1) — The recommendation item is discoverable and may be surfaced to other players by the recommendation system.
