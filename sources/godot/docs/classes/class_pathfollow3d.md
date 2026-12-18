---
title: "PathFollow3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_pathfollow3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_pathfollow3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_pathfollow3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 47d5e674eea4d85b8fa80dd54b8ae5baf09854f60008ddad52d587a13fa76acf
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PathFollow3D

**Inherits:** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Point sampler for a [Path3D](class_path3d.md).

## Description

This node takes its parent [Path3D](class_path3d.md), and returns the coordinates of a point within it, given a distance from the first vertex.

It is useful for making other nodes follow a path, without coding the movement pattern. For that, the nodes must be children of this node. The descendant nodes will then move accordingly when setting the [progress](class_pathfollow3d.md) in this node.

## Properties

| [bool](class_bool.md) | [cubic_interp](class_pathfollow3d.md) | `true` |
| --- | --- | --- |
| [float](class_float.md) | [h_offset](class_pathfollow3d.md) | `0.0` |
| [bool](class_bool.md) | [loop](class_pathfollow3d.md) | `true` |
| [float](class_float.md) | [progress](class_pathfollow3d.md) | `0.0` |
| [float](class_float.md) | [progress_ratio](class_pathfollow3d.md) | `0.0` |
| [RotationMode](class_pathfollow3d.md) | [rotation_mode](class_pathfollow3d.md) | `3` |
| [bool](class_bool.md) | [tilt_enabled](class_pathfollow3d.md) | `true` |
| [bool](class_bool.md) | [use_model_front](class_pathfollow3d.md) | `false` |
| [float](class_float.md) | [v_offset](class_pathfollow3d.md) | `0.0` |

## Methods

| [Transform3D](class_transform3d.md) | [correct_posture](class_pathfollow3d.md)(transform\: [Transform3D](class_transform3d.md), rotation_mode\: [RotationMode](class_pathfollow3d.md)) \|static\| |
| --- | --- |

----

## Enumerations

enum **RotationMode**: [🔗](class_pathfollow3d.md)

[RotationMode](class_pathfollow3d.md) **ROTATION_NONE** = `0`

Forbids the PathFollow3D to rotate.

[RotationMode](class_pathfollow3d.md) **ROTATION_Y** = `1`

Allows the PathFollow3D to rotate in the Y axis only.

[RotationMode](class_pathfollow3d.md) **ROTATION_XY** = `2`

Allows the PathFollow3D to rotate in both the X, and Y axes.

[RotationMode](class_pathfollow3d.md) **ROTATION_XYZ** = `3`

Allows the PathFollow3D to rotate in any axis.

[RotationMode](class_pathfollow3d.md) **ROTATION_ORIENTED** = `4`

Uses the up vector information in a [Curve3D](class_curve3d.md) to enforce orientation. This rotation mode requires the [Path3D](class_path3d.md)'s [Curve3D.up_vector_enabled](class_curve3d.md) property to be set to `true`.

----

## Property Descriptions

[bool](class_bool.md) **cubic_interp** = `true` [🔗](class_pathfollow3d.md)

- |void| **set_cubic_interpolation**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_cubic_interpolation**()

If `true`, the position between two cached points is interpolated cubically, and linearly otherwise.

The points along the [Curve3D](class_curve3d.md) of the [Path3D](class_path3d.md) are precomputed before use, for faster calculations. The point at the requested offset is then calculated interpolating between two adjacent cached points. This may present a problem if the curve makes sharp turns, as the cached points may not follow the curve closely enough.

There are two answers to this problem: either increase the number of cached points and increase memory consumption, or make a cubic interpolation between two points at the cost of (slightly) slower calculations.

----

[float](class_float.md) **h_offset** = `0.0` [🔗](class_pathfollow3d.md)

- |void| **set_h_offset**(value\: [float](class_float.md))
- [float](class_float.md) **get_h_offset**()

The node's offset along the curve.

----

[bool](class_bool.md) **loop** = `true` [🔗](class_pathfollow3d.md)

- |void| **set_loop**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **has_loop**()

If `true`, any offset outside the path's length will wrap around, instead of stopping at the ends. Use it for cyclic paths.

----

[float](class_float.md) **progress** = `0.0` [🔗](class_pathfollow3d.md)

- |void| **set_progress**(value\: [float](class_float.md))
- [float](class_float.md) **get_progress**()

The distance from the first vertex, measured in 3D units along the path. Changing this value sets this node's position to a point within the path.

----

[float](class_float.md) **progress_ratio** = `0.0` [🔗](class_pathfollow3d.md)

- |void| **set_progress_ratio**(value\: [float](class_float.md))
- [float](class_float.md) **get_progress_ratio**()

The distance from the first vertex, considering 0.0 as the first vertex and 1.0 as the last. This is just another way of expressing the progress within the path, as the progress supplied is multiplied internally by the path's length.

It can be set or get only if the **PathFollow3D** is the child of a [Path3D](class_path3d.md) which is part of the scene tree, and that this [Path3D](class_path3d.md) has a [Curve3D](class_curve3d.md) with a non-zero length. Otherwise, trying to set this field will print an error, and getting this field will return `0.0`.

----

[RotationMode](class_pathfollow3d.md) **rotation_mode** = `3` [🔗](class_pathfollow3d.md)

- |void| **set_rotation_mode**(value\: [RotationMode](class_pathfollow3d.md))
- [RotationMode](class_pathfollow3d.md) **get_rotation_mode**()

Allows or forbids rotation on one or more axes, depending on the [RotationMode](class_pathfollow3d.md) constants being used.

----

[bool](class_bool.md) **tilt_enabled** = `true` [🔗](class_pathfollow3d.md)

- |void| **set_tilt_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_tilt_enabled**()

If `true`, the tilt property of [Curve3D](class_curve3d.md) takes effect.

----

[bool](class_bool.md) **use_model_front** = `false` [🔗](class_pathfollow3d.md)

- |void| **set_use_model_front**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_using_model_front**()

If `true`, the node moves on the travel path with orienting the +Z axis as forward. See also [Vector3.FORWARD](class_vector3.md) and [Vector3.MODEL_FRONT](class_vector3.md).

----

[float](class_float.md) **v_offset** = `0.0` [🔗](class_pathfollow3d.md)

- |void| **set_v_offset**(value\: [float](class_float.md))
- [float](class_float.md) **get_v_offset**()

The node's offset perpendicular to the curve.

----

## Method Descriptions

[Transform3D](class_transform3d.md) **correct_posture**(transform\: [Transform3D](class_transform3d.md), rotation_mode\: [RotationMode](class_pathfollow3d.md)) |static| [🔗](class_pathfollow3d.md)

Correct the `transform`. `rotation_mode` implicitly specifies how posture (forward, up and sideway direction) is calculated.
