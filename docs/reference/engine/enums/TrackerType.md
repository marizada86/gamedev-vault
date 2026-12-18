---
title: "TrackerType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/TrackerType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/TrackerType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/TrackerType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b1b1bb8a00fcca3bb5623ded39816f1700cb701350bcf7c1d2b5b039d275efd8
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TrackerType

Specifies the type of motion tracking that an `RTAnimationTracker` performs.

- **Kind:** enum

## Description

`TrackerType` controls which tracking modality the `RTAnimationTracker` uses
to generate real-time animation data. Changing the `TrackerType` property
shuts down the current tracking engine and reinitializes with the newly
selected type.

## Items

- **None** (value 0) — No tracking type is selected; the tracking engine does not initialize, and attempting to start tracking with this type set raises `TrackerError.UnsupportedDevice`.
- **Face** (value 1) — Enables face tracking from a connected video device (and optionally audio) to produce FACS blendshape weights and head-orientation data each step.
- **UpperBody** (value 2) — Reserved for upper-body motion tracking. Setting this type raises `TrackerError.UnsupportedDevice` on initialization.
