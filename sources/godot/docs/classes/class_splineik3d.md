---
title: "SplineIK3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_splineik3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_splineik3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_splineik3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 91ee8b7c8faceff204e0176f0c61a9d91e101f1f16f40e9620047f373d4c9b5c
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# SplineIK3D

**Inherits:** [ChainIK3D](class_chainik3d.md) **<** [IKModifier3D](class_ikmodifier3d.md) **<** [SkeletonModifier3D](class_skeletonmodifier3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A [SkeletonModifier3D](class_skeletonmodifier3d.md) for aligning bones along a [Path3D](class_path3d.md).

## Description

A [SkeletonModifier3D](class_skeletonmodifier3d.md) for aligning bones along a [Path3D](class_path3d.md). The smoothness of the fitting depends on the [Curve3D.bake_interval](class_curve3d.md).

If you want the [Path3D](class_path3d.md) to attach to a specific bone, it is recommended to place a [ModifierBoneTarget3D](class_modifierbonetarget3d.md) before the **SplineIK3D** in the [SkeletonModifier3D](class_skeletonmodifier3d.md) list (children of the [Skeleton3D](class_skeleton3d.md)), and then place a [Path3D](class_path3d.md) as the [ModifierBoneTarget3D](class_modifierbonetarget3d.md)'s child.

Bone twist is determined based on the [Curve3D.get_point_tilt()](class_curve3d.md).

If the root bone joint and the start point of the [Curve3D](class_curve3d.md) are separated, it assumes that there is a linear line segment between them. This means that the vector pointing toward the start point of the [Curve3D](class_curve3d.md) takes precedence over the shortest intersection point along the [Curve3D](class_curve3d.md).

If the end bone joint exceeds the path length, it is bent as close as possible to the end point of the [Curve3D](class_curve3d.md).

**Note:** All the methods in this class take an `index` parameter. This parameter specifies which setting list entry to return if the IK has multiple entries (e.g. `settings/<index>/root_bone_name`).

## Properties

| [int](class_int.md) | [setting_count](class_splineik3d.md) | `0` |
| --- | --- | --- |

## Methods

| [NodePath](class_nodepath.md) | [get_path_3d](class_splineik3d.md)(index\: [int](class_int.md)) \|const\| |
| --- | --- |
| [int](class_int.md) | [get_tilt_fade_in](class_splineik3d.md)(index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_tilt_fade_out](class_splineik3d.md)(index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_tilt_enabled](class_splineik3d.md)(index\: [int](class_int.md)) \|const\| |
| \|void\| | [set_path_3d](class_splineik3d.md)(index\: [int](class_int.md), path_3d\: [NodePath](class_nodepath.md)) |
| \|void\| | [set_tilt_enabled](class_splineik3d.md)(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [set_tilt_fade_in](class_splineik3d.md)(index\: [int](class_int.md), size\: [int](class_int.md)) |
| \|void\| | [set_tilt_fade_out](class_splineik3d.md)(index\: [int](class_int.md), size\: [int](class_int.md)) |

----

## Property Descriptions

[int](class_int.md) **setting_count** = `0` [🔗](class_splineik3d.md)

- |void| **set_setting_count**(value\: [int](class_int.md))
- [int](class_int.md) **get_setting_count**()

The number of settings.

----

## Method Descriptions

[NodePath](class_nodepath.md) **get_path_3d**(index\: [int](class_int.md)) |const| [🔗](class_splineik3d.md)

Returns the node path of the [Path3D](class_path3d.md) which is describing the path.

----

[int](class_int.md) **get_tilt_fade_in**(index\: [int](class_int.md)) |const| [🔗](class_splineik3d.md)

Returns the tilt interpolation method used between the root bone and the start point of the [Curve3D](class_curve3d.md) when they are apart. See also [set_tilt_fade_in()](class_splineik3d.md).

----

[int](class_int.md) **get_tilt_fade_out**(index\: [int](class_int.md)) |const| [🔗](class_splineik3d.md)

Returns the tilt interpolation method used between the end bone and the end point of the [Curve3D](class_curve3d.md) when they are apart. See also [set_tilt_fade_out()](class_splineik3d.md).

----

[bool](class_bool.md) **is_tilt_enabled**(index\: [int](class_int.md)) |const| [🔗](class_splineik3d.md)

Returns if the tilt property of the [Curve3D](class_curve3d.md) affects the bone twist.

----

|void| **set_path_3d**(index\: [int](class_int.md), path_3d\: [NodePath](class_nodepath.md)) [🔗](class_splineik3d.md)

Sets the node path of the [Path3D](class_path3d.md) which is describing the path.

----

|void| **set_tilt_enabled**(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) [🔗](class_splineik3d.md)

Sets if the tilt property of the [Curve3D](class_curve3d.md) should affect the bone twist.

----

|void| **set_tilt_fade_in**(index\: [int](class_int.md), size\: [int](class_int.md)) [🔗](class_splineik3d.md)

If `size` is greater than `0`, the tilt is interpolated between `size` start bones from the start point of the [Curve3D](class_curve3d.md) when they are apart.

If `size` is equal `0`, the tilts between the root bone head and the start point of the [Curve3D](class_curve3d.md) are unified with a tilt of the start point of the [Curve3D](class_curve3d.md).

If `size` is less than `0`, the tilts between the root bone and the start point of the [Curve3D](class_curve3d.md) are `0.0`.

----

|void| **set_tilt_fade_out**(index\: [int](class_int.md), size\: [int](class_int.md)) [🔗](class_splineik3d.md)

If `size` is greater than `0`, the tilt is interpolated between `size` end bones from the end point of the [Curve3D](class_curve3d.md) when they are apart.

If `size` is equal `0`, the tilts between the end bone tail and the end point of the [Curve3D](class_curve3d.md) are unified with a tilt of the end point of the [Curve3D](class_curve3d.md).

If `size` is less than `0`, the tilts between the end bone and the end point of the [Curve3D](class_curve3d.md) are `0.0`.
