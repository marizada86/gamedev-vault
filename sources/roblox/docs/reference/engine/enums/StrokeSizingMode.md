---
title: "StrokeSizingMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/StrokeSizingMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/StrokeSizingMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/StrokeSizingMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 13e59adf214559cf7d986ef101d6c84f20e1613675bf2084ba96bf7b13e28663
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# StrokeSizingMode

Used by [`Class.UIStroke.StrokeSizingMode`](../classes/UIStroke.md) to determine whether the stroke's
[`Thickness`](../classes/UIStroke.md) will be measured in pixels or be relative
to the parent.

- **Kind:** enum

## Description

Used by [`Class.UIStroke.StrokeSizingMode`](../classes/UIStroke.md) to determine whether the stroke's
[`Thickness`](../classes/UIStroke.md) will be measured in pixels or be relative
to the parent.

## Items

- **FixedSize** (value 0) — [`Thickness`](../classes/UIStroke.md) is measured in pixels.
- **ScaledSize** (value 1) — [`Thickness`](../classes/UIStroke.md) is relative to minimum parent width or height. If stroke is on text, thickness is relative to font size.
