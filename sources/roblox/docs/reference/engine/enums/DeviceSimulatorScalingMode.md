---
title: "DeviceSimulatorScalingMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/DeviceSimulatorScalingMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/DeviceSimulatorScalingMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/DeviceSimulatorScalingMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f417dd936348efe6e813afa1aa083d95c02d100e5722e5c6d4cbaed4401e91ff
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DeviceSimulatorScalingMode

Controls how the Device Simulator viewport scales the simulated device
resolution within the Studio window.

- **Kind:** enum

## Description

Controls how the Device Simulator viewport scales the simulated device
resolution within the Studio window. The active mode is read and written via
[`Class.StudioDeviceSimulatorService:GetScalingModeAsync()`](../classes/StudioDeviceSimulatorService.md) and
[`Class.StudioDeviceSimulatorService:SetScalingModeAsync()`](../classes/StudioDeviceSimulatorService.md). The default mode
is [`Enum.DeviceSimulatorScalingMode.ScaleToPhysicalSize`](DeviceSimulatorScalingMode.md).

## Items

- **ScaleToPhysicalSize** (value 0) — Scales the simulated viewport so that its pixels correspond to their physical size on the developer's monitor, computed from the screen DPI and an optional target DPI override.
- **ActualResolution** (value 1) — Renders the simulated viewport at a 1:1 pixel mapping with no scaling applied.
- **FitToWindow** (value 2) — Scales the simulated viewport uniformly to fill as much of the available Studio window as possible while preserving the device's aspect ratio.
