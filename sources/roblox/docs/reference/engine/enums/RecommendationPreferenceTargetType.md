---
title: "RecommendationPreferenceTargetType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/RecommendationPreferenceTargetType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/RecommendationPreferenceTargetType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/RecommendationPreferenceTargetType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9e745f53338e2519f6727c2f747fdb234daea242d9cdeefcd02845d5861afe86
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# RecommendationPreferenceTargetType

Identifies the kind of entity that a preference signal targets when logged via
[`LogPreferenceEvent()`](../classes/RecommendationService.md).

- **Kind:** enum

## Description

The kind of entity a preference signal targets when logged via
[`LogPreferenceEvent`](../classes/RecommendationService.md).
Determines how the `targetId` parameter is interpreted.

## Items

- **User** (value 0) — The target is another Roblox user. The `targetId` is the user key.
- **Universe** (value 1) — The target is a universe. The `targetId` is the universe ID as a string.
- **CustomTag** (value 2) — The target is a custom content tag. The `targetId` is the tag string.
