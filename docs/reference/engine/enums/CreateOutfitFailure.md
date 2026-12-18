---
title: "CreateOutfitFailure"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/CreateOutfitFailure.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/CreateOutfitFailure.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/CreateOutfitFailure
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: de4cb4654e15b5225caec5f26a22d094ba542a3f9399b76c89b57e192f6f52d6
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CreateOutfitFailure

Indicates why a [`Class.AvatarEditorService:PromptCreateOutfit()`](../classes/AvatarEditorService.md) call failed.

- **Kind:** enum
- **Code samples:** AvatarEditorService-PromptCreateOutfitCompleted

## Description

Indicates the reason a [`Class.AvatarEditorService:PromptCreateOutfit()`](../classes/AvatarEditorService.md) call
did not successfully create an outfit. The failure code is surfaced through
the [`Class.AvatarEditorService.PromptCreateOutfitCompleted`](../classes/AvatarEditorService.md) event alongside an
[`Enum.AvatarPromptResult.Failed`](AvatarPromptResult.md) result.

## Items

- **InvalidName** (value 1) — The outfit name provided by the player was rejected as invalid.
- **OutfitLimitReached** (value 2) — The player has reached the maximum number of saved outfits.
- **Other** (value 3) — The outfit creation failed for an unspecified or unrecognized reason.
