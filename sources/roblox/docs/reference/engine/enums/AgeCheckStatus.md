---
title: "AgeCheckStatus"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AgeCheckStatus.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AgeCheckStatus.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AgeCheckStatus
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: efe524ad5a827ecf07bece7530e6228602c472f5247e4c04fc8378aedb81f0a1
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AgeCheckStatus

Indicates whether a player has completed age verification.

- **Kind:** enum

## Description

Result of a player's age verification check. Used by
[`Class.Player.AgeChecked`](../classes/Player.md), which defaults to [`Enum.AgeCheckStatus.Unchecked`](AgeCheckStatus.md)
and transitions to [`Enum.AgeCheckStatus.Checked`](AgeCheckStatus.md) when the player completes the
age verification flow from [`Class.Player:PromptAgeCheck()`](../classes/Player.md).

## Items

- **Unchecked** (value 0) — The player has not yet completed age verification.
- **Checked** (value 1) — The player has successfully completed age verification.
