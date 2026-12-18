---
title: "PromptCreateOutfitResult"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/PromptCreateOutfitResult.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/PromptCreateOutfitResult.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/PromptCreateOutfitResult
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: eefc351c30b28f2b576c21fbe0ea8adff94f860a9e0c0bba6007f8ef348a4407
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PromptCreateOutfitResult

Result codes returned by
[`Class.AvatarCreationService:PromptCreateMakeupAsync()`](../classes/AvatarCreationService.md) that describe the
overall makeup look creation outcome.

- **Kind:** enum

## Description

Result codes returned by
[`PromptCreateMakeupAsync()`](../classes/AvatarCreationService.md).
Use this enum for the overall creation outcome. For a
[`PartialSuccess`](PromptCreateOutfitResult.md) result, inspect
the method's per-asset results to determine which submitted assets were
created. Partial success does not guarantee that the makeup look itself was
created.

## Items

- **Success** (value 1) — All submitted makeup assets and the makeup look were created successfully.
- **PartialSuccess** (value 2) — At least one makeup asset was created, but one or more assets or the final makeup look composition did not succeed.
- **CreationFailure** (value 3) — No makeup assets could be created, so the makeup look was not created.
- **PermissionDenied** (value 4) — The player declined the makeup creation prompt.
- **Timeout** (value 5) — The makeup creation prompt timed out before the player responded.
- **NoUserInput** (value 6) — The player did not respond to the makeup creation prompt.
- **UnknownFailure** (value 7) — An unexpected or unclassified error prevented makeup look creation.
- **UGCValidationFailed** (value 8) — The makeup assets or creation tokens failed validation before upload.
