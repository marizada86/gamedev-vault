---
title: "CaptureType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/CaptureType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/CaptureType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/CaptureType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: edac511a3887f15b0efb2a19a1c68542847d638134bc3b0106faf3258b4807b4
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CaptureType

Indicates whether a capture is a screenshot or a video recording.

- **Kind:** enum

## Description

Indicates whether a capture is a screenshot or a video recording.
[`Class.CaptureService`](../classes/CaptureService.md) passes this value in
[`Class.CaptureService.CaptureBegan`](../classes/CaptureService.md) and [`Class.CaptureService.CaptureEnded`](../classes/CaptureService.md),
and accepts an array of [`Enum.CaptureType`](CaptureType.md) values as the `captureTypeFilters`
argument of [`Class.CaptureService:ReadCapturesFromGalleryAsync()`](../classes/CaptureService.md).

## Items

- **Screenshot** (value 1) — The capture is a screenshot image.
- **Video** (value 2) — The capture is a video recording.
