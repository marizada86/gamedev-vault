---
title: "MultiMesh"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_multimesh.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_multimesh.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_multimesh.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5acee20ab2bedf5d9e93fa9429bfc6dd55a8616322e5f1ba315a34a05ead4bba
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# MultiMesh

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Provides high-performance drawing of a mesh multiple times using GPU instancing.

## Description

MultiMesh provides low-level mesh instancing. Drawing thousands of [MeshInstance3D](class_meshinstance3d.md) nodes can be slow, since each object is submitted to the GPU then drawn individually.

MultiMesh is much faster as it can draw thousands of instances with a single draw call, resulting in less API overhead.

As a drawback, if the instances are too far away from each other, performance may be reduced as every single instance will always render (they are spatially indexed as one, for the whole object).

Since instances may have any behavior, the AABB used for visibility must be provided by the user.

**Note:** A MultiMesh is a single object, therefore the same maximum lights per object restriction applies. This means, that once the maximum lights are consumed by one or more instances, the rest of the MultiMesh instances will **not** receive any lighting.

**Note:** Blend Shapes will be ignored if used in a MultiMesh.

## Tutorials

- [Using MultiMeshInstance](../tutorials/3d/using_multi_mesh_instance.md)

- [Optimization using MultiMeshes](../tutorials/performance/using_multimesh.md)

- [Animating thousands of fish with MultiMeshInstance](../tutorials/performance/vertex_animation/animating_thousands_of_fish.md)

## Properties

| [PackedFloat32Array](class_packedfloat32array.md) | [buffer](class_multimesh.md) | `PackedFloat32Array()` |
| --- | --- | --- |
| [PackedColorArray](class_packedcolorarray.md) | [color_array](class_multimesh.md) |  |
| [AABB](class_aabb.md) | [custom_aabb](class_multimesh.md) | `AABB(0, 0, 0, 0, 0, 0)` |
| [PackedColorArray](class_packedcolorarray.md) | [custom_data_array](class_multimesh.md) |  |
| [int](class_int.md) | [instance_count](class_multimesh.md) | `0` |
| [Mesh](class_mesh.md) | [mesh](class_multimesh.md) |  |
| [PhysicsInterpolationQuality](class_multimesh.md) | [physics_interpolation_quality](class_multimesh.md) | `0` |
| [PackedVector2Array](class_packedvector2array.md) | [transform_2d_array](class_multimesh.md) |  |
| [PackedVector3Array](class_packedvector3array.md) | [transform_array](class_multimesh.md) |  |
| [TransformFormat](class_multimesh.md) | [transform_format](class_multimesh.md) | `0` |
| [bool](class_bool.md) | [use_colors](class_multimesh.md) | `false` |
| [bool](class_bool.md) | [use_custom_data](class_multimesh.md) | `false` |
| [int](class_int.md) | [visible_instance_count](class_multimesh.md) | `-1` |

## Methods

| [AABB](class_aabb.md) | [get_aabb](class_multimesh.md)() \|const\| |
| --- | --- |
| [Color](class_color.md) | [get_instance_color](class_multimesh.md)(instance\: [int](class_int.md)) \|const\| |
| [Color](class_color.md) | [get_instance_custom_data](class_multimesh.md)(instance\: [int](class_int.md)) \|const\| |
| [Transform3D](class_transform3d.md) | [get_instance_transform](class_multimesh.md)(instance\: [int](class_int.md)) \|const\| |
| [Transform2D](class_transform2d.md) | [get_instance_transform_2d](class_multimesh.md)(instance\: [int](class_int.md)) \|const\| |
| \|void\| | [reset_instance_physics_interpolation](class_multimesh.md)(instance\: [int](class_int.md)) |
| \|void\| | [reset_instances_physics_interpolation](class_multimesh.md)() |
| \|void\| | [set_buffer_interpolated](class_multimesh.md)(buffer_curr\: [PackedFloat32Array](class_packedfloat32array.md), buffer_prev\: [PackedFloat32Array](class_packedfloat32array.md)) |
| \|void\| | [set_instance_color](class_multimesh.md)(instance\: [int](class_int.md), color\: [Color](class_color.md)) |
| \|void\| | [set_instance_custom_data](class_multimesh.md)(instance\: [int](class_int.md), custom_data\: [Color](class_color.md)) |
| \|void\| | [set_instance_transform](class_multimesh.md)(instance\: [int](class_int.md), transform\: [Transform3D](class_transform3d.md)) |
| \|void\| | [set_instance_transform_2d](class_multimesh.md)(instance\: [int](class_int.md), transform\: [Transform2D](class_transform2d.md)) |

----

## Enumerations

enum **TransformFormat**: [🔗](class_multimesh.md)

[TransformFormat](class_multimesh.md) **TRANSFORM_2D** = `0`

Use this when using 2D transforms.

[TransformFormat](class_multimesh.md) **TRANSFORM_3D** = `1`

Use this when using 3D transforms.

----

enum **PhysicsInterpolationQuality**: [🔗](class_multimesh.md)

