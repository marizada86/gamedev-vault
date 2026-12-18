---
title: "AnimationValueNodeType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AnimationValueNodeType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AnimationValueNodeType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AnimationValueNodeType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 383270bdf94ebe656e333a3f0b3837a6ea3f0f1f4400a822a63b7d04ec5b9c8e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AnimationValueNodeType

Specifies the type of an animation graph value node, determining how it
computes the value it publishes.

- **Kind:** enum

## Description

Used by [`Class.AnimationValueNodeDefinition.NodeType`](../classes/AnimationValueNodeDefinition.md) to define how a node in
an animation graph computes a value. Unlike an [`Enum.AnimationNodeType`](AnimationNodeType.md) node,
a value node has no pose output: it publishes a single value that other nodes
read by wiring one of their properties to it.

###### ExpressionNode

*[image not included: Expression node]*

Evaluates a single authored Luau expression and publishes its result as the
node's output.

###### Inputs

- None. An expression reads graph parameters by name instead of through fixed
  input pins.

###### Properties

| Property       | Type   | Description                                                          |
| -------------- | ------ | -------------------------------------------------------------------- |
| **Expression** | String | The Luau expression source to evaluate. Defaults to an empty string. |

See [Graph Editor expressions](../../../animation/expressions.md) for
expression syntax and authoring.

###### InvalidNode

The default unassigned type indicating a value node has not been configured.

## Items

- **Invalid** (value 0) — The default unassigned type indicating a value node has not been configured.
- **Expression** (value 1) — A value node that evaluates a [Luau expression](../../../animation/expressions.md) and publishes its result.
