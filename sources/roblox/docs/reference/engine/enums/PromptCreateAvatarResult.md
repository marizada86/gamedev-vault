---
title: "PromptCreateAvatarResult"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/PromptCreateAvatarResult.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/PromptCreateAvatarResult.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/PromptCreateAvatarResult
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 809a669c2c5867ccbc1352f25a81c08e2ca4be6dc3b6b92d8670d7aca8321199
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PromptCreateAvatarResult

Result codes returned by
[`Class.AvatarCreationService:PromptCreateAvatarAsync()`](../classes/AvatarCreationService.md) indicating whether
avatar creation succeeded or why it failed.

- **Kind:** enum

## Description

Result codes returned by
[`Class.AvatarCreationService:PromptCreateAvatarAsync()`](../classes/AvatarCreationService.md) to indicate the
outcome of an in-experience avatar creation flow. A value of
[`Enum.PromptCreateAvatarResult.Success`](PromptCreateAvatarResult.md) means the avatar was created and
published; all other values identify the failure reason so the experience can
surface an appropriate message to the player.

## Items

- **Success** (value 1) — The avatar was successfully created and published to the player's account.
- **PermissionDenied** (value 2) — The player explicitly declined the avatar creation consent prompt.
- **Timeout** (value 3) — The avatar creation consent prompt timed out before the player responded.
- **UploadFailed** (value 4) — The avatar assets passed validation but the server-side upload or bundle creation step failed.
- **NoUserInput** (value 5) — The player did not interact with the avatar creation consent prompt before it closed.
- **InvalidHumanoidDescription** (value 6) — The [`Class.HumanoidDescription`](../classes/HumanoidDescription.md) supplied to [`Class.AvatarCreationService:PromptCreateAvatarAsync()`](../classes/AvatarCreationService.md) was invalid and could not be used to create an avatar.
- **UGCValidationFailed** (value 7) — The avatar's geometry or content failed Roblox's UGC (User-Generated Content) validation checks.
- **ModeratedName** (value 8) — The proposed avatar name or description was rejected by Roblox moderation.
- **MaxOutfits** (value 9) — The player has reached the maximum number of outfits allowed on their Roblox account.
- **PurchaseFailure** (value 10) — The avatar creation attempt failed because the player did not have sufficient Robux to cover the required purchase.
- **UnknownFailure** (value 11) — An unexpected or unclassified failure occurred during avatar creation.
- **TokenInvalid** (value 12) — The creation token provided to [`Class.AvatarCreationService:PromptCreateAvatarAsync()`](../classes/AvatarCreationService.md) was not valid or did not match the current experience.
