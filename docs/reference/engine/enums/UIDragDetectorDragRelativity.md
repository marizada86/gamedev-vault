---
title: "UIDragDetectorDragRelativity"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/UIDragDetectorDragRelativity.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/UIDragDetectorDragRelativity.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/UIDragDetectorDragRelativity
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7e5f9a397b7d1bebc7ef286adcd81f3fdbb2f20efc65c0859da30cb4fcd97d81
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# UIDragDetectorDragRelativity

Used with [`Class.DragDetector`](../classes/DragDetector.md) to set the paradigm which defines the
relativity of inputs/outputs from a custom drag function.

- **Kind:** enum

## Description

Used with [`Class.DragDetector`](../classes/DragDetector.md) to set the paradigm which defines the
relativity of inputs/outputs from a custom drag function registered through
[`SetDragStyleFunction()`](../classes/UIDragDetector.md) or
[`AddConstraintFunction()`](../classes/UIDragDetector.md).

## Items

- **Absolute** (value 0) — Designates the input and return values as the absolute target position/rotation in the space defined by [`DragSpace`](../classes/UIDragDetector.md).
- **Relative** (value 1) — Designates the input and return values as the change from the current position/rotation in the space defined by [`DragSpace`](../classes/UIDragDetector.md).
