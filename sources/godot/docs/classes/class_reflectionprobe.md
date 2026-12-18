---
title: "ReflectionProbe"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_reflectionprobe.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_reflectionprobe.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_reflectionprobe.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 75f96d2ed254aebee8b0745353e91fe977a5cecaf9ba107a2ee41496133715bb
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ReflectionProbe

**Inherits:** [VisualInstance3D](class_visualinstance3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Captures its surroundings to create fast, accurate reflections from a given point.

## Description

Captures its surroundings as a cubemap, and stores versions of it with increasing levels of blur to simulate different material roughnesses.

The **ReflectionProbe** is used to create high-quality reflections at a low performance cost (when [update_mode](class_reflectionprobe.md) is [UPDATE_ONCE](class_reflectionprobe.md)). **ReflectionProbe**s can be blended together and with the rest of the scene smoothly. **ReflectionProbe**s can also be combined with [VoxelGI](class_voxelgi.md), SDFGI ([Environment.sdfgi_enabled](class_environment.md)) and screen-space reflections ([Environment.ssr_enabled](class_environment.md)) to get more accurate reflections in specific areas. **ReflectionProbe**s render all objects within their [cull_mask](class_reflectionprobe.md), so updating them can be quite expensive. It is best to update them once with the important static objects and then leave them as-is.

**Note:** Unlike [VoxelGI](class_voxelgi.md) and SDFGI, **ReflectionProbe**s only source their environment from a [WorldEnvironment](class_worldenvironment.md) node. If you specify an [Environment](class_environment.md) resource within a [Camera3D](class_camera3d.md) node, it will be ignored by the **ReflectionProbe**. This can lead to incorrect lighting within the **ReflectionProbe**.

**Note:** When using the Mobile rendering method, only `8` reflection probes can be displayed on each mesh resource, while the Compatibility rendering method only supports up to `2` reflection probes on each mesh. Attempting to display more than `8` reflection probes on a single mesh resource using the Mobile renderer will result in reflection probes flickering in and out as the camera moves, while the Compatibility renderer will not render any additional probes if more than `2` reflection probes are being used.

**Note:** When using the Mobile rendering method, reflection probes will only correctly affect meshes whose visibility AABB intersects with the reflection probe's AABB. If using a shader to deform the mesh in a way that makes it go outside its AABB, [GeometryInstance3D.extra_cull_margin](class_geometryinstance3d.md) must be increased on the mesh. Otherwise, the reflection probe may not be visible on the mesh.

## Tutorials

- [Reflection probes](../tutorials/3d/global_illumination/reflection_probes.md)

## Properties

| [Color](class_color.md) | [ambient_color](class_reflectionprobe.md) | `Color(0, 0, 0, 1)` |
| --- | --- | --- |
| [float](class_float.md) | [ambient_color_energy](class_reflectionprobe.md) | `1.0` |
| [AmbientMode](class_reflectionprobe.md) | [ambient_mode](class_reflectionprobe.md) | `1` |
| [float](class_float.md) | [blend_distance](class_reflectionprobe.md) | `1.0` |
| [bool](class_bool.md) | [box_projection](class_reflectionprobe.md) | `false` |
| [int](class_int.md) | [cull_mask](class_reflectionprobe.md) | `1048575` |
| [bool](class_bool.md) | [enable_shadows](class_reflectionprobe.md) | `false` |
| [float](class_float.md) | [intensity](class_reflectionprobe.md) | `1.0` |
| [bool](class_bool.md) | [interior](class_reflectionprobe.md) | `false` |
| [float](class_float.md) | [max_distance](class_reflectionprobe.md) | `0.0` |
| [float](class_float.md) | [mesh_lod_threshold](class_reflectionprobe.md) | `1.0` |
| [Vector3](class_vector3.md) | [origin_offset](class_reflectionprobe.md) | `Vector3(0, 0, 0)` |
| [int](class_int.md) | [reflection_mask](class_reflectionprobe.md) | `1048575` |
| [Vector3](class_vector3.md) | [size](class_reflectionprobe.md) | `Vector3(20, 20, 20)` |
| [UpdateMode](class_reflectionprobe.md) | [update_mode](class_reflectionprobe.md) | `0` |

----

## Enumerations

enum **UpdateMode**: [🔗](class_reflectionprobe.md)

[UpdateMode](class_reflectionprobe.md) **UPDATE_ONCE** = `0`

Update the probe once on the next frame (recommended for most objects). The corresponding radiance map will be generated over the following six frames. This takes more time to update than [UPDATE_ALWAYS](class_reflectionprobe.md), but it has a lower performance cost and can result in higher-quality reflections. The ReflectionProbe is updated when its transform changes, but not when nearby geometry changes. You can force a **ReflectionProbe** update by moving the **ReflectionProbe** slightly in any direction.

[UpdateMode](class_reflectionprobe.md) **UPDATE_ALWAYS** = `1`

Update the probe every frame. This provides better results for fast-moving dynamic objects (such as cars). However, it has a significant performance cost. Due to the cost, it's recommended to only use one ReflectionProbe with [UPDATE_ALWAYS](class_reflectionprobe.md) at most per scene. For all other use cases, use [UPDATE_ONCE](class_reflectionprobe.md).

----

enum **AmbientMode**: [🔗](class_reflectionprobe.md)

[AmbientMode](class_reflectionprobe.md) **AMBIENT_DISABLED** = `0`

Do not apply any ambient lighting inside the **ReflectionProbe**'s box defined by its [size](class_reflectionprobe.md).

[AmbientMode](class_reflectionprobe.md) **AMBIENT_ENVIRONMENT** = `1`

Apply automatically-sourced environment lighting inside the **ReflectionProbe**'s box defined by its [size](class_reflectionprobe.md).

[AmbientMode](class_reflectionprobe.md) **AMBIENT_COLOR** = `2`

Apply custom ambient lighting inside the **ReflectionProbe**'s box defined by its [size](class_reflectionprobe.md). See [ambient_color](class_reflectionprobe.md) and [ambient_color_energy](class_reflectionprobe.md).

----

## Property Descriptions

[Color](class_color.md) **ambient_color** = `Color(0, 0, 0, 1)` [🔗](class_reflectionprobe.md)

- |void| **set_ambient_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_ambient_color**()

The custom ambient color to use within the **ReflectionProbe**'s box defined by its [size](class_reflectionprobe.md). Only effective if [ambient_mode](class_reflectionprobe.md) is [AMBIENT_COLOR](class_reflectionprobe.md).

----

[float](class_float.md) **ambient_color_energy** = `1.0` [🔗](class_reflectionprobe.md)

- |void| **set_ambient_color_energy**(value\: [float](class_float.md))
- [float](class_float.md) **get_ambient_color_energy**()

The custom ambient color energy to use within the **ReflectionProbe**'s box defined by its [size](class_reflectionprobe.md). Only effective if [ambient_mode](class_reflectionprobe.md) is [AMBIENT_COLOR](class_reflectionprobe.md).

----

[AmbientMode](class_reflectionprobe.md) **ambient_mode** = `1` [🔗](class_reflectionprobe.md)

- |void| **set_ambient_mode**(value\: [AmbientMode](class_reflectionprobe.md))
- [AmbientMode](class_reflectionprobe.md) **get_ambient_mode**()

The ambient color to use within the **ReflectionProbe**'s box defined by its [size](class_reflectionprobe.md). The ambient color will smoothly blend with other **ReflectionProbe**s and the rest of the scene (outside the **ReflectionProbe**'s box defined by its [size](class_reflectionprobe.md)).

