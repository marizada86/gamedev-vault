---
title: "RecommendationActionType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/RecommendationActionType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/RecommendationActionType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/RecommendationActionType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: df8e801c645564f4083807a632cdcb4e6b1822056bece5a6d29b64df1c26bea5
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# RecommendationActionType

Describes the type of action a user took on a recommended item, used when
logging action events via [`Class.RecommendationService:LogActionEvent()`](../classes/RecommendationService.md).

- **Kind:** enum

## Description

Action a user performed on a recommended item. Pass as the first argument to
[`Class.RecommendationService:LogActionEvent()`](../classes/RecommendationService.md) to record interaction signals
used for personalization.

## Items

- **AddReaction** (value 0) — The user added a reaction to the item, such as a "like".
- **RemoveReaction** (value 1) — The user removed a reaction from the item.
- **Share** (value 2) — The user shared the item.
- **Report** (value 3) — The user created an abuse report of the item.
- **Comment** (value 4) — The user commented on the item.
- **Play** (value 5) — The user joined an experience through the item, or played a mini-game associated with the item.
- **Purchase** (value 6) — The user made a purchase from the item.
