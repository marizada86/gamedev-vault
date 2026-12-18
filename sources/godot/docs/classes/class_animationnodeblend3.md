---
title: "AnimationNodeBlend3"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_animationnodeblend3.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_animationnodeblend3.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_animationnodeblend3.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a7ce1671f8d4491bba9ea7f3791d7f0b0c3fe72e59672054cc5bebd56108ada9
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AnimationNodeBlend3

**Inherits:** [AnimationNodeSync](class_animationnodesync.md) **<** [AnimationNode](class_animationnode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Blends two of three animations linearly inside of an [AnimationNodeBlendTree](class_animationnodeblendtree.md).

## Description

A resource to add to an [AnimationNodeBlendTree](class_animationnodeblendtree.md). Blends two animations out of three linearly out of three based on the amount value.

This animation node has three inputs:

- The base animation to blend with

- A "-blend" animation to blend with when the blend amount is negative value

- A "+blend" animation to blend with when the blend amount is positive value

In general, the blend value should be in the `[-1.0, 1.0]` range. Values outside of this range can blend amplified animations, however, [AnimationNodeAdd3](class_animationnodeadd3.md) works better for this purpose.

## Tutorials

- [Using AnimationTree](../tutorials/animation/animation_tree.md)
