---
title: "AdUIType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AdUIType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AdUIType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AdUIType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8f213a3442e646b9d1f36a8e106f6f826633bb7d3c33e930ffd98f985901bc0f
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AdUIType

Describes the type of ad creative currently rendered by an [`Class.AdGui`](../classes/AdGui.md).

- **Kind:** enum

## Description

Describes the type of ad creative that an [`Class.AdGui`](../classes/AdGui.md) is currently rendering
on its surface. Managed by the engine based on the creative asset served to
the ad slot.

## Items

- **None** (value 0) — The [`Class.AdGui`](../classes/AdGui.md) has no ad creative loaded and is not rendering ad content.
- **Image** (value 1) — The [`Class.AdGui`](../classes/AdGui.md) is rendering a static image ad creative.
- **Video** (value 2) — The [`Class.AdGui`](../classes/AdGui.md) is rendering a video ad creative.
