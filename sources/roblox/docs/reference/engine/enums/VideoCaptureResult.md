---
title: "VideoCaptureResult"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/VideoCaptureResult.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/VideoCaptureResult.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/VideoCaptureResult
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 166a15e8fabb6ebe93c73c90bb2543edfd590dda096d642bc2e5083ab8cd11fa
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# VideoCaptureResult

Indicates whether a video capture session ended successfully or the reason it
was interrupted.

- **Kind:** enum

## Description

Passed as the `result` argument of `UserVideoCaptureFailed` when a video
capture session ends. [`Enum.VideoCaptureResult.Success`](VideoCaptureResult.md) means the capture
completed normally; other values identify why recording stopped.

## Items

- **Success** (value 0) — Video capture ended normally without any errors.
- **OtherError** (value 1) — Video capture stopped due to an unspecified internal error.
- **ScreenSizeChanged** (value 2) — Video capture was interrupted because the screen dimensions changed while recording was in progress.
- **TimeLimitReached** (value 3) — Video capture was stopped automatically because the maximum allowed recording duration was reached.