[PhysicsInterpolationQuality](class_multimesh.md) **INTERP_QUALITY_FAST** = `0`

Always interpolate using Basis lerping, which can produce warping artifacts in some situations.

[PhysicsInterpolationQuality](class_multimesh.md) **INTERP_QUALITY_HIGH** = `1`

Attempt to interpolate using Basis slerping (spherical linear interpolation) where possible, otherwise fall back to lerping.

----

## Property Descriptions

[PackedFloat32Array](class_packedfloat32array.md) **buffer** = `PackedFloat32Array()` [🔗](class_multimesh.md)

- |void| **set_buffer**(value\: [PackedFloat32Array](class_packedfloat32array.md))
- [PackedFloat32Array](class_packedfloat32array.md) **get_buffer**()

contribute

There is currently no description for this property. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[PackedColorArray](class_packedcolorarray.md) **color_array** [🔗](class_multimesh.md)

**Deprecated:** Accessing this property is very slow. Use [set_instance_color()](class_multimesh.md) and [get_instance_color()](class_multimesh.md) instead.

Array containing each [Color](class_color.md) used by all instances of this mesh.

----

[AABB](class_aabb.md) **custom_aabb** = `AABB(0, 0, 0, 0, 0, 0)` [🔗](class_multimesh.md)

- |void| **set_custom_aabb**(value\: [AABB](class_aabb.md))
- [AABB](class_aabb.md) **get_custom_aabb**()

Custom AABB for this MultiMesh resource. Setting this manually prevents costly runtime AABB recalculations.

----

[PackedColorArray](class_packedcolorarray.md) **custom_data_array** [🔗](class_multimesh.md)

**Deprecated:** Accessing this property is very slow. Use [set_instance_custom_data()](class_multimesh.md) and [get_instance_custom_data()](class_multimesh.md) instead.

Array containing each custom data value used by all instances of this mesh, as a [PackedColorArray](class_packedcolorarray.md).

----

[int](class_int.md) **instance_count** = `0` [🔗](class_multimesh.md)

- |void| **set_instance_count**(value\: [int](class_int.md))
- [int](class_int.md) **get_instance_count**()

Number of instances that will get drawn. This clears and (re)sizes the buffers. Setting data format or flags afterwards will have no effect.

By default, all instances are drawn but you can limit this with [visible_instance_count](class_multimesh.md).

----

[Mesh](class_mesh.md) **mesh** [🔗](class_multimesh.md)

- |void| **set_mesh**(value\: [Mesh](class_mesh.md))
- [Mesh](class_mesh.md) **get_mesh**()

[Mesh](class_mesh.md) resource to be instanced.

The looks of the individual instances can be modified using [set_instance_color()](class_multimesh.md) and [set_instance_custom_data()](class_multimesh.md).

----

[PhysicsInterpolationQuality](class_multimesh.md) **physics_interpolation_quality** = `0` [🔗](class_multimesh.md)

- |void| **set_physics_interpolation_quality**(value\: [PhysicsInterpolationQuality](class_multimesh.md))
- [PhysicsInterpolationQuality](class_multimesh.md) **get_physics_interpolation_quality**()

Choose whether to use an interpolation method that favors speed or quality.

When using low physics tick rates (typically below 20) or high rates of object rotation, you may get better results from the high quality setting.

**Note:** Fast quality does not equate to low quality. Except in the special cases mentioned above, the quality should be comparable to high quality.

----

[PackedVector2Array](class_packedvector2array.md) **transform_2d_array** [🔗](class_multimesh.md)

**Deprecated:** Accessing this property is very slow. Use [set_instance_transform_2d()](class_multimesh.md) and [get_instance_transform_2d()](class_multimesh.md) instead.

Array containing each [Transform2D](class_transform2d.md) value used by all instances of this mesh, as a [PackedVector2Array](class_packedvector2array.md). Each transform is divided into 3 [Vector2](class_vector2.md) values corresponding to the transforms' `x`, `y`, and `origin`.

----

[PackedVector3Array](class_packedvector3array.md) **transform_array** [🔗](class_multimesh.md)

**Deprecated:** Accessing this property is very slow. Use [set_instance_transform()](class_multimesh.md) and [get_instance_transform()](class_multimesh.md) instead.

Array containing each [Transform3D](class_transform3d.md) value used by all instances of this mesh, as a [PackedVector3Array](class_packedvector3array.md). Each transform is divided into 4 [Vector3](class_vector3.md) values corresponding to the transforms' `x`, `y`, `z`, and `origin`.

----

[TransformFormat](class_multimesh.md) **transform_format** = `0` [🔗](class_multimesh.md)

- |void| **set_transform_format**(value\: [TransformFormat](class_multimesh.md))
- [TransformFormat](class_multimesh.md) **get_transform_format**()

Format of transform used to transform mesh, either 2D or 3D.

----

[bool](class_bool.md) **use_colors** = `false` [🔗](class_multimesh.md)

- |void| **set_use_colors**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_using_colors**()

