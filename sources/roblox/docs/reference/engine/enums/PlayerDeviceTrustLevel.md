---
title: "PlayerDeviceTrustLevel"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/PlayerDeviceTrustLevel.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/PlayerDeviceTrustLevel.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/PlayerDeviceTrustLevel
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 81be3eaf553b78502b730799f2b26ab2f611838498bb2abb42ab23a0ddbd7d60
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PlayerDeviceTrustLevel

The trust level of a player's device.

- **Kind:** enum

## Description

The trust level of a player's device as reported by
[`Class.Player.DeviceTrustLevel`](../classes/Player.md). The trust level describes the device, not the
player or their account.

## Items

- **Pending** (value 0) — Roblox is still checking the device. Every player starts at this level, and some players might stay at it for the whole session.
- **Unknown** (value 1) — Roblox can't tell whether the device is trusted, because the player is on an unsupported platform or an error occurred on the Roblox side. The device might or might not be trustworthy.
- **None** (value 2) — The device failed the check, or the player is on a platform that can't be verified.
- **Standard** (value 3) — The device passed some of the checks, but not all of them.
- **Full** (value 4) — The device passed every check.
