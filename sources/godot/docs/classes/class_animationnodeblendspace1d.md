---
title: "AnimationNodeBlendSpace1D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_animationnodeblendspace1d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_animationnodeblendspace1d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_animationnodeblendspace1d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1deb091d928fc439691e8be574a1f4b29b01f7c7c583f0cfd5cd0c7a58de12fd
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AnimationNodeBlendSpace1D

**Inherits:** [AnimationRootNode](class_animationrootnode.md) **<** [AnimationNode](class_animationnode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A set of [AnimationRootNode](class_animationrootnode.md)s placed on a virtual axis, crossfading between the two adjacent ones. Used by [AnimationTree](class_animationtree.md).

## Description

A resource used by [AnimationNodeBlendTree](class_animationnodeblendtree.md).

**AnimationNodeBlendSpace1D** represents a virtual axis on which any type of [AnimationRootNode](class_animationrootnode.md)s can be added using [add_blend_point()](class_animationnodeblendspace1d.md). Outputs the linear blend of the two [AnimationRootNode](class_animationrootnode.md)s adjacent to the current value.

You can set the extents of the axis with [min_space](class_animationnodeblendspace1d.md) and [max_space](class_animationnodeblendspace1d.md).

Optionally, signals can be used by setting an [AnimationNodeObserverBlendSpace](class_animationnodeobserverblendspace.md) through [AnimationTree](class_animationtree.md).

```gdscript
var observer = tree.get("parameters/BlendSpace/observer")
observer.closest_point_changed.connect(on_closest_point_changed)
```

```csharp
var observer = animationTree.Get("parameters/BlendSpace/observer").As<AnimationNodeObserverBlendSpace>();
observer.ClosestPointChanged += OnClosestPointChanged;
```

## Tutorials

- [Using AnimationTree](../tutorials/animation/animation_tree.md)

## Properties

| [BlendMode](class_animationnodeblendspace1d.md) | [blend_mode](class_animationnodeblendspace1d.md) | `0` |
| --- | --- | --- |
| [float](class_float.md) | [cyclic_length](class_animationnodeblendspace1d.md) | `0.0` |
| [float](class_float.md) | [max_space](class_animationnodeblendspace1d.md) | `1.0` |
| [float](class_float.md) | [min_space](class_animationnodeblendspace1d.md) | `-1.0` |
| [float](class_float.md) | [snap](class_animationnodeblendspace1d.md) | `0.1` |
| [bool](class_bool.md) | [sync](class_animationnodeblendspace1d.md) |  |
| [SyncMode](class_animationnodeblendspace1d.md) | [sync_mode](class_animationnodeblendspace1d.md) | `0` |
| [String](class_string.md) | [value_label](class_animationnodeblendspace1d.md) | `"value"` |

## Methods

| \|void\| | [add_blend_point](class_animationnodeblendspace1d.md)(node\: [AnimationRootNode](class_animationrootnode.md), pos\: [float](class_float.md), at_index\: [int](class_int.md) = -1, name\: [StringName](class_stringname.md) = &"") |
| --- | --- |
| [int](class_int.md) | [find_blend_point_by_name](class_animationnodeblendspace1d.md)(name\: [StringName](class_stringname.md)) \|const\| |
| [int](class_int.md) | [get_blend_point_count](class_animationnodeblendspace1d.md)() \|const\| |
| [StringName](class_stringname.md) | [get_blend_point_name](class_animationnodeblendspace1d.md)(point\: [int](class_int.md)) \|const\| |
| [AnimationRootNode](class_animationrootnode.md) | [get_blend_point_node](class_animationnodeblendspace1d.md)(point\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_blend_point_position](class_animationnodeblendspace1d.md)(point\: [int](class_int.md)) \|const\| |
| \|void\| | [remove_blend_point](class_animationnodeblendspace1d.md)(point\: [int](class_int.md)) |
| \|void\| | [reorder_blend_point](class_animationnodeblendspace1d.md)(from_index\: [int](class_int.md), to_index\: [int](class_int.md)) |
| \|void\| | [set_blend_point_name](class_animationnodeblendspace1d.md)(point\: [int](class_int.md), name\: [StringName](class_stringname.md)) |
| \|void\| | [set_blend_point_node](class_animationnodeblendspace1d.md)(point\: [int](class_int.md), node\: [AnimationRootNode](class_animationrootnode.md)) |
| \|void\| | [set_blend_point_position](class_animationnodeblendspace1d.md)(point\: [int](class_int.md), pos\: [float](class_float.md)) |

----

## Enumerations

enum **BlendMode**: [🔗](class_animationnodeblendspace1d.md)

[BlendMode](class_animationnodeblendspace1d.md) **BLEND_MODE_INTERPOLATED** = `0`

The interpolation between animations is linear.

[BlendMode](class_animationnodeblendspace1d.md) **BLEND_MODE_DISCRETE** = `1`

The blend space plays the animation of the animation node which blending position is closest to. Useful for frame-by-frame 2D animations.

[BlendMode](class_animationnodeblendspace1d.md) **BLEND_MODE_DISCRETE_CARRY** = `2`

Similar to [BLEND_MODE_DISCRETE](class_animationnodeblendspace1d.md), but starts the new animation at the last animation's playback position.

----

enum **SyncMode**: [🔗](class_animationnodeblendspace1d.md)

[SyncMode](class_animationnodeblendspace1d.md) **SYNC_MODE_NONE** = `0`

Inactive animations are frozen and do not advance.

[SyncMode](class_animationnodeblendspace1d.md) **SYNC_MODE_INDEPENDENT** = `1`

Inactive animations advance with a weight of `0`. This is equivalent to the previous `sync = true` behavior.

[SyncMode](class_animationnodeblendspace1d.md) **SYNC_MODE_CYCLIC_MUTABLE** = `2`

All animations are time-scaled so they stay in sync, with the cycle length dynamically computed from active blend weights. This is self-normalizing: a solo animation plays at normal speed.

**Note:** If you apply [AnimationNodeTimeSeek](class_animationnodetimeseek.md) to the result when handling animations of different lengths, synchronization will be broken. In such cases, it is recommended to use [AnimationNodeAnimation.use_custom_timeline](class_animationnodeanimation.md) to align the animation lengths.

[SyncMode](class_animationnodeblendspace1d.md) **SYNC_MODE_CYCLIC_CONSTANT** = `3`

All animations are time-scaled so they complete one cycle in [cyclic_length](class_animationnodeblendspace1d.md) seconds, keeping them in sync regardless of their individual lengths.

**Note:** If you apply [AnimationNodeTimeSeek](class_animationnodetimeseek.md) to the result when handling animations of different lengths, synchronization will be broken. In such cases, it is recommended to use [AnimationNodeAnimation.use_custom_timeline](class_animationnodeanimation.md) to align the animation lengths.

----

## Property Descriptions

[BlendMode](class_animationnodeblendspace1d.md) **blend_mode** = `0` [🔗](class_animationnodeblendspace1d.md)

- |void| **set_blend_mode**(value\: [BlendMode](class_animationnodeblendspace1d.md))
- [BlendMode](class_animationnodeblendspace1d.md) **get_blend_mode**()

Controls the interpolation between animations.

----

[float](class_float.md) **cyclic_length** = `0.0` [🔗](class_animationnodeblendspace1d.md)

- |void| **set_cyclic_length**(value\: [float](class_float.md))
- [float](class_float.md) **get_cyclic_length**()

The cycle length in seconds used by [SYNC_MODE_CYCLIC_CONSTANT](class_animationnodeblendspace1d.md). All animations are time-scaled so they complete one full cycle in this duration. Must be greater than `0` for cyclic sync to take effect.

----

[float](class_float.md) **max_space** = `1.0` [🔗](class_animationnodeblendspace1d.md)

- |void| **set_max_space**(value\: [float](class_float.md))
- [float](class_float.md) **get_max_space**()

The blend space's axis's upper limit for the points' position. See [add_blend_point()](class_animationnodeblendspace1d.md).

----

[float](class_float.md) **min_space** = `-1.0` [🔗](class_animationnodeblendspace1d.md)

- |void| **set_min_space**(value\: [float](class_float.md))
- [float](class_float.md) **get_min_space**()

The blend space's axis's lower limit for the points' position. See [add_blend_point()](class_animationnodeblendspace1d.md).

----

[float](class_float.md) **snap** = `0.1` [🔗](class_animationnodeblendspace1d.md)

- |void| **set_snap**(value\: [float](class_float.md))
- [float](class_float.md) **get_snap**()

Position increment to snap to when moving a point on the axis.

----

[bool](class_bool.md) **sync** [🔗](class_animationnodeblendspace1d.md)

- |void| **set_use_sync**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_using_sync**()

**Deprecated:** Use [sync_mode](class_animationnodeblendspace1d.md) instead.

If `true`, sync mode is enabled (equivalent to [SYNC_MODE_INDEPENDENT](class_animationnodeblendspace1d.md)). This property is kept for backward compatibility.

----

[SyncMode](class_animationnodeblendspace1d.md) **sync_mode** = `0` [🔗](class_animationnodeblendspace1d.md)

- |void| **set_sync_mode**(value\: [SyncMode](class_animationnodeblendspace1d.md))
- [SyncMode](class_animationnodeblendspace1d.md) **get_sync_mode**()

Controls how animations are synced when blended. See [SyncMode](class_animationnodeblendspace1d.md) for available options.

----

[String](class_string.md) **value_label** = `"value"` [🔗](class_animationnodeblendspace1d.md)

- |void| **set_value_label**(value\: [String](class_string.md))
- [String](class_string.md) **get_value_label**()

Label of the virtual axis of the blend space.

----

## Method Descriptions

|void| **add_blend_point**(node\: [AnimationRootNode](class_animationrootnode.md), pos\: [float](class_float.md), at_index\: [int](class_int.md) = -1, name\: [StringName](class_stringname.md) = &"") [🔗](class_animationnodeblendspace1d.md)

Adds a new point with `name` that represents a `node` on the virtual axis at a given position set by `pos`. You can insert it at a specific index using the `at_index` argument. If you use the default value for `at_index`, the point is inserted at the end of the blend points array.

**Note:** If no name is provided, safe index is used as reference. In the future, empty names will be deprecated, so explicitly passing a name is recommended.

----

[int](class_int.md) **find_blend_point_by_name**(name\: [StringName](class_stringname.md)) |const| [🔗](class_animationnodeblendspace1d.md)

Returns the index of the blend point with the given `name`. Returns `-1` if no blend point with that name is found.

----

[int](class_int.md) **get_blend_point_count**() |const| [🔗](class_animationnodeblendspace1d.md)

Returns the number of points on the blend axis.

----

[StringName](class_stringname.md) **get_blend_point_name**(point\: [int](class_int.md)) |const| [🔗](class_animationnodeblendspace1d.md)

Returns the name of the blend point at index `point`.

----

[AnimationRootNode](class_animationrootnode.md) **get_blend_point_node**(point\: [int](class_int.md)) |const| [🔗](class_animationnodeblendspace1d.md)

Returns the [AnimationNode](class_animationnode.md) referenced by the point at index `point`.

----

[float](class_float.md) **get_blend_point_position**(point\: [int](class_int.md)) |const| [🔗](class_animationnodeblendspace1d.md)

Returns the position of the point at index `point`.

----

|void| **remove_blend_point**(point\: [int](class_int.md)) [🔗](class_animationnodeblendspace1d.md)

Removes the point at index `point` from the blend axis.

----

|void| **reorder_blend_point**(from_index\: [int](class_int.md), to_index\: [int](class_int.md)) [🔗](class_animationnodeblendspace1d.md)

Swaps the blend points at indices `from_index` and `to_index`, exchanging their positions and properties.

----

|void| **set_blend_point_name**(point\: [int](class_int.md), name\: [StringName](class_stringname.md)) [🔗](class_animationnodeblendspace1d.md)

Sets the name of the blend point at index `point`. If the name conflicts with an existing point, a unique name will be generated automatically.

----

|void| **set_blend_point_node**(point\: [int](class_int.md), node\: [AnimationRootNode](class_animationrootnode.md)) [🔗](class_animationnodeblendspace1d.md)

Changes the [AnimationNode](class_animationnode.md) referenced by the point at index `point`.

----

|void| **set_blend_point_position**(point\: [int](class_int.md), pos\: [float](class_float.md)) [🔗](class_animationnodeblendspace1d.md)

Updates the position of the point at index `point` on the blend axis.
