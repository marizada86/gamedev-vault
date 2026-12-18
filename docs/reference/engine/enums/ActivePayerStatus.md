---
title: "ActivePayerStatus"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ActivePayerStatus.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ActivePayerStatus.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ActivePayerStatus
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d960ca6e7f30e646cb3d0a1c6202d9022c3902e1b867a97ec172840a88701f6c
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ActivePayerStatus

Describes a player's payer status bucket for the current experience.

- **Kind:** enum

## Description

The `ActivePayerStatus` enum describes a player's payer status bucket for the
current experience.

## Items

- **Unknown** (value 0) — Segment data is unavailable.
- **Never** (value 1) — The player has not made a qualifying purchase in the experience.
- **Lapsed** (value 2) — The player has previously spent in the experience but is not currently an active payer.
- **Casual50Percent** (value 3) — The player is in the casual payer bucket for the experience.
- **Intermediate35Percent** (value 4) — The player is in the intermediate payer bucket for the experience.
- **Top15Percent** (value 5) — The player is in the top payer bucket for the experience.
