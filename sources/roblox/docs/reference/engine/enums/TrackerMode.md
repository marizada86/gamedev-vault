---
title: "TrackerMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/TrackerMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/TrackerMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/TrackerMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 31519274bc40d9cb038813a4f15c4faf884be44fe04a67beff9c30bb6ce281ab
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TrackerMode

Describes the combination of input sources an `RTAnimationTracker` is
currently using to drive animation.

- **Kind:** enum

## Description

Describes what combination of input inference modes an `RTAnimationTracker` is
currently using. The value is read-only and reflects whether audio-to-curve
(a2c) inference, video-to-curve (v2c) inference, both, or neither is active at
a given moment.

## Items

- **None** (value 0) — No tracking inference is active; the tracker is idle or has not successfully started.
- **Audio** (value 1) — Only audio-to-curve (lipsync) inference is active; no camera-based facial tracking is running.
- **Video** (value 2) — Only video-to-curve facial tracking is active; audio-based lipsync inference is not running.
- **AudioVideo** (value 3) — Both audio-to-curve lipsync inference and video-to-curve facial tracking are active simultaneously.
