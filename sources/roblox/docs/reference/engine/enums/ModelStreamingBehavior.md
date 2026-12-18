---
title: "ModelStreamingBehavior"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ModelStreamingBehavior.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ModelStreamingBehavior.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ModelStreamingBehavior
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 72d90df374e1bc515249d65cf79b92d92e35e0102f93ae080295890e1df159fd
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ModelStreamingBehavior

Controls how [`Models`](../classes/Model.md) are sent to clients in experiences with
instance streaming enabled.

- **Kind:** enum

## Description

Controls how [`Models`](../classes/Model.md) are replicated in experiences when instance
[streaming](../../../workspace/streaming/index.md) is enabled. Only affects
models with [`ModelStreamingMode`](../classes/Model.md) set to
[`Default`](ModelStreamingMode.md)/[`Nonatomic`](ModelStreamingMode.md).

## Items

- **Default** (value 0) — Default behavior (subject to change).
- **Legacy** (value 1) — Models are sent when their parent is sent, typically during player join. Models are never streamed out unless an ancestor of the model is streamed out.
- **Improved** (value 2) — Models are never sent during player join. See [model streaming controls](../../../workspace/streaming/index.md#model-streaming-controls) for detailed behavioral notes.
