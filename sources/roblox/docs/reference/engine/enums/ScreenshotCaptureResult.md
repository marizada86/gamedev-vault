---
title: "ScreenshotCaptureResult"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ScreenshotCaptureResult.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ScreenshotCaptureResult.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ScreenshotCaptureResult
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0b72608e5852f82f7ae2cac0827c90056bcac481caa8285f2dcc20ff353cb928
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ScreenshotCaptureResult

Describes the result of a screenshot capture initiated by
[`Class.CaptureService:TakeScreenshotCaptureAsync()`](../classes/CaptureService.md).

- **Kind:** enum

## Description

The ScreenshotCaptureResult enum describes the result of a screenshot capture
initiated through [`Class.CaptureService:TakeScreenshotCaptureAsync()`](../classes/CaptureService.md). It is
passed as the first argument to the `onCaptureReady` callback.

## Items

- **Success** (value 0) — The screenshot capture completed successfully.
- **OtherError** (value 1) — The screenshot capture failed due to an unspecified error.
- **NoDeviceSupport** (value 2) — The device does not support screenshot captures.
- **NoSpaceOnDevice** (value 3) — The device does not have enough storage space to save the screenshot capture.
