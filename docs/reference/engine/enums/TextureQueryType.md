---
title: "TextureQueryType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/TextureQueryType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/TextureQueryType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/TextureQueryType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 35c13fb84b026cf4bd8f7449cb83f34e2eb2d0c66c68f53bbbd6ac3d953f6191
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TextureQueryType

Used to get memory information about textures.

- **Kind:** enum

## Description

Used to get memory information about textures.

## Items

- **NonHumanoid** (value 0) — Texture memory for objects other than [`Class.Humanoid`](../classes/Humanoid.md).
- **NonHumanoidOrphaned** (value 1) — Unreferenced texture memory for objects other than [`Class.Humanoid`](../classes/Humanoid.md).
- **Humanoid** (value 2) — Texture memory for [`Class.Humanoid`](../classes/Humanoid.md).
- **HumanoidOrphaned** (value 3) — Unreferenced texture memory for [`Class.Humanoid`](../classes/Humanoid.md).
