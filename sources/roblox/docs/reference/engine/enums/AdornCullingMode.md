---
title: "AdornCullingMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AdornCullingMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AdornCullingMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AdornCullingMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: bf47b8dec471924bf0ce1e82be29f7b62e1e499c70116f8528f6a10966a38f10
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AdornCullingMode

Culling method used for adornments.

- **Kind:** enum

## Description

Used by [`Class.HandleAdornment`](../classes/HandleAdornment.md) to determine how it is culled.

## Items

- **Automatic** (value 0) — Automatically culls adornment based on distance.
- **Never** (value 1) — Never culls adornment. Adornment is always visible.
