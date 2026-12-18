---
title: "CameraSpeedAdjustBinding"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/CameraSpeedAdjustBinding.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/CameraSpeedAdjustBinding.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/CameraSpeedAdjustBinding
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7c50ea9801c6f1910806b573d0459b93580811c68f9a6f9c7a44b614803d74f4
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CameraSpeedAdjustBinding

Controls which input gesture adjusts the Studio camera's fly speed while
navigating.

- **Kind:** enum

## Description

Controls which mouse-and-keyboard gesture is used to adjust the Studio
camera's fly speed while navigating in the 3D viewport. The selected binding
intercepts the mouse scroll wheel (or touchpad pan gesture) when the
designated modifier is active, changing camera speed instead of zooming. This
setting is exposed in Studio's **Camera** preferences as
`Camera Speed Adjust Binding` and defaults to
[`Enum.CameraSpeedAdjustBinding.RmbScroll`](CameraSpeedAdjustBinding.md).

## Items

- **None** (value 0) — No input gesture is bound to camera speed adjustment; the scroll wheel always zooms.
- **RmbScroll** (value 1) — Scrolling while holding the right mouse button adjusts the camera fly speed instead of zooming.
- **AltScroll** (value 2) — Scrolling while holding Alt adjusts the camera fly speed instead of zooming.
