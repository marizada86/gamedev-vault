---
title: "AudioApiRollout"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AudioApiRollout.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AudioApiRollout.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AudioApiRollout
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9c78e5d382e4116669a3922338d8fb63defcf2988c2fc8e0425bdba23ba25c5c
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AudioApiRollout

Used to determine whether voice chat is represented and controlled by
[`Class.AudioDeviceInput`](../classes/AudioDeviceInput.md) objects.

- **Kind:** enum

## Description

Used to determine whether voice chat is represented and controlled by
[`Class.AudioDeviceInput`](../classes/AudioDeviceInput.md) objects.

## Items

- **Disabled** (value 0) — Voice chat will use an internal voice chat implementation that is automatic and hidden.
- **Automatic** (value 1) — Currently means the same thing as `Disabled`, but will be updated to mean `Enabled` in the future.
- **Enabled** (value 2) — Voice chat can be customized or controlled via [`AudioDeviceInputs`](../classes/AudioDeviceInput.md).
