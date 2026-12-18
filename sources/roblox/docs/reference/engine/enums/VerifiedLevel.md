---
title: "VerifiedLevel"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/VerifiedLevel.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/VerifiedLevel.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/VerifiedLevel
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d8f30487471ae36fce19942cab2655b0501335eeba4d0c7f376ee7a0c5c10e37
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# VerifiedLevel

Specifies the level of player verification required by
[`Class.Player:IsVerified()`](../classes/Player.md).

- **Kind:** enum

## Description

Specifies the level of player verification required by
[`Class.Player:IsVerified()`](../classes/Player.md).

Each level is a threshold that Roblox evaluates from how a player has verified
their account, using real-world signals such as a phone number or government
ID. `High` requires stronger verification than `Low`, so a player who meets
`High` also meets `Low`. Methods that count for various verification levels
may change over time.

###### Telling players how to verify

When a player doesn't meet the level that a feature requires, tell them that
the feature needs a verified account and that they can verify from
**Settings** > **Account Info** on Roblox. Don't promise that a specific
method, such as adding a phone number, unlocks the feature, because one method
might not meet the level you check.

## Items

- **Low** (value 0) — Requires the player to meet the lower verification threshold. Suited to standard features where the goal is to deter alternate accounts, such as trading. This is the default value for [`Class.Player:IsVerified()`](../classes/Player.md).
- **High** (value 1) — Requires the player to meet the higher verification threshold, which needs stronger verification than `Low`. Suited to high-stakes features, such as ranked matchmaking queues.
