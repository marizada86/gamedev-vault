---
title: "RecommendationImpressionType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/RecommendationImpressionType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/RecommendationImpressionType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/RecommendationImpressionType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e3d58b32e0ea718a91baf81bb3156340e7626988dd7cc58c56030630ab1e08c4
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# RecommendationImpressionType

Specifies the outcome of rendering a recommended item, passed to
[`Class.RecommendationService:LogImpressionEvent()`](../classes/RecommendationService.md) to indicate whether the
item was shown to the user.

- **Kind:** enum

## Description

`RecommendationImpressionType` is used as the `impressionType` argument to
[`Class.RecommendationService:LogImpressionEvent()`](../classes/RecommendationService.md). It tells the Roblox
recommendation backend whether a given item was successfully rendered on the
client ([`Enum.RecommendationImpressionType.View`](RecommendationImpressionType.md)) or whether a rendering error
prevented the user from seeing it
([`Enum.RecommendationImpressionType.NotViewable`](RecommendationImpressionType.md)). The backend uses
`NotViewable` as a negative signal when ranking future recommendations.

## Items

- **View** (value 0) — A complete view of the item.
- **NotViewable** (value 1) — The item has failed to render.
