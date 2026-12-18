---
title: "DeviceForm"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/DeviceForm.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/DeviceForm.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/DeviceForm
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f6ce039ef19566c80395d478ad08ad26d17f6762eb766cc10aa0549e2248d38a
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DeviceForm

Describes the physical form factor of a device used during Studio device
emulation.

- **Kind:** enum

## Description

Studio-only device form factor for device emulation. Passed as the
`DeviceForm` field of the device info table accepted by
[`Class.StudioDeviceSimulatorService:CreateDeviceAsync()`](../classes/StudioDeviceSimulatorService.md) and
[`Class.StudioDeviceSimulatorService:UpdateDeviceAsync()`](../classes/StudioDeviceSimulatorService.md), and exposed on
device records returned by
[`Class.StudioDeviceSimulatorService:GetDeviceListAsync()`](../classes/StudioDeviceSimulatorService.md).

## Items

- **Console** (value 0) — Represents a gaming console device, such as an Xbox or PlayStation.
- **Phone** (value 1) — Represents a mobile phone with a touchscreen.
- **Tablet** (value 2) — Represents a tablet with a touchscreen.
- **Desktop** (value 3) — Represents a desktop or laptop computer.
- **VR** (value 4) — Represents a virtual reality headset.
