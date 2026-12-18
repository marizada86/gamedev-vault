---
title: "AvatarPromptResult"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AvatarPromptResult.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AvatarPromptResult.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AvatarPromptResult
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 59dcf3d9d11a58784b3d0a91e0c59f44a63949404e446faffd59d3eb260a9677
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AvatarPromptResult

The result of prompt operations of [`Class.AvatarEditorService`](../classes/AvatarEditorService.md).

- **Kind:** enum

## Description

Indicates the outcome of a prompt operation initiated by
[`Class.AvatarEditorService`](../classes/AvatarEditorService.md). Each `Prompt` method on the service (such as
[`Class.AvatarEditorService:PromptSaveAvatar()`](../classes/AvatarEditorService.md),
[`Class.AvatarEditorService:PromptSetFavorite()`](../classes/AvatarEditorService.md), and
[`Class.AvatarEditorService:PromptCreateOutfit()`](../classes/AvatarEditorService.md)) displays a native dialog to
the user and fires a corresponding `Completed` event that passes this enum as
its `result` parameter.

- **Success** — the user confirmed the prompt and the back-end request
  completed without error.
- **PermissionDenied** — the user dismissed the prompt or otherwise declined
  to grant the requested permission.
- **Failed** — an error occurred while processing the request (for example, a
  network failure or an invalid response from the server).

## Items

- **Success** (value 1) — The prompted action was completed.
- **PermissionDenied** (value 2) — Denied permission to take the prompted action.
- **Failed** (value 3) — Failure while trying to take the prompted action.