If `true`, the **MultiMesh** will use color data (see [set_instance_color()](class_multimesh.md)). Can only be set when [instance_count](class_multimesh.md) is `0` or less. This means that you need to call this method before setting the instance count, or temporarily reset it to `0`.

----

[bool](class_bool.md) **use_custom_data** = `false` [🔗](class_multimesh.md)

- |void| **set_use_custom_data**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_using_custom_data**()

If `true`, the **MultiMesh** will use custom data (see [set_instance_custom_data()](class_multimesh.md)). Can only be set when [instance_count](class_multimesh.md) is `0` or less. This means that you need to call this method before setting the instance count, or temporarily reset it to `0`.

----

[int](class_int.md) **visible_instance_count** = `-1` [🔗](class_multimesh.md)

- |void| **set_visible_instance_count**(value\: [int](class_int.md))
- [int](class_int.md) **get_visible_instance_count**()

Limits the number of instances drawn, -1 draws all instances. Changing this does not change the sizes of the buffers.

----

## Method Descriptions

[AABB](class_aabb.md) **get_aabb**() |const| [🔗](class_multimesh.md)

Returns the visibility axis-aligned bounding box in local space.

----

[Color](class_color.md) **get_instance_color**(instance\: [int](class_int.md)) |const| [🔗](class_multimesh.md)

Gets a specific instance's color multiplier.

----

[Color](class_color.md) **get_instance_custom_data**(instance\: [int](class_int.md)) |const| [🔗](class_multimesh.md)

Returns the custom data that has been set for a specific instance.

----

[Transform3D](class_transform3d.md) **get_instance_transform**(instance\: [int](class_int.md)) |const| [🔗](class_multimesh.md)

Returns the [Transform3D](class_transform3d.md) of a specific instance.

----

[Transform2D](class_transform2d.md) **get_instance_transform_2d**(instance\: [int](class_int.md)) |const| [🔗](class_multimesh.md)

Returns the [Transform2D](class_transform2d.md) of a specific instance.

----

|void| **reset_instance_physics_interpolation**(instance\: [int](class_int.md)) [🔗](class_multimesh.md)

When using *physics interpolation*, this function allows you to prevent interpolation on an instance in the current physics tick.

This allows you to move instances instantaneously, and should usually be used when initially placing an instance such as a bullet to prevent graphical glitches.

----

|void| **reset_instances_physics_interpolation**() [🔗](class_multimesh.md)

When using *physics interpolation*, this function allows you to prevent interpolation for all instances in the current physics tick.

This allows you to move all instances instantaneously, and should usually be used when initially placing instances to prevent graphical glitches.

----

|void| **set_buffer_interpolated**(buffer_curr\: [PackedFloat32Array](class_packedfloat32array.md), buffer_prev\: [PackedFloat32Array](class_packedfloat32array.md)) [🔗](class_multimesh.md)

An alternative to setting the [buffer](class_multimesh.md) property, which can be used with *physics interpolation*. This method takes two arrays, and can set the data for the current and previous tick in one go. The renderer will automatically interpolate the data at each frame.

This is useful for situations where the order of instances may change from physics tick to tick, such as particle systems.

When the order of instances is coherent, the simpler alternative of setting [buffer](class_multimesh.md) can still be used with interpolation.

----

|void| **set_instance_color**(instance\: [int](class_int.md), color\: [Color](class_color.md)) [🔗](class_multimesh.md)

Sets the color of a specific instance by *multiplying* the mesh's existing vertex colors. This allows for different color tinting per instance.

**Note:** Each component is stored in 32 bits in the Forward+ and Mobile rendering methods, but is packed into 16 bits in the Compatibility rendering method.

For the color to take effect, ensure that [use_colors](class_multimesh.md) is `true` on the **MultiMesh** and [BaseMaterial3D.vertex_color_use_as_albedo](class_basematerial3d.md) is `true` on the material. If you intend to set an absolute color instead of tinting, make sure the material's albedo color is set to pure white (`Color(1, 1, 1)`).

----

|void| **set_instance_custom_data**(instance\: [int](class_int.md), custom_data\: [Color](class_color.md)) [🔗](class_multimesh.md)

Sets custom data for a specific instance. `custom_data` is a [Color](class_color.md) type only to contain 4 floating-point numbers.

**Note:** Each number is stored in 32 bits in the Forward+ and Mobile rendering methods, but is packed into 16 bits in the Compatibility rendering method.

For the custom data to be used, ensure that [use_custom_data](class_multimesh.md) is `true`.

This custom instance data has to be manually accessed in your custom shader using `INSTANCE_CUSTOM`.

----

|void| **set_instance_transform**(instance\: [int](class_int.md), transform\: [Transform3D](class_transform3d.md)) [🔗](class_multimesh.md)

Sets the [Transform3D](class_transform3d.md) for a specific instance.

----

|void| **set_instance_transform_2d**(instance\: [int](class_int.md), transform\: [Transform2D](class_transform2d.md)) [🔗](class_multimesh.md)

Sets the [Transform2D](class_transform2d.md) for a specific instance.
