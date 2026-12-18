---
title: "VoxelGI"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_voxelgi.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_voxelgi.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_voxelgi.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1986a42900b2c176d3cf5fb8d063097a6fbb803eb05aeba0eee4ebe86d24d680
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VoxelGI

**Inherits:** [VisualInstance3D](class_visualinstance3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Real-time global illumination (GI) probe.

## Description

**VoxelGI**s are used to provide high-quality real-time indirect light and reflections to scenes. They precompute the effect of objects that emit light and the effect of static geometry to simulate the behavior of complex light in real-time. **VoxelGI**s need to be baked before having a visible effect. However, once baked, dynamic objects will receive light from them. Furthermore, lights can be fully dynamic or baked.

**Note:** **VoxelGI** is only supported in the Forward+ rendering method, not Mobile or Compatibility.

**Procedural generation:** **VoxelGI** can be baked in an exported project, which makes it suitable for procedurally generated or user-built levels as long as all the geometry is generated in advance. For games where geometry is generated at any time during gameplay, SDFGI is more suitable (see [Environment.sdfgi_enabled](class_environment.md)).

**Performance:** **VoxelGI** is relatively demanding on the GPU and is not suited to low-end hardware such as integrated graphics (consider [LightmapGI](class_lightmapgi.md) instead). To improve performance, adjust [ProjectSettings.rendering/global_illumination/voxel_gi/quality](class_projectsettings.md) and enable [ProjectSettings.rendering/global_illumination/gi/use_half_resolution](class_projectsettings.md) in the Project Settings. To provide a fallback for low-end hardware, consider adding an option to disable **VoxelGI** in your project's options menus. A **VoxelGI** node can be disabled by hiding it.

**Note:** Meshes should have sufficiently thick walls to avoid light leaks (avoid one-sided walls). For interior levels, enclose your level geometry in a sufficiently large box and bridge the loops to close the mesh. To further prevent light leaks, you can also strategically place temporary [MeshInstance3D](class_meshinstance3d.md) nodes with their [GeometryInstance3D.gi_mode](class_geometryinstance3d.md) set to [GeometryInstance3D.GI_MODE_STATIC](class_geometryinstance3d.md). These temporary nodes can then be hidden after baking the **VoxelGI** node.

## Tutorials

- [Using Voxel global illumination](../tutorials/3d/global_illumination/using_voxel_gi.md)

- [Third Person Shooter (TPS) Demo](https://store.godotengine.org/asset/godot-foundation/third-person-shooter-demo/)

## Properties

| [CameraAttributes](class_cameraattributes.md) | [camera_attributes](class_voxelgi.md) |  |
| --- | --- | --- |
| [VoxelGIData](class_voxelgidata.md) | [data](class_voxelgi.md) |  |
| [Vector3](class_vector3.md) | [size](class_voxelgi.md) | `Vector3(20, 20, 20)` |
| [Subdiv](class_voxelgi.md) | [subdiv](class_voxelgi.md) | `1` |

## Methods

| \|void\| | [bake](class_voxelgi.md)(from_node\: [Node](class_node.md) = null, create_visual_debug\: [bool](class_bool.md) = false) |
| --- | --- |
| \|void\| | [debug_bake](class_voxelgi.md)() |

----

## Enumerations

enum **Subdiv**: [🔗](class_voxelgi.md)

[Subdiv](class_voxelgi.md) **SUBDIV_64** = `0`

Use 64 subdivisions. This is the lowest quality setting, but the fastest. Use it if you can, but especially use it on lower-end hardware.

[Subdiv](class_voxelgi.md) **SUBDIV_128** = `1`

Use 128 subdivisions. This is the default quality setting.

[Subdiv](class_voxelgi.md) **SUBDIV_256** = `2`

Use 256 subdivisions.

[Subdiv](class_voxelgi.md) **SUBDIV_512** = `3`

Use 512 subdivisions. This is the highest quality setting, but the slowest. On lower-end hardware, this could cause the GPU to stall.

[Subdiv](class_voxelgi.md) **SUBDIV_MAX** = `4`

Represents the size of the [Subdiv](class_voxelgi.md) enum.

----

## Property Descriptions

[CameraAttributes](class_cameraattributes.md) **camera_attributes** [🔗](class_voxelgi.md)

- |void| **set_camera_attributes**(value\: [CameraAttributes](class_cameraattributes.md))
- [CameraAttributes](class_cameraattributes.md) **get_camera_attributes**()

The [CameraAttributes](class_cameraattributes.md) resource that specifies exposure levels to bake at. Auto-exposure and non exposure properties will be ignored. Exposure settings should be used to reduce the dynamic range present when baking. If exposure is too high, the **VoxelGI** will have banding artifacts or may have over-exposure artifacts.

----

[VoxelGIData](class_voxelgidata.md) **data** [🔗](class_voxelgi.md)

- |void| **set_probe_data**(value\: [VoxelGIData](class_voxelgidata.md))
- [VoxelGIData](class_voxelgidata.md) **get_probe_data**()

The [VoxelGIData](class_voxelgidata.md) resource that holds the data for this **VoxelGI**.

----

[Vector3](class_vector3.md) **size** = `Vector3(20, 20, 20)` [🔗](class_voxelgi.md)

- |void| **set_size**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_size**()

The size of the area covered by the **VoxelGI**. This must be `1.0` or greater on each axis.

**Note:** If you make the size larger without increasing the number of subdivisions with [subdiv](class_voxelgi.md), the size of each cell will increase and result in less detailed lighting.

----

[Subdiv](class_voxelgi.md) **subdiv** = `1` [🔗](class_voxelgi.md)

- |void| **set_subdiv**(value\: [Subdiv](class_voxelgi.md))
- [Subdiv](class_voxelgi.md) **get_subdiv**()

Number of times to subdivide the grid that the **VoxelGI** operates on. A higher number results in finer detail and thus higher visual quality, while lower numbers result in better performance.

----

## Method Descriptions

|void| **bake**(from_node\: [Node](class_node.md) = null, create_visual_debug\: [bool](class_bool.md) = false) [🔗](class_voxelgi.md)

Bakes the effect from all [GeometryInstance3D](class_geometryinstance3d.md)s marked with [GeometryInstance3D.GI_MODE_STATIC](class_geometryinstance3d.md) and [Light3D](class_light3d.md)s marked with either [Light3D.BAKE_STATIC](class_light3d.md) or [Light3D.BAKE_DYNAMIC](class_light3d.md). If `create_visual_debug` is `true`, after baking the light, this will generate a [MultiMesh](class_multimesh.md) that has a cube representing each solid cell with each cube colored to the cell's albedo color. This can be used to visualize the **VoxelGI**'s data and debug any issues that may be occurring.

**Note:** [bake()](class_voxelgi.md) works from the editor and in exported projects. This makes it suitable for procedurally generated or user-built levels. Baking a **VoxelGI** node generally takes from 5 to 20 seconds in most scenes. Reducing [subdiv](class_voxelgi.md) can speed up baking.

**Note:** [GeometryInstance3D](class_geometryinstance3d.md)s and [Light3D](class_light3d.md)s must be fully ready before [bake()](class_voxelgi.md) is called. If you are procedurally creating those and some meshes or lights are missing from your baked **VoxelGI**, use `call_deferred("bake")` instead of calling [bake()](class_voxelgi.md) directly.

----

|void| **debug_bake**() [🔗](class_voxelgi.md)

Calls [bake()](class_voxelgi.md) with `create_visual_debug` enabled.
