---
title: "SensorMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/SensorMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/SensorMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/SensorMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 61e27c5086edf8bee0f695d2fb62509d3659b9ab660bd60b49df63d70469dc8b
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SensorMode

Specifies whether a [`Class.ControllerPartSensor`](../classes/ControllerPartSensor.md) targets floor or ladder
geometry, and which detection algorithm to use.

- **Kind:** enum

## Description

The [`Enum.SensorMode`](SensorMode.md) enum controls both the type of geometry a
[`Class.ControllerPartSensor`](../classes/ControllerPartSensor.md) targets (floor surfaces or ladder rungs) and the
detection algorithm it applies. [`Enum.SensorMode.Floor`](SensorMode.md) and
[`Enum.SensorMode.Ladder`](SensorMode.md) use the current sensing algorithms, while
[`Enum.SensorMode.ClassicFloor`](SensorMode.md) and [`Enum.SensorMode.ClassicLadder`](SensorMode.md) preserve
legacy behavior. The default value of [`Class.ControllerPartSensor.SensorMode`](../classes/ControllerPartSensor.md)
is [`Enum.SensorMode.Floor`](SensorMode.md).

## Items

- **Floor** (value 0) — Detects floor surfaces below the part using the modern detection algorithm; the default value of [`Class.ControllerPartSensor.SensorMode`](../classes/ControllerPartSensor.md).
- **Ladder** (value 1) — Detects ladder surfaces adjacent to the part using the modern piercing-based detection algorithm.
- **ClassicFloor** (value 2) — Detects floor surfaces below the part using the legacy raycast-based algorithm.
- **ClassicLadder** (value 3) — Detects ladder surfaces adjacent to the part using the legacy ladder detection algorithm.
