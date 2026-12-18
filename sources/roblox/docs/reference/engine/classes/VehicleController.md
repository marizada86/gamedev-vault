---
title: "VehicleController"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/VehicleController.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/VehicleController.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/VehicleController
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 97e9774d542ee5b8a6a81fe9355f4f3975d2eb14728afea7094fb051af3cd333
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# VehicleController

An object responsible for translating a seated player's directional input into
throttle and steering for a [`Class.VehicleSeat`](VehicleSeat.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Controller

## Description

A VehicleController is an object responsible for translating
[`Enum.PlayerActions`](../enums/PlayerActions.md) to movements with a [`Class.VehicleSeat`](VehicleSeat.md).
