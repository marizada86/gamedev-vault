---
title: "AnimationNodeBlendMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AnimationNodeBlendMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AnimationNodeBlendMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AnimationNodeBlendMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2dba6c9d07dc1a96f4626fee3ef4c97e3ebda9cc7937099dce6f9ded5493cfc6
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AnimationNodeBlendMode

Specifies the blend operation a node uses to layer one pose over another.

- **Kind:** enum

## Description

Used by the [`Enum.AnimationNodeType.OneShotNode`](AnimationNodeType.md) to choose the blend operation
applied to its one-shot input as it layers over the base input, and by each
layer input of a [`Enum.AnimationNodeType.CompositeNode`](AnimationNodeType.md) to choose how that
layer combines with the pose accumulated so far. Mirrors the behavior of the
[`Enum.AnimationNodeType.OverNode`](AnimationNodeType.md), [`Enum.AnimationNodeType.AddNode`](AnimationNodeType.md), and
[`Enum.AnimationNodeType.SubtractNode`](AnimationNodeType.md) nodes.

## Items

- **Over** (value 0) — Composites the layer pose on top of the accumulated pose, replacing it by the current blend weight.
- **Add** (value 1) — Adds the layer pose to the accumulated pose as an additive layer scaled by the current blend weight.
- **Subtract** (value 2) — Subtracts the layer pose from the accumulated pose scaled by the current blend weight.
