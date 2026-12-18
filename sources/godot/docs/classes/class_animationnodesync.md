---
title: "AnimationNodeSync"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_animationnodesync.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_animationnodesync.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_animationnodesync.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: edd8767f56053b992920fcaab562e6243be5d265becd993183b4e0776dab8c86
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AnimationNodeSync

**Inherits:** [AnimationNode](class_animationnode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [AnimationNodeAdd2](class_animationnodeadd2.md), [AnimationNodeAdd3](class_animationnodeadd3.md), [AnimationNodeBlend2](class_animationnodeblend2.md), [AnimationNodeBlend3](class_animationnodeblend3.md), [AnimationNodeOneShot](class_animationnodeoneshot.md), [AnimationNodeSub2](class_animationnodesub2.md), [AnimationNodeTransition](class_animationnodetransition.md)

Base class for [AnimationNode](class_animationnode.md)s with multiple input ports that must be synchronized.

## Description

An animation node used to combine, mix, or blend two or more animations together while keeping them synchronized within an [AnimationTree](class_animationtree.md).

## Tutorials

- [Using AnimationTree](../tutorials/animation/animation_tree.md)

## Properties

| [bool](class_bool.md) | [sync](class_animationnodesync.md) | `false` |
| --- | --- | --- |

----

## Property Descriptions

[bool](class_bool.md) **sync** = `false` [🔗](class_animationnodesync.md)

- |void| **set_use_sync**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_using_sync**()

If `false`, the blended animations' frame are stopped when the blend value is `0`.

If `true`, forcing the blended animations to advance frame.
