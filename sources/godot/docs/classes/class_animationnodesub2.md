---
title: "AnimationNodeSub2"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_animationnodesub2.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_animationnodesub2.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_animationnodesub2.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0749252a385c979b239fb8f0b51ba2074cd0b80d7f2a6ae7d93911b230ca5a0f
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AnimationNodeSub2

**Inherits:** [AnimationNodeSync](class_animationnodesync.md) **<** [AnimationNode](class_animationnode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Blends two animations subtractively inside of an [AnimationNodeBlendTree](class_animationnodeblendtree.md).

## Description

A resource to add to an [AnimationNodeBlendTree](class_animationnodeblendtree.md). Blends two animations subtractively based on the amount value.

This animation node is usually used for pre-calculation to cancel out any extra poses from the animation for the "add" animation source in [AnimationNodeAdd2](class_animationnodeadd2.md) or [AnimationNodeAdd3](class_animationnodeadd3.md).

In general, the blend value should be in the `[0.0, 1.0]` range, but values outside of this range can be used for amplified or inverted animations.

**Note:** This calculation is different from using a negative value in [AnimationNodeAdd2](class_animationnodeadd2.md), since the transformation matrices do not satisfy the commutative law. **AnimationNodeSub2** multiplies the transformation matrix of the inverted animation from the left side, while negative [AnimationNodeAdd2](class_animationnodeadd2.md) multiplies it from the right side.

## Tutorials

- [AnimationTree](../tutorials/animation/animation_tree.md)
