---
title: "ListenerPositionType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ListenerPositionType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ListenerPositionType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ListenerPositionType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d34e8ec112e8924c24c4d961e58bf782af2fe2e2a5e2eb56f6c5f02fe11122a9
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ListenerPositionType

Defines where and how an [`Class.AudioListener`](../classes/AudioListener.md) is positioned when receiving
spatial audio.

- **Kind:** enum

## Description

Defines where and how an [`Class.AudioListener`](../classes/AudioListener.md) is positioned when receiving
spatial audio.

## Items

- **Parent** (value 0) — Uses the position and orientation of the [`Class.AudioListener`](../classes/AudioListener.md)'s parent [`Class.Instance`](../classes/Instance.md).
- **Instance** (value 1) — Uses the position and orientation of the [`Class.Instance`](../classes/Instance.md) specified by [`Class.AudioListener.PositionInstance`](../classes/AudioListener.md).
