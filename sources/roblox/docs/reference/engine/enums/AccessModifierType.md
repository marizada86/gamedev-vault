---
title: "AccessModifierType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AccessModifierType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AccessModifierType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AccessModifierType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f130d6fdeb63aa7e532cf949263f0e5cc45e7f7ed4ee3aa6c15ee46be0c01058
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AccessModifierType

Determines whether an [`Class.AudioDeviceInput`](../classes/AudioDeviceInput.md) user ID access list acts as an
allow-list or a deny-list.

- **Kind:** enum

## Description

Determines whether the user IDs supplied to
[`SetUserIdAccessList()`](../classes/AudioDeviceInput.md) are
treated as an allow-list or a deny-list for hearing a particular
[`Class.AudioDeviceInput`](../classes/AudioDeviceInput.md).

The default [`AccessType`](../classes/AudioDeviceInput.md) is
[`Enum.AccessModifierType.Deny`](AccessModifierType.md), meaning all users can hear the device unless
explicitly excluded.

## Items

- **Allow** (value 0) — User IDs in the access list are permitted to hear the [`Class.AudioDeviceInput`](../classes/AudioDeviceInput.md) - all other users are blocked.
- **Deny** (value 1) — User IDs in the access list are blocked from hearing the [`Class.AudioDeviceInput`](../classes/AudioDeviceInput.md) - all other users are permitted.
