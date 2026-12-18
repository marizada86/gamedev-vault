---
title: "FrustumStreamingMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/FrustumStreamingMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/FrustumStreamingMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/FrustumStreamingMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f50e4d3fbb35340a036e5a2a8426d03b480f6a618b0136b3cc11aea54a66fc32
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# FrustumStreamingMode

Used with [`Class.Player.FrustumStreaming`](../classes/Player.md) to control the engine's instance
streaming behavior for their camera view

- **Kind:** enum

## Description

Used with [`Class.Player.FrustumStreaming`](../classes/Player.md) to control the engine's instance
streaming behavior for their camera view

## Items

- **Default** (value 0) — Default behavior, currently equivalent to `Disabled`.
- **Enabled** (value 1) — Always stream camera view.
- **Disabled** (value 2) — Disable camera view streaming.
- **Automatic** (value 3) — Allow the engine to decide when to stream the camera view based client ability and gameplay factors.
