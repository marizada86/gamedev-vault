---
title: "ModelStreamingMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ModelStreamingMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ModelStreamingMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ModelStreamingMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 75f5ca89f9dfd1d7eb653e39517777deef419b2e3d18ba304f79881ce352d180
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ModelStreamingMode

Controls stream in and out behavior of a model.

- **Kind:** enum

## Description

Controls how model is streamed in and out when used in an experience that is
streaming enabled. Has no effect when experience is not streaming enabled.

## Items

- **Default** (value 0) — Default behavior (subject to change).
- **Atomic** (value 1) — The [`Class.Model`](../classes/Model.md) and all of its descendants are streamed in/out together. For streaming in, this applies when **any** descendant [`Class.BasePart`](../classes/BasePart.md) is eligible for streaming in. For streaming out, this applies when **all** descendant [`BaseParts`](../classes/BasePart.md) are eligible for streaming out.
- **Persistent** (value 2) — Persistent models are sent as a complete atomic unit soon after the player joins and before the [`Class.Workspace.PersistentLoaded`](../classes/Workspace.md) event fires. Persistent models and their descendants are never streamed out.
- **PersistentPerPlayer** (value 3) — Behaves as a persistent model for players that have been added using [`Class.Model:AddPersistentPlayer()`](../classes/Model.md). For other players, behavior is the same as `Atomic`. You can revert a model from player persistence via [`Class.Model:RemovePersistentPlayer()`](../classes/Model.md).
- **Nonatomic** (value 4) — When a nonatomic model is streamed, descendants are also sent, except for part descendants. Nonatomic models that are not descendants of parts are sent during experience loading.
