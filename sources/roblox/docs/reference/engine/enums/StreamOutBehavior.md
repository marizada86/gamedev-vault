---
title: "StreamOutBehavior"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/StreamOutBehavior.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/StreamOutBehavior.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/StreamOutBehavior
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9982650adc310fdc93078466b97d208448c84320b09bb58d193f6f25cebdae11
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# StreamOutBehavior

Determines how content is streamed out from [`Class.Player`](../classes/Player.md) clients.

- **Kind:** enum

## Description

Determines how content is streamed out from [`Class.Player`](../classes/Player.md) clients.

## Items

- **Default** (value 0) — Default behavior (subject to change).
- **LowMemory** (value 1) — Only stream out when memory is low.
- **Opportunistic** (value 2) — Stream out content that is significantly outside of the current [`Class.Workspace.StreamingTargetRadius`](../classes/Workspace.md).
