---
title: "AnimationValueNodeDefinition"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AnimationValueNodeDefinition.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AnimationValueNodeDefinition.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AnimationValueNodeDefinition
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6e7298cca83ccfc240f1fe535bdb069e4b5b759dd01e4421d2388cbd0ac6ee63
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AnimationValueNodeDefinition

A node within an animation graph that outputs one or more values instead of an
animation pose.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

Represents a node in an animation graph that outputs one or more values
instead of an animation pose, unlike [`Class.AnimationNodeDefinition`](AnimationNodeDefinition.md). Each
output is exposed as a child [`Class.AnimationValueOutputDefinition`](AnimationValueOutputDefinition.md) instance;
other nodes consume it by pointing an [`Class.ObjectValue`](ObjectValue.md) wire at that
instance.

## Properties

### AnimationValueNodeDefinition.NodeId

A string that uniquely identifies this node within its animation graph.

A unique identifier used to reference this node among the other nodes in
its graph. Defaults to an empty string.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### AnimationValueNodeDefinition.NodeType

The kind of node this definition represents within its animation graph.

Determines how the node computes the value it publishes (see
[`Enum.AnimationValueNodeType`](../enums/AnimationValueNodeType.md)). Defaults to
[`Invalid`](../enums/AnimationValueNodeType.md).

- **Type:** `AnimationValueNodeType`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Animation
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation
