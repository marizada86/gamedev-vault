---
title: "DragDetectorPermissionPolicy"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/DragDetectorPermissionPolicy.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/DragDetectorPermissionPolicy.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/DragDetectorPermissionPolicy
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d7d9996f84ee88711bd2171c2ed35dadb5a0403e3ed6af6981554f8f03f19077
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DragDetectorPermissionPolicy

Used to control the permission level for which players can interact with a
[`Class.DragDetector`](../classes/DragDetector.md).

- **Kind:** enum

## Description

Used to control the permission level for which players can interact with a
[`Class.DragDetector`](../classes/DragDetector.md) through its
[`PermissionPolicy`](../classes/DragDetector.md) property.

## Items

- **Nobody** (value 0) — No players can interact with the [`Class.DragDetector`](../classes/DragDetector.md).
- **Everybody** (value 1) — All players can interact with the [`Class.DragDetector`](../classes/DragDetector.md).
- **Scriptable** (value 2) — Invokes the function registered via [`Class.DragDetector:SetPermissionPolicyFunction()`](../classes/DragDetector.md), enabling/disabling the detector based on whether the function returns `true` or `false`.
