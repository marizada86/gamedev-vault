---
title: "RecommendationItemContentType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/RecommendationItemContentType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/RecommendationItemContentType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/RecommendationItemContentType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 53b93d9f4b880df5d22a1e5c3486ad0f7dffd554b4cd3504d6b04867adb52853
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# RecommendationItemContentType

Describes the content type of an item registered with
[`Class.RecommendationService`](../classes/RecommendationService.md).

- **Kind:** enum

## Description

This enum describes the content type of the recommendation item. It is
designed to be generic.

## Items

- **Static** (value 0) — The item is static, such as an image.
- **Dynamic** (value 1) — The item is dynamic; for example, it is a video.
- **Interactive** (value 2) — The item is interactive, such as a 3D model or a mini-game.
