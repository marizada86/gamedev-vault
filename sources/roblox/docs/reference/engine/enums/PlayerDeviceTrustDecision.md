---
title: "PlayerDeviceTrustDecision"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/PlayerDeviceTrustDecision.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/PlayerDeviceTrustDecision.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/PlayerDeviceTrustDecision
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: fb3b9872ae2e18577b9a56d59f6b85733221c579761d2292d59279a8736feb4e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PlayerDeviceTrustDecision

The decision that [`Class.IntegrityService.EvaluatePlayerDeviceTrust`](../classes/IntegrityService.md) returns
for a player.

- **Kind:** enum

## Description

The decision that [`Class.IntegrityService.EvaluatePlayerDeviceTrust`](../classes/IntegrityService.md) returns
in the `Action` field of its result, which tells Roblox whether a player can
stay in the server based on their device trust level.

## Items

- **Accept** (value 0) — The player stays in the server.
- **Reject** (value 1) — The player is disconnected from the server and sees a rejection message.
