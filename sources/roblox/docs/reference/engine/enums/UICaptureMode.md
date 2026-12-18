---
title: "UICaptureMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/UICaptureMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/UICaptureMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/UICaptureMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 048cd8523b48da3eed0e731a03feac224ccbe2e19d338131da5b481d302815ae
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# UICaptureMode

Used to determine what UI elements should be captured with
[`Class.CaptureService`](../classes/CaptureService.md).

- **Kind:** enum

## Description

Controls which UI layers are composited into screenshots and video captures
taken by [`Class.CaptureService`](../classes/CaptureService.md). When [`Enum.UICaptureMode.All`](UICaptureMode.md), both
[`Class.CoreGui`](../classes/CoreGui.md) and [`Class.PlayerGui`](../classes/PlayerGui.md) elements are rendered into the output.
When [`Enum.UICaptureMode.None`](UICaptureMode.md), no UI is included and the capture shows only
the 3D scene.

## Items

- **All** (value 0) — Capture all UI elements.
- **None** (value 1) — Capture no UI elements.
