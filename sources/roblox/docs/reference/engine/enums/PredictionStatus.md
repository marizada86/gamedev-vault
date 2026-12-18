---
title: "PredictionStatus"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/PredictionStatus.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/PredictionStatus.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/PredictionStatus
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4c93559987538a577d444ab97f605420a1ea22986db9a1e1eae5dfd973c27dab
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PredictionStatus

Enum used with [`Class.RunService:GetPredictionStatus()`](../classes/RunService.md) to check the status of
a specific instance.

- **Kind:** enum

## Description

Enum used with [`Class.RunService:GetPredictionStatus()`](../classes/RunService.md) to check the status of
a specific instance.

This prediction status can be used to determine whether any associated scripts
should run. If the status is `Authoritative` or `Predicted`, such scripts
should run, since the local node is either the authority for the instance or
is predicting it. If the status is `None`, such scripts do not need to run.

## Items

- **Authoritative** (value 0) — This instance is authoritative.
- **Predicted** (value 1) — This instance is being predicted.
- **None** (value 2) — The instance will not be resimulated; classic simulation rules apply instead.
