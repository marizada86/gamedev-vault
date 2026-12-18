---
title: "AdUnitStatus"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AdUnitStatus.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AdUnitStatus.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AdUnitStatus
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d8ae8bd9b9d875dab40beec529c6be17554c6cb411abc526b216d40f984ebc5e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AdUnitStatus

Exposes the status of an immersive ad.

- **Kind:** enum

## Description

Exposes the status of an immersive ad.

## Items

- **Inactive** (value 0) — The ad unit isn't currently serving an ad and it may be configured incorrectly. An [`Class.AdGui`](../classes/AdGui.md) with this status will display its fallback image.
- **Active** (value 1) — The ad unit is currently serving an ad. Players will observe sponsored content in an [`Class.AdGui`](../classes/AdGui.md) and an [`Class.AdPortal`](../classes/AdPortal.md) will teleport users that walk through.
