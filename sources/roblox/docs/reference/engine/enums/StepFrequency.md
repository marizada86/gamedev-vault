---
title: "StepFrequency"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/StepFrequency.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/StepFrequency.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/StepFrequency
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9f1946b2d19590af4b53a4a828ee31bfb9d6416da22b28e645868e7b839647bf
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# StepFrequency

Enum used with [`Class.RunService:BindToSimulation()`](../classes/RunService.md) to indicate the frequency
at which the bound function is called.

- **Kind:** enum

## Description

Enum used with [`Class.RunService:BindToSimulation()`](../classes/RunService.md) to indicate the frequency
at which the bound function is called during the simulation step.

The Roblox simulation pipeline runs at 60 Hz. Each `StepFrequency` value
divides that base rate so the bound callback fires at the requested cadence
and receives a `deltaTime` argument representing the simulation-time interval
represented by the invocation. Choosing a lower frequency reduces per-frame
overhead for logic that does not need to run every physics tick, such as
periodic state checks. Because these callbacks run on the simulation step and
can be replayed during client resimulation, avoid using them for actions that
must occur exactly once, such as network replication. The default frequency
for [`Class.RunService:BindToSimulation()`](../classes/RunService.md) is [`Enum.StepFrequency.Hz60`](StepFrequency.md).

## Items

- **Hz60** (value 0) — The bound function is called at 60 Hz.
- **Hz30** (value 1) — The bound function is called at 30 Hz.
- **Hz15** (value 2) — The bound function is called at 15 Hz.
- **Hz10** (value 3) — The bound function is called at 10 Hz.
- **Hz5** (value 4) — The bound function is called at 5 Hz.
- **Hz1** (value 5) — The bound function is called at 1 Hz.
