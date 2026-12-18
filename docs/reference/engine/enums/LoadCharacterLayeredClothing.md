---
title: "LoadCharacterLayeredClothing"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/LoadCharacterLayeredClothing.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/LoadCharacterLayeredClothing.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/LoadCharacterLayeredClothing
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 265873287f9a95a14d849af51466e7fcd59ef625576198cdf89209bb7e6e07bf
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# LoadCharacterLayeredClothing

Indicates whether characters spawning into an experience will have layered
clothing accessories equipped on them.

- **Kind:** enum

## Description

Indicates whether characters spawning into an experience will have layered
clothing accessories equipped on them (Although
[`Enum.MeshPartHeadsAndAccessories`](MeshPartHeadsAndAccessories.md) also need to be enabled). This is set in
[`Class.StarterPlayer.LoadCharacterLayeredClothing`](../classes/StarterPlayer.md).

## Items

- **Default** (value 0) — The behavior of the default setting is not constant. It can mean Disabled or Enabled depending on what the global back-end flag settings are currently.
- **Disabled** (value 1) — This means layered clothing will not be equipped on characters in the experience.
- **Enabled** (value 2) — This means layered clothing will be equipped on characters in the experience (Although [`Enum.MeshPartHeadsAndAccessories`](MeshPartHeadsAndAccessories.md) also need to be enabled for the experience).
