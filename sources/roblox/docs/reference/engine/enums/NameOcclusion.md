---
title: "NameOcclusion"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/NameOcclusion.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/NameOcclusion.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/NameOcclusion
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3f0a30a873b109949de98ff42daad611c4baedbfeff984f050af405b29da9ffb
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# NameOcclusion

The NameOcclusion Enum is used to set the [`Class.Humanoid.NameOcclusion`](../classes/Humanoid.md)
property.

- **Kind:** enum

## Description

`NameOcclusion` controls whether overhead name labels on [`Class.Humanoid`](../classes/Humanoid.md)
characters are hidden when solid geometry blocks the line of sight between the
viewer and the character. When the local player's
[`Class.Humanoid.NameOcclusion`](../classes/Humanoid.md) is set to `EnemyOcclusion` or `OccludeAll`, the
engine performs a raycast; if the character's head is behind a solid part, the
name label is not rendered for that frame. Setting the value to `NoOcclusion`
skips the raycast entirely and names are always visible regardless of
intervening geometry.

## Items

- **NoOcclusion** (value 0) — Do not occlude (hide) any humanoid names.
- **EnemyOcclusion** (value 1) — Occlude (hide) all enemy humanoid names.
- **OccludeAll** (value 2) — Occlude (hide) all humanoid names.