----

[float](class_float.md) **blend_distance** = `1.0` [🔗](class_reflectionprobe.md)

- |void| **set_blend_distance**(value\: [float](class_float.md))
- [float](class_float.md) **get_blend_distance**()

Defines the distance in meters over which a probe blends into the scene.

----

[bool](class_bool.md) **box_projection** = `false` [🔗](class_reflectionprobe.md)

- |void| **set_enable_box_projection**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_box_projection_enabled**()

If `true`, enables box projection. This makes reflections look more correct in rectangle-shaped rooms by offsetting the reflection center depending on the camera's location.

**Note:** To better fit rectangle-shaped rooms that are not aligned to the grid, you can rotate the **ReflectionProbe** node.

----

[int](class_int.md) **cull_mask** = `1048575` [🔗](class_reflectionprobe.md)

- |void| **set_cull_mask**(value\: [int](class_int.md))
- [int](class_int.md) **get_cull_mask**()

Sets the cull mask which determines what objects are drawn by this probe. Every [VisualInstance3D](class_visualinstance3d.md) with a layer included in this cull mask will be rendered by the probe. It is best to only include large objects which are likely to take up a lot of space in the reflection in order to save on rendering cost.

This can also be used to prevent an object from reflecting upon itself (for instance, a **ReflectionProbe** centered on a vehicle).

----

