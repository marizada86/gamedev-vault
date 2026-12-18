---
title: "AudioSimulationFidelity"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AudioSimulationFidelity.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AudioSimulationFidelity.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AudioSimulationFidelity
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 351599b576ad4cc26327e98bd2b935f45a12013c5c295683d7dabfb8ff223341
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AudioSimulationFidelity

Enum which determines how detailed audio simulation should be for
[`AudioEmitters`](../classes/AudioEmitter.md) and [`AudioListeners`](../classes/AudioListener.md).

- **Kind:** enum

## Description

This enum, used with [`Class.AudioEmitter.SimulationFidelity`](../classes/AudioEmitter.md) and
[`Class.AudioListener.SimulationFidelity`](../classes/AudioListener.md), determines how detailed audio
simulation should be.

## Items

- **None** (value 0) — No acoustic simulation occurs; only direction and distance are taken into account.
- **Automatic** (value 1) — The audio engine simulates transmission, diffraction, and reflections at a level of detail suitable to most devices.
