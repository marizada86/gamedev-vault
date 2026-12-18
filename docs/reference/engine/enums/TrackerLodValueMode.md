---
title: "TrackerLodValueMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/TrackerLodValueMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/TrackerLodValueMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/TrackerLodValueMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 29cb9a1f4611ea213ac5550d428f8db42760075ce8bf092731a43ff696b3c002
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TrackerLodValueMode

Controls how the video LOD level is selected for the face-tracking pipeline in
`TrackerLodController`.

- **Kind:** enum

## Description

Specifies whether the face-tracking video LOD level is chosen automatically by
the performance-adaptive LOD controller or forced to a fixed level. Used by
`VideoLodMode`, which defaults to [`Enum.TrackerLodValueMode.Auto`](TrackerLodValueMode.md).

## Items

- **Force0** (value 0) — Forces the face-tracking video pipeline to LOD level 0, the faster but less accurate processing mode.
- **Force1** (value 1) — Forces the face-tracking video pipeline to LOD level 1, the more accurate but more resource-intensive processing mode.
- **Auto** (value 2) — The LOD controller selects the video LOD level automatically based on real-time performance metrics.
