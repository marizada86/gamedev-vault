---
title: "UIDragDetectorBoundingBehavior"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/UIDragDetectorBoundingBehavior.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/UIDragDetectorBoundingBehavior.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/UIDragDetectorBoundingBehavior
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 178da0c92df6d065bb1339ca9060c00f952d8d634522ca7b597534f05b91eee1
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# UIDragDetectorBoundingBehavior

Used with [`Class.UIDragDetector`](../classes/UIDragDetector.md) to determine bounding behavior of the dragged
UI object when [`Class.UIDragDetector.BoundingUI`](../classes/UIDragDetector.md) is set.

- **Kind:** enum

## Description

Used with [`Class.UIDragDetector`](../classes/UIDragDetector.md) to determine bounding behavior of the dragged
UI object when [`Class.UIDragDetector.BoundingUI`](../classes/UIDragDetector.md) is set.

## Items

- **Automatic** (value 0) — Mimics **EntireObject** behavior for a UI object that's entirely contained by the [`BoundingUI`](../classes/UIDragDetector.md), or else **HitPoint** for a UI object that's partially outside the [`BoundingUI`](../classes/UIDragDetector.md).
- **EntireObject** (value 1) — Bounds the entire dragged UI object within the [`BoundingUI`](../classes/UIDragDetector.md).
- **HitPoint** (value 2) — Bounds the dragged UI only by the exact hit/grab point and its respective position after translation/rotation.
