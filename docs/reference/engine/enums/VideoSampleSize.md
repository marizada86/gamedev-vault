---
title: "VideoSampleSize"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/VideoSampleSize.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/VideoSampleSize.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/VideoSampleSize
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 56904b6e78a35d189c66cd4810d4a38b7dc861141614aa0341938d5527e76526
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# VideoSampleSize

The size of textures produced by [`Class.VideoSampler`](../classes/VideoSampler.md).

- **Kind:** enum

## Description

Controls the resolution of textures produced by [`Class.VideoSampler`](../classes/VideoSampler.md). Use the
smallest resolution that meets your needs to minimize memory usage and improve
sampling performance.

## Items

- **Small** (value 0) — Use when the video sample is displayed on roughly a quarter of the screen.
- **Medium** (value 1) — Use when the video sample is displayed on roughly half the screen.
- **Large** (value 2) — Use when the video sample is displayed on roughly three quarters of the screen.
- **Full** (value 3) — Use when the video sample is displayed full screen.
