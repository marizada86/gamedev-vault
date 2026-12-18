---
title: "UploadCaptureResult"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/UploadCaptureResult.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/UploadCaptureResult.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/UploadCaptureResult
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: dc49fdf91e06f7a00f328180f37db7ff3ec2796ee0f82ff6de75139d2d850d4a
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# UploadCaptureResult

Describes the outcome of a [`Class.CaptureService:UploadCaptureAsync()`](../classes/CaptureService.md) call.

- **Kind:** enum

## Description

Represents the result of uploading a capture to the asset system.

## Items

- **Success** (value 0) — The capture was successfully uploaded and registered as an asset.
- **NeedPermission** (value 1) — The experience has not been granted developer gallery read and upload permission, so the capture cannot be uploaded.
- **CaptureModerated** (value 2) — The capture was rejected by Roblox content moderation and cannot be uploaded.
- **CaptureNotInGallery** (value 3) — The capture no longer exists in the user's gallery and cannot be uploaded.
- **IneligibleCapture** (value 4) — The capture is not eligible for upload to this experience, either because it is a permanent system capture or the experience permissions grant was rejected.
- **UploadQuotaReached** (value 5) — The user has reached their daily capture upload quota and the upload was not completed.
- **UploadPending** (value 6) — The upload is still in progress and the asset has not yet been assigned an ID; poll [`Class.CaptureService:CheckUploadCaptureStatusAsync()`](../classes/CaptureService.md) again to check for completion.
- **UploadFailed** (value 7) — The upload completed but a backend processing error occurred, so the capture was not saved as an asset.
