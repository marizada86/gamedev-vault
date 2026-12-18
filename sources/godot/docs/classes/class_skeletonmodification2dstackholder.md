---
title: "SkeletonModification2DStackHolder"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_skeletonmodification2dstackholder.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_skeletonmodification2dstackholder.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_skeletonmodification2dstackholder.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6039159fe4ee94fc1e64a12fc4bb3aa3bdae5966c86b11c8ed5b4547ec132d72
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# SkeletonModification2DStackHolder

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [SkeletonModification2D](class_skeletonmodification2d.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A modification that holds and executes a [SkeletonModificationStack2D](class_skeletonmodificationstack2d.md).

## Description

This [SkeletonModification2D](class_skeletonmodification2d.md) holds a reference to a [SkeletonModificationStack2D](class_skeletonmodificationstack2d.md), allowing you to use multiple modification stacks on a single [Skeleton2D](class_skeleton2d.md).

**Note:** The modifications in the held [SkeletonModificationStack2D](class_skeletonmodificationstack2d.md) will only be executed if their execution mode matches the execution mode of the SkeletonModification2DStackHolder.

## Methods

| [SkeletonModificationStack2D](class_skeletonmodificationstack2d.md) | [get_held_modification_stack](class_skeletonmodification2dstackholder.md)() \|const\| |
| --- | --- |
| \|void\| | [set_held_modification_stack](class_skeletonmodification2dstackholder.md)(held_modification_stack\: [SkeletonModificationStack2D](class_skeletonmodificationstack2d.md)) |

----

## Method Descriptions

[SkeletonModificationStack2D](class_skeletonmodificationstack2d.md) **get_held_modification_stack**() |const| [🔗](class_skeletonmodification2dstackholder.md)

Returns the [SkeletonModificationStack2D](class_skeletonmodificationstack2d.md) that this modification is holding.

----

|void| **set_held_modification_stack**(held_modification_stack\: [SkeletonModificationStack2D](class_skeletonmodificationstack2d.md)) [🔗](class_skeletonmodification2dstackholder.md)

Sets the [SkeletonModificationStack2D](class_skeletonmodificationstack2d.md) that this modification is holding. This modification stack will then be executed when this modification is executed.
