---
title: "PredictionMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/PredictionMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/PredictionMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/PredictionMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 58238f79f8bd728490429cfae0f63e42660956e83c52b8b1547aaea1f777cf1c
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PredictionMode

Enum used with [`Class.RunService:SetPredictionMode()`](../classes/RunService.md) to define the prediction
mode for the instance.

- **Kind:** enum

## Description

Enum used with [`Class.RunService:SetPredictionMode()`](../classes/RunService.md) to define the prediction
mode for the instance.

## Items

- **Automatic** (value 0) — The engine will automatically decide if this instance should be predicted or not. Currently, only [`BaseParts`](../classes/BasePart.md) near the local player character's [`Class.Humanoid`](../classes/Humanoid.md) will be predicted within a dynamic radius that grows and shrinks based on the device's capability to handle the simulation load.
- **On** (value 1) — The instance will be predicted. Mismatches in the attributes of this instance between the client and server will cause a rollback and resimulation. If the instance is a [`Class.BasePart`](../classes/BasePart.md), its physics properties will be predicted ahead of the replicated authoritative server state.
- **Off** (value 2) — The instance will **not** be predicted. Regular network ownership semantics apply.
