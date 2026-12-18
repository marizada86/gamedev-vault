---
title: "StudioCaptureScreenshotFormat"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/StudioCaptureScreenshotFormat.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/StudioCaptureScreenshotFormat.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/StudioCaptureScreenshotFormat
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ba78debd8dc6a2093c395a7c30b7733c3f37cbc9d32f6aaf5258748ce0e19269
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# StudioCaptureScreenshotFormat

Specifies the pixel format of the image buffer stored in a
[`Class.StudioScreenshotCapture`](../classes/StudioScreenshotCapture.md) object.

- **Kind:** enum

## Description

Specifies the pixel format used when
[`Class.StudioCaptureService:CaptureScreenshot()`](../classes/StudioCaptureService.md) stores the captured image.
Pass this value as the `Format` key in the options table to
[`Class.StudioCaptureService:CaptureScreenshot()`](../classes/StudioCaptureService.md); it is then reflected as the
read-only [`Class.StudioScreenshotCapture.BufferFormat`](../classes/StudioScreenshotCapture.md) property. When `Format`
is omitted, the capture defaults to
[`Enum.StudioCaptureScreenshotFormat.RGBA8`](StudioCaptureScreenshotFormat.md).

## Items

- **RGBA8** (value 0) — The buffer contains raw, uncompressed RGBA pixel data with 8 bits per channel (4 bytes per pixel).
- **PNG** (value 1) — The buffer contains a complete PNG-encoded image.
