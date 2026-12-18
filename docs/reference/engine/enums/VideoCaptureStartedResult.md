---
title: "VideoCaptureStartedResult"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/VideoCaptureStartedResult.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/VideoCaptureStartedResult.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/VideoCaptureStartedResult
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 732e4652846a9ec8f5ad126db88fc0eab88d56ea8f894c335ca7ab70db946209
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# VideoCaptureStartedResult

Describes the outcome of a video capture start request made through
[`Class.CaptureService`](../classes/CaptureService.md).

- **Kind:** enum

## Description

Describes the outcome of a video capture start request initiated via
[`Class.CaptureService:StartVideoCaptureAsync()`](../classes/CaptureService.md). The value is returned
directly by that method and is also surfaced through the
`UserVideoCaptureStartFailed` event when the result is not
[`Enum.VideoCaptureStartedResult.Success`](VideoCaptureStartedResult.md).

## Items

- **Success** (value 0) — Video capture started successfully.
- **OtherError** (value 1) — Video capture failed due to an unspecified internal error.
- **CapturingAlready** (value 2) — A video capture session is already in progress and a new one cannot be started.
- **NoDeviceSupport** (value 3) — The device does not have the required capture capabilities.
- **NoSpaceOnDevice** (value 4) — The device does not have sufficient storage space available to begin capturing video.
