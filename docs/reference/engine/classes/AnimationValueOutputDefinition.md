---
title: "AnimationValueOutputDefinition"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AnimationValueOutputDefinition.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AnimationValueOutputDefinition.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AnimationValueOutputDefinition
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f89cfbb20b00f77bfacc360bd45428fa71eb538925084cceab5ac397ee8d241a
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AnimationValueOutputDefinition

A single output endpoint produced by an [`Class.AnimationValueNodeDefinition`](AnimationValueNodeDefinition.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

Represents a single value published by an
[`Class.AnimationValueNodeDefinition`](AnimationValueNodeDefinition.md), parented to the value node that produces
it. It carries no data of its own; other nodes in the graph consume the value
by pointing an [`Class.ObjectValue`](ObjectValue.md) wire at this instance.
