---
title: "ListenerType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ListenerType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ListenerType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ListenerType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: daf29a9381896fd5ed368a8105c1f5cf9ddf337fc9abc9801efd174701be146d
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ListenerType

Defines where and how the listener is positioned when picking up spatial
audio.

- **Kind:** enum

## Description

Defines where and how the listener is positioned when picking up spatial
audio. Used in [`Class.SoundService.SetListener`](../classes/SoundService.md) and
[`Class.SoundService.GetListener`](../classes/SoundService.md).

## Items

- **Camera** (value 0) — Uses the world CFrame of `workspace.CurrentCamera`.
- **CFrame** (value 1) — Uses a specified world CFrame.
- **ObjectPosition** (value 2) — Uses the world position of an instance and the rotation of `workspace.CurrentCamera`.
- **ObjectCFrame** (value 3) — Uses the world CFrame from an instance.
