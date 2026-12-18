---
title: "VideoDeviceCaptureQuality"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/VideoDeviceCaptureQuality.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/VideoDeviceCaptureQuality.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/VideoDeviceCaptureQuality
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e1221c7bef4e6243fbc1a0ed05ca035b75f4288aaf6d1bedc5b98cbd367c0c55
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# VideoDeviceCaptureQuality

Specifies the capture resolution and frame rate used by a `VideoDeviceInput`
when reading from a camera device.

- **Kind:** enum

## Description

Specifies the capture resolution and frame rate used by a `VideoDeviceInput`
when reading from a camera device. Set via the `CaptureQuality` property. The
actual resolution and frame rate for each value are optimized per platform.

## Items

- **Default** (value 0) — The default capture quality.
- **Low** (value 1) — Captures at a reduced quality to lower resource usage on constrained or mobile platforms.
- **Medium** (value 2) — Captures at a balanced quality suitable for most use cases.
- **High** (value 3) — Captures at the highest available quality.
