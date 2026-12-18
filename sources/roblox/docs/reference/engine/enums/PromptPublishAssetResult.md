---
title: "PromptPublishAssetResult"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/PromptPublishAssetResult.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/PromptPublishAssetResult.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/PromptPublishAssetResult
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5a5f5c444501914a864b791350744d7c510e7669cd9a213837cd8e439e4e865b
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PromptPublishAssetResult

Deprecated result enum for the `OpenPublishResultModal` event.

- **Kind:** enum

## Description

Deprecated result enum for the `OpenPublishResultModal` event. Use
`Enum.PromptCreatePlatformContentResult` instead.

[`Enum.PromptCreateAssetResult`](PromptCreateAssetResult.md) is a separate result enum returned by the
`OpenCreateResultModal` event.

## Items

- **Success** (value 1) — The asset was published successfully.
- **PermissionDenied** (value 2) — The user explicitly denied the consent prompt required to publish the asset.
- **Timeout** (value 3) — The publish flow timed out, typically because the user disconnected or left the experience during the consent prompt.
- **UploadFailed** (value 4) — The asset upload to the Roblox backend failed after consent was granted.
- **NoUserInput** (value 5) — The user did not grant or deny the consent prompt before the window expired.
- **UnknownFailure** (value 6) — The publish failed for an unspecified or unexpected reason.
