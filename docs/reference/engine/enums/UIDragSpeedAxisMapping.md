---
title: "UIDragSpeedAxisMapping"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/UIDragSpeedAxisMapping.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/UIDragSpeedAxisMapping.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/UIDragSpeedAxisMapping
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 91e0881d35a582d2d577f50fee989c566347f1b7890ea07ff7ab08271ce84d2d
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# UIDragSpeedAxisMapping

Used with [`Class.UIDragDetector.UIDragSpeedAxisMapping`](../classes/UIDragDetector.md) to determine the
**X**/**Y** dimension dragging speeds.

- **Kind:** enum

## Description

Used with [`Class.UIDragDetector.UIDragSpeedAxisMapping`](../classes/UIDragDetector.md) to determine the
**X**/**Y** dimension dragging speeds, based on the detector's
[`SelectionModeDragSpeed`](../classes/UIDragDetector.md).

## Items

- **XY** (value 0) — Default setting for a detector's [`UIDragSpeedAxisMapping`](../classes/UIDragDetector.md) where the **X** and **Y** axis speeds are based off the **X** and **Y** [`Scale`](../datatypes/UDim.md)/[`Offset`](../datatypes/UDim.md) values respectively.
- **XX** (value 1) — Both the **X** and **Y** axis speeds are based off the **X** axis for [`Scale`](../datatypes/UDim.md), while the [`Offset`](../datatypes/UDim.md) values still apply to their respective axis.
- **YY** (value 2) — Both the **X** and **Y** axis speeds are based off the **Y** axis for [`Scale`](../datatypes/UDim.md), while the [`Offset`](../datatypes/UDim.md) values still apply to their respective axis.
