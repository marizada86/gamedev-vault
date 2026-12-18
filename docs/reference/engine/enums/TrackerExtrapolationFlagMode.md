---
title: "TrackerExtrapolationFlagMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/TrackerExtrapolationFlagMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/TrackerExtrapolationFlagMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/TrackerExtrapolationFlagMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f166b7d3ad368072a3ab6d3bb30d6642b1c8c8ccd683e38b518cc9efb763bb3c
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TrackerExtrapolationFlagMode

Controls how the face-tracking pipeline extrapolates animation data between
camera frames on the `TrackerLodController`.

- **Kind:** enum

## Description

Controls how the face-tracking pipeline extrapolates animation data between
camera frames. This mode is set via `VideoExtrapolationMode` on
`TrackerLodController` and determines whether the tracker infers intermediate
facial poses and FACS (Facial Action Coding System) blend-shape values when
the camera delivers frames at a lower rate than the animation update rate.

## Items

- **ForceDisabled** (value 0) — Disables all extrapolation so that facial animation updates only when a new camera frame is processed.
- **ExtrapolateFacsAndPose** (value 1) — Extrapolates both FACS blend-shape values and head-pose data between camera frames.
- **ExtrapolateFacsOnly** (value 2) — Extrapolates only FACS blend-shape values between camera frames, leaving head-pose data unchanged.
- **Auto** (value 3) — Lets the `TrackerLodController` automatically select the extrapolation strategy based on current performance conditions.
