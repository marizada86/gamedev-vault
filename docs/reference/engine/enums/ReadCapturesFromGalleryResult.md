---
title: "ReadCapturesFromGalleryResult"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ReadCapturesFromGalleryResult.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ReadCapturesFromGalleryResult.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ReadCapturesFromGalleryResult
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 318316832a4c31249929c907c8896f18349737188a330b6a857db8b04c5546bc
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ReadCapturesFromGalleryResult

Describes the outcome of a
[`Class.CaptureService:ReadCapturesFromGalleryAsync()`](../classes/CaptureService.md) call.

- **Kind:** enum

## Description

Represents the result of reading captures from a user's gallery.

## Items

- **Success** (value 0) — The read operation completed successfully and capture data has been returned.
- **NeedPermission** (value 1) — The read operation failed because the experience has not been granted permission to access the user's capture gallery.