[bool](class_bool.md) **enable_shadows** = `false` [🔗](class_reflectionprobe.md)

- |void| **set_enable_shadows**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **are_shadows_enabled**()

If `true`, computes shadows in the reflection probe. This makes the reflection probe slower to render; you may want to disable this if using the [UPDATE_ALWAYS](class_reflectionprobe.md) [update_mode](class_reflectionprobe.md).

----

[float](class_float.md) **intensity** = `1.0` [🔗](class_reflectionprobe.md)

- |void| **set_intensity**(value\: [float](class_float.md))
- [float](class_float.md) **get_intensity**()

Defines the reflection intensity. Intensity modulates the strength of the reflection.

----

[bool](class_bool.md) **interior** = `false` [🔗](class_reflectionprobe.md)

- |void| **set_as_interior**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_set_as_interior**()

If `true`, reflections will ignore sky contribution.

----

[float](class_float.md) **max_distance** = `0.0` [🔗](class_reflectionprobe.md)

- |void| **set_max_distance**(value\: [float](class_float.md))
- [float](class_float.md) **get_max_distance**()

The maximum distance away from the **ReflectionProbe** an object can be before it is culled. Decrease this to improve performance, especially when using the [UPDATE_ALWAYS](class_reflectionprobe.md) [update_mode](class_reflectionprobe.md).

**Note:** The maximum reflection distance is always at least equal to the probe's extents. This means that decreasing [max_distance](class_reflectionprobe.md) will not always cull objects from reflections, especially if the reflection probe's box defined by its [size](class_reflectionprobe.md) is already large.

----

[float](class_float.md) **mesh_lod_threshold** = `1.0` [🔗](class_reflectionprobe.md)

- |void| **set_mesh_lod_threshold**(value\: [float](class_float.md))
- [float](class_float.md) **get_mesh_lod_threshold**()

The automatic LOD bias to use for meshes rendered within the **ReflectionProbe** (this is analog to [Viewport.mesh_lod_threshold](class_viewport.md)). Higher values will use less detailed versions of meshes that have LOD variations generated. If set to `0.0`, automatic LOD is disabled. Increase [mesh_lod_threshold](class_reflectionprobe.md) to improve performance at the cost of geometry detail, especially when using the [UPDATE_ALWAYS](class_reflectionprobe.md) [update_mode](class_reflectionprobe.md).

**Note:** [mesh_lod_threshold](class_reflectionprobe.md) does not affect [GeometryInstance3D](class_geometryinstance3d.md) visibility ranges (also known as "manual" LOD or hierarchical LOD).

----

[Vector3](class_vector3.md) **origin_offset** = `Vector3(0, 0, 0)` [🔗](class_reflectionprobe.md)

- |void| **set_origin_offset**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_origin_offset**()

Sets the origin offset to be used when this **ReflectionProbe** is in [box_projection](class_reflectionprobe.md) mode. This can be set to a non-zero value to ensure a reflection fits a rectangle-shaped room, while reducing the number of objects that "get in the way" of the reflection.

----

[int](class_int.md) **reflection_mask** = `1048575` [🔗](class_reflectionprobe.md)

- |void| **set_reflection_mask**(value\: [int](class_int.md))
- [int](class_int.md) **get_reflection_mask**()

Sets the reflection mask which determines what objects have reflections applied from this probe. Every [VisualInstance3D](class_visualinstance3d.md) with a layer included in this reflection mask will have reflections applied from this probe. See also [cull_mask](class_reflectionprobe.md), which can be used to exclude objects from appearing in the reflection while still making them affected by the **ReflectionProbe**.

----

[Vector3](class_vector3.md) **size** = `Vector3(20, 20, 20)` [🔗](class_reflectionprobe.md)

- |void| **set_size**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_size**()

The size of the reflection probe. The larger the size, the more space covered by the probe, which will lower the perceived resolution. It is best to keep the size only as large as you need it.

**Note:** To better fit areas that are not aligned to the grid, you can rotate the **ReflectionProbe** node.

----

[UpdateMode](class_reflectionprobe.md) **update_mode** = `0` [🔗](class_reflectionprobe.md)

- |void| **set_update_mode**(value\: [UpdateMode](class_reflectionprobe.md))
- [UpdateMode](class_reflectionprobe.md) **get_update_mode**()

Sets how frequently the **ReflectionProbe** is updated. Can be [UPDATE_ONCE](class_reflectionprobe.md) or [UPDATE_ALWAYS](class_reflectionprobe.md).
