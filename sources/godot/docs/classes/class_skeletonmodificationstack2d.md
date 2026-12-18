---
title: "SkeletonModificationStack2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_skeletonmodificationstack2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_skeletonmodificationstack2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_skeletonmodificationstack2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5802949f5b9c49f60b67c8abb5d0bb58bb3bbc877496146fc6437371a8519b88
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# SkeletonModificationStack2D

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A resource that holds a stack of [SkeletonModification2D](class_skeletonmodification2d.md)s.

## Description

This resource is used by the Skeleton and holds a stack of [SkeletonModification2D](class_skeletonmodification2d.md)s.

This controls the order of the modifications and how they are applied. Modification order is especially important for full-body IK setups, as you need to execute the modifications in the correct order to get the desired results. For example, you want to execute a modification on the spine *before* the arms on a humanoid skeleton.

This resource also controls how strongly all of the modifications are applied to the [Skeleton2D](class_skeleton2d.md).

## Properties

| [bool](class_bool.md) | [enabled](class_skeletonmodificationstack2d.md) | `false` |
| --- | --- | --- |
| [int](class_int.md) | [modification_count](class_skeletonmodificationstack2d.md) | `0` |
| [float](class_float.md) | [strength](class_skeletonmodificationstack2d.md) | `1.0` |

## Methods

| \|void\| | [add_modification](class_skeletonmodificationstack2d.md)(modification\: [SkeletonModification2D](class_skeletonmodification2d.md)) |
| --- | --- |
| \|void\| | [delete_modification](class_skeletonmodificationstack2d.md)(mod_idx\: [int](class_int.md)) |
| \|void\| | [enable_all_modifications](class_skeletonmodificationstack2d.md)(enabled\: [bool](class_bool.md)) |
| \|void\| | [execute](class_skeletonmodificationstack2d.md)(delta\: [float](class_float.md), execution_mode\: [int](class_int.md)) |
| [bool](class_bool.md) | [get_is_setup](class_skeletonmodificationstack2d.md)() \|const\| |
| [SkeletonModification2D](class_skeletonmodification2d.md) | [get_modification](class_skeletonmodificationstack2d.md)(mod_idx\: [int](class_int.md)) \|const\| |
| [Skeleton2D](class_skeleton2d.md) | [get_skeleton](class_skeletonmodificationstack2d.md)() \|const\| |
| \|void\| | [set_modification](class_skeletonmodificationstack2d.md)(mod_idx\: [int](class_int.md), modification\: [SkeletonModification2D](class_skeletonmodification2d.md)) |
| \|void\| | [setup](class_skeletonmodificationstack2d.md)() |

----

## Property Descriptions

[bool](class_bool.md) **enabled** = `false` [🔗](class_skeletonmodificationstack2d.md)

- |void| **set_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_enabled**()

If `true`, the modifications in the stack will be called. This is handled automatically through the [Skeleton2D](class_skeleton2d.md) node.

----

[int](class_int.md) **modification_count** = `0` [🔗](class_skeletonmodificationstack2d.md)

- |void| **set_modification_count**(value\: [int](class_int.md))
- [int](class_int.md) **get_modification_count**()

The number of modifications in the stack.

----

[float](class_float.md) **strength** = `1.0` [🔗](class_skeletonmodificationstack2d.md)

- |void| **set_strength**(value\: [float](class_float.md))
- [float](class_float.md) **get_strength**()

The interpolation strength of the modifications in stack. A value of `0` will make it where the modifications are not applied, a strength of `0.5` will be half applied, and a strength of `1` will allow the modifications to be fully applied and override the [Skeleton2D](class_skeleton2d.md) [Bone2D](class_bone2d.md) poses.

----

## Method Descriptions

|void| **add_modification**(modification\: [SkeletonModification2D](class_skeletonmodification2d.md)) [🔗](class_skeletonmodificationstack2d.md)

Adds the passed-in [SkeletonModification2D](class_skeletonmodification2d.md) to the stack.

----

|void| **delete_modification**(mod_idx\: [int](class_int.md)) [🔗](class_skeletonmodificationstack2d.md)

Deletes the [SkeletonModification2D](class_skeletonmodification2d.md) at the index position `mod_idx`, if it exists.

----

|void| **enable_all_modifications**(enabled\: [bool](class_bool.md)) [🔗](class_skeletonmodificationstack2d.md)

Enables all [SkeletonModification2D](class_skeletonmodification2d.md)s in the stack.

----

|void| **execute**(delta\: [float](class_float.md), execution_mode\: [int](class_int.md)) [🔗](class_skeletonmodificationstack2d.md)

Executes all of the [SkeletonModification2D](class_skeletonmodification2d.md)s in the stack that use the same execution mode as the passed-in `execution_mode`, starting from index `0` to [modification_count](class_skeletonmodificationstack2d.md).

**Note:** The order of the modifications can matter depending on the modifications. For example, modifications on a spine should operate before modifications on the arms in order to get proper results.

----

[bool](class_bool.md) **get_is_setup**() |const| [🔗](class_skeletonmodificationstack2d.md)

Returns a boolean that indicates whether the modification stack is setup and can execute.

----

[SkeletonModification2D](class_skeletonmodification2d.md) **get_modification**(mod_idx\: [int](class_int.md)) |const| [🔗](class_skeletonmodificationstack2d.md)

Returns the [SkeletonModification2D](class_skeletonmodification2d.md) at the passed-in index, `mod_idx`.

----

[Skeleton2D](class_skeleton2d.md) **get_skeleton**() |const| [🔗](class_skeletonmodificationstack2d.md)

Returns the [Skeleton2D](class_skeleton2d.md) node that the SkeletonModificationStack2D is bound to.

----

|void| **set_modification**(mod_idx\: [int](class_int.md), modification\: [SkeletonModification2D](class_skeletonmodification2d.md)) [🔗](class_skeletonmodificationstack2d.md)

Sets the modification at `mod_idx` to the passed-in modification, `modification`.

----

|void| **setup**() [🔗](class_skeletonmodificationstack2d.md)

Sets up the modification stack so it can execute. This function should be called by [Skeleton2D](class_skeleton2d.md) and shouldn't be manually called unless you know what you are doing.
