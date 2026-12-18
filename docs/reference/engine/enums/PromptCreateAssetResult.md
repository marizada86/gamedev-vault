---
title: "PromptCreateAssetResult"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/PromptCreateAssetResult.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/PromptCreateAssetResult.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/PromptCreateAssetResult
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d295f1c38ba9e56510e952ff3ea6516c9d3f31519337ff020718e9b5ec607e48
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PromptCreateAssetResult

Describes the result of a
[`Class.AvatarCreationService:PromptCreateAvatarAssetAsync()`](../classes/AvatarCreationService.md) call.

- **Kind:** enum

## Description

Outcome of [`Class.AvatarCreationService:PromptCreateAvatarAssetAsync()`](../classes/AvatarCreationService.md) after
a player responds to the in-game asset creation prompt. Distinguishes a
successful publish from failure modes such as moderation rejection, declined
consent, insufficient Robux, validation failure, or upload errors.

## Items

- **Success** (value 1) — The asset was successfully created and published.
- **PermissionDenied** (value 2) — The player explicitly declined the asset-creation consent prompt.
- **Timeout** (value 3) — The creation attempt timed out because the player disconnected or left the experience.
- **UploadFailed** (value 4) — The asset upload to the Roblox backend failed after validation.
- **NoUserInput** (value 5) — The player did not interact with the creation prompt before it expired.
- **UnknownFailure** (value 6) — The asset creation failed for an unspecified or unexpected reason.
- **UGCValidationFailed** (value 7) — The asset failed user-generated content validation checks before upload.
- **ModeratedName** (value 8) — The asset name or description was rejected by Roblox moderation.
- **PurchaseFailure** (value 9) — The asset could not be created because the player had insufficient Robux.
- **TokenInvalid** (value 10) — The creation token provided to the prompt was invalid or could not be verified.
