---
title: "VisualInstance3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualinstance3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualinstance3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualinstance3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3d9b6f98372c98c8f617948acd950a516fd87fe619f9f0633e2366623eef9d0f
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualInstance3D

**Inherits:** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [Decal](class_decal.md), [FogVolume](class_fogvolume.md), [GeometryInstance3D](class_geometryinstance3d.md), [GPUParticlesAttractor3D](class_gpuparticlesattractor3d.md), [GPUParticlesCollision3D](class_gpuparticlescollision3d.md), [Light3D](class_light3d.md), [LightmapGI](class_lightmapgi.md), [OccluderInstance3D](class_occluderinstance3d.md), [OpenXRVisibilityMask](class_openxrvisibilitymask.md), [ReflectionProbe](class_reflectionprobe.md), [RootMotionView](class_rootmotionview.md), [VisibleOnScreenNotifier3D](class_visibleonscreennotifier3d.md), [VoxelGI](class_voxelgi.md)

Parent of all visual 3D nodes.

## Description

The **VisualInstance3D** is used to connect a resource to a visual representation. All visual 3D nodes inherit from the **VisualInstance3D**. In general, you should not access the **VisualInstance3D** properties directly as they are accessed and managed by the nodes that inherit from **VisualInstance3D**. **VisualInstance3D** is the node representation of the [RenderingServer](class_renderingserver.md) instance.

## Properties

| [int](class_int.md) | [layers](class_visualinstance3d.md) | `1` |
| --- | --- | --- |
| [float](class_float.md) | [sorting_offset](class_visualinstance3d.md) | `0.0` |
| [bool](class_bool.md) | [sorting_use_aabb_center](class_visualinstance3d.md) |  |

## Methods

| [AABB](class_aabb.md) | [_get_aabb](class_visualinstance3d.md)() \|virtual\| \|const\| |
| --- | --- |
| [AABB](class_aabb.md) | [get_aabb](class_visualinstance3d.md)() \|const\| |
| [RID](class_rid.md) | [get_base](class_visualinstance3d.md)() \|const\| |
| [RID](class_rid.md) | [get_instance](class_visualinstance3d.md)() \|const\| |
| [bool](class_bool.md) | [get_layer_mask_value](class_visualinstance3d.md)(layer_number\: [int](class_int.md)) \|const\| |
| \|void\| | [set_base](class_visualinstance3d.md)(base\: [RID](class_rid.md)) |
| \|void\| | [set_layer_mask_value](class_visualinstance3d.md)(layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) |

----

## Property Descriptions

[int](class_int.md) **layers** = `1` [🔗](class_visualinstance3d.md)

- |void| **set_layer_mask**(value\: [int](class_int.md))
- [int](class_int.md) **get_layer_mask**()

The render layer(s) this **VisualInstance3D** is drawn on.

This object will only be visible for [Camera3D](class_camera3d.md)s whose cull mask includes any of the render layers this **VisualInstance3D** is set to.

For [Light3D](class_light3d.md)s, this can be used to control which **VisualInstance3D**s are affected by a specific light. For [GPUParticles3D](class_gpuparticles3d.md), this can be used to control which particles are effected by a specific attractor. For [Decal](class_decal.md)s, this can be used to control which **VisualInstance3D**s are affected by a specific decal.

To adjust [layers](class_visualinstance3d.md) more easily using a script, use [get_layer_mask_value()](class_visualinstance3d.md) and [set_layer_mask_value()](class_visualinstance3d.md).

**Note:** [VoxelGI](class_voxelgi.md), SDFGI and [LightmapGI](class_lightmapgi.md) will always take all layers into account to determine what contributes to global illumination. If this is an issue, set [GeometryInstance3D.gi_mode](class_geometryinstance3d.md) to [GeometryInstance3D.GI_MODE_DISABLED](class_geometryinstance3d.md) for meshes and [Light3D.light_bake_mode](class_light3d.md) to [Light3D.BAKE_DISABLED](class_light3d.md) for lights to exclude them from global illumination.

----

[float](class_float.md) **sorting_offset** = `0.0` [🔗](class_visualinstance3d.md)

- |void| **set_sorting_offset**(value\: [float](class_float.md))
- [float](class_float.md) **get_sorting_offset**()

The amount by which the depth of this **VisualInstance3D** will be adjusted when sorting by depth. Uses the same units as the engine (which are typically meters). Adjusting it to a higher value will make the **VisualInstance3D** reliably draw on top of other **VisualInstance3D**s that are otherwise positioned at the same spot. To ensure it always draws on top of other objects around it (not positioned at the same spot), set the value to be greater than the distance between this **VisualInstance3D** and the other nearby **VisualInstance3D**s.

----

[bool](class_bool.md) **sorting_use_aabb_center** [🔗](class_visualinstance3d.md)

- |void| **set_sorting_use_aabb_center**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_sorting_use_aabb_center**()

If `true`, the object is sorted based on the [AABB](class_aabb.md) center. The object will be sorted based on the global position otherwise.

The [AABB](class_aabb.md) center based sorting is generally more accurate for 3D models. The position based sorting instead allows to better control the drawing order when working with [GPUParticles3D](class_gpuparticles3d.md) and [CPUParticles3D](class_cpuparticles3d.md).

----

## Method Descriptions

[AABB](class_aabb.md) **_get_aabb**() |virtual| |const| [🔗](class_visualinstance3d.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[AABB](class_aabb.md) **get_aabb**() |const| [🔗](class_visualinstance3d.md)

Returns the [AABB](class_aabb.md) (also known as the bounding box) for this **VisualInstance3D**.

----

[RID](class_rid.md) **get_base**() |const| [🔗](class_visualinstance3d.md)

Returns the RID of the resource associated with this **VisualInstance3D**. For example, if the Node is a [MeshInstance3D](class_meshinstance3d.md), this will return the RID of the associated [Mesh](class_mesh.md).

----

[RID](class_rid.md) **get_instance**() |const| [🔗](class_visualinstance3d.md)

Returns the RID of this instance. This RID is the same as the RID returned by [RenderingServer.instance_create()](class_renderingserver.md). This RID is needed if you want to call [RenderingServer](class_renderingserver.md) functions directly on this **VisualInstance3D**.

----

[bool](class_bool.md) **get_layer_mask_value**(layer_number\: [int](class_int.md)) |const| [🔗](class_visualinstance3d.md)

Returns whether or not the specified layer of the [layers](class_visualinstance3d.md) is enabled, given a `layer_number` between 1 and 20.

----

|void| **set_base**(base\: [RID](class_rid.md)) [🔗](class_visualinstance3d.md)

Sets the resource that is instantiated by this **VisualInstance3D**, which changes how the engine handles the **VisualInstance3D** under the hood. Equivalent to [RenderingServer.instance_set_base()](class_renderingserver.md).

----

|void| **set_layer_mask_value**(layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) [🔗](class_visualinstance3d.md)

Based on `value`, enables or disables the specified layer in the [layers](class_visualinstance3d.md), given a `layer_number` between 1 and 20.
