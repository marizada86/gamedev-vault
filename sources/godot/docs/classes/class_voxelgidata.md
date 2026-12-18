---
title: "VoxelGIData"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_voxelgidata.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_voxelgidata.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_voxelgidata.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6c8116258fabf110d8bbc1b923bf82ed3e19f643b59b34e2b1d990f4986e3840
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VoxelGIData

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Contains baked voxel global illumination data for use in a [VoxelGI](class_voxelgi.md) node.

## Description

**VoxelGIData** contains baked voxel global illumination for use in a [VoxelGI](class_voxelgi.md) node. **VoxelGIData** also offers several properties to adjust the final appearance of the global illumination. These properties can be adjusted at run-time without having to bake the [VoxelGI](class_voxelgi.md) node again.

**Note:** To prevent text-based scene files (`.tscn`) from growing too much and becoming slow to load and save, always save **VoxelGIData** to an external binary resource file (`.res`) instead of embedding it within the scene. This can be done by clicking the dropdown arrow next to the **VoxelGIData** resource, choosing **Edit**, clicking the floppy disk icon at the top of the Inspector then choosing **Save As...**.

## Tutorials

- [Third Person Shooter (TPS) Demo](https://store.godotengine.org/asset/godot-foundation/third-person-shooter-demo/)

## Properties

| [float](class_float.md) | [bias](class_voxelgidata.md) | `1.5` |
| --- | --- | --- |
| [float](class_float.md) | [dynamic_range](class_voxelgidata.md) | `2.0` |
| [float](class_float.md) | [energy](class_voxelgidata.md) | `1.0` |
| [bool](class_bool.md) | [interior](class_voxelgidata.md) | `false` |
| [float](class_float.md) | [normal_bias](class_voxelgidata.md) | `0.0` |
| [float](class_float.md) | [propagation](class_voxelgidata.md) | `0.5` |
| [bool](class_bool.md) | [use_two_bounces](class_voxelgidata.md) | `true` |

## Methods

| \|void\| | [allocate](class_voxelgidata.md)(to_cell_xform\: [Transform3D](class_transform3d.md), aabb\: [AABB](class_aabb.md), octree_size\: [Vector3](class_vector3.md), octree_cells\: [PackedByteArray](class_packedbytearray.md), data_cells\: [PackedByteArray](class_packedbytearray.md), distance_field\: [PackedByteArray](class_packedbytearray.md), level_counts\: [PackedInt32Array](class_packedint32array.md)) |
| --- | --- |
| [AABB](class_aabb.md) | [get_bounds](class_voxelgidata.md)() \|const\| |
| [PackedByteArray](class_packedbytearray.md) | [get_data_cells](class_voxelgidata.md)() \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [get_level_counts](class_voxelgidata.md)() \|const\| |
| [PackedByteArray](class_packedbytearray.md) | [get_octree_cells](class_voxelgidata.md)() \|const\| |
| [Vector3](class_vector3.md) | [get_octree_size](class_voxelgidata.md)() \|const\| |
| [Transform3D](class_transform3d.md) | [get_to_cell_xform](class_voxelgidata.md)() \|const\| |

----

## Property Descriptions

[float](class_float.md) **bias** = `1.5` [🔗](class_voxelgidata.md)

- |void| **set_bias**(value\: [float](class_float.md))
- [float](class_float.md) **get_bias**()

The normal bias to use for indirect lighting and reflections. Higher values reduce self-reflections visible in non-rough materials, at the cost of more visible light leaking and flatter-looking indirect lighting. To prioritize hiding self-reflections over lighting quality, set [bias](class_voxelgidata.md) to `0.0` and [normal_bias](class_voxelgidata.md) to a value between `1.0` and `2.0`.

----

[float](class_float.md) **dynamic_range** = `2.0` [🔗](class_voxelgidata.md)

- |void| **set_dynamic_range**(value\: [float](class_float.md))
- [float](class_float.md) **get_dynamic_range**()

The dynamic range to use (`1.0` represents a low dynamic range scene brightness). Higher values can be used to provide brighter indirect lighting, at the cost of more visible color banding in dark areas (both in indirect lighting and reflections). To avoid color banding, it's recommended to use the lowest value that does not result in visible light clipping.

----

[float](class_float.md) **energy** = `1.0` [🔗](class_voxelgidata.md)

- |void| **set_energy**(value\: [float](class_float.md))
- [float](class_float.md) **get_energy**()

The energy of the indirect lighting and reflections produced by the [VoxelGI](class_voxelgi.md) node. Higher values result in brighter indirect lighting. If indirect lighting looks too flat, try decreasing [propagation](class_voxelgidata.md) while increasing [energy](class_voxelgidata.md) at the same time. See also [use_two_bounces](class_voxelgidata.md) which influences the indirect lighting's effective brightness.

----

[bool](class_bool.md) **interior** = `false` [🔗](class_voxelgidata.md)

- |void| **set_interior**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_interior**()

If `true`, [Environment](class_environment.md) lighting is ignored by the [VoxelGI](class_voxelgi.md) node. If `false`, [Environment](class_environment.md) lighting is taken into account by the [VoxelGI](class_voxelgi.md) node. [Environment](class_environment.md) lighting updates in real-time, which means it can be changed without having to bake the [VoxelGI](class_voxelgi.md) node again.

----

[float](class_float.md) **normal_bias** = `0.0` [🔗](class_voxelgidata.md)

- |void| **set_normal_bias**(value\: [float](class_float.md))
- [float](class_float.md) **get_normal_bias**()

The normal bias to use for indirect lighting and reflections. Higher values reduce self-reflections visible in non-rough materials, at the cost of more visible light leaking and flatter-looking indirect lighting. See also [bias](class_voxelgidata.md). To prioritize hiding self-reflections over lighting quality, set [bias](class_voxelgidata.md) to `0.0` and [normal_bias](class_voxelgidata.md) to a value between `1.0` and `2.0`.

----

[float](class_float.md) **propagation** = `0.5` [🔗](class_voxelgidata.md)

- |void| **set_propagation**(value\: [float](class_float.md))
- [float](class_float.md) **get_propagation**()

The multiplier to use when light bounces off a surface. Higher values result in brighter indirect lighting. If indirect lighting looks too flat, try decreasing [propagation](class_voxelgidata.md) while increasing [energy](class_voxelgidata.md) at the same time. See also [use_two_bounces](class_voxelgidata.md) which influences the indirect lighting's effective brightness.

----

[bool](class_bool.md) **use_two_bounces** = `true` [🔗](class_voxelgidata.md)

- |void| **set_use_two_bounces**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_using_two_bounces**()

If `true`, performs two bounces of indirect lighting instead of one. This makes indirect lighting look more natural and brighter at a small performance cost. The second bounce is also visible in reflections. If the scene appears too bright after enabling [use_two_bounces](class_voxelgidata.md), adjust [propagation](class_voxelgidata.md) and [energy](class_voxelgidata.md).

----

## Method Descriptions

|void| **allocate**(to_cell_xform\: [Transform3D](class_transform3d.md), aabb\: [AABB](class_aabb.md), octree_size\: [Vector3](class_vector3.md), octree_cells\: [PackedByteArray](class_packedbytearray.md), data_cells\: [PackedByteArray](class_packedbytearray.md), distance_field\: [PackedByteArray](class_packedbytearray.md), level_counts\: [PackedInt32Array](class_packedint32array.md)) [🔗](class_voxelgidata.md)

Initializes this **VoxelGIData** with the specified data. `octree_cells` must be a multiple of 32. `octree_cells` must be double the size of `data_cells`. The allocated data can be retrieved later using the various getter methods.

----

[AABB](class_aabb.md) **get_bounds**() |const| [🔗](class_voxelgidata.md)

Returns the bounds of the baked voxel data as an [AABB](class_aabb.md), which should match [VoxelGI.size](class_voxelgi.md) after being baked (which only contains the size as a [Vector3](class_vector3.md)).

**Note:** If the size was modified without baking the VoxelGI data, then the value of [get_bounds()](class_voxelgidata.md) and [VoxelGI.size](class_voxelgi.md) will not match.

----

[PackedByteArray](class_packedbytearray.md) **get_data_cells**() |const| [🔗](class_voxelgidata.md)

Returns the baked cell data for this **VoxelGIData**.

----

[PackedInt32Array](class_packedint32array.md) **get_level_counts**() |const| [🔗](class_voxelgidata.md)

Returns the baked level counts for this **VoxelGIData**.

----

[PackedByteArray](class_packedbytearray.md) **get_octree_cells**() |const| [🔗](class_voxelgidata.md)

Returns the baked octree cell data for this **VoxelGIData**.

----

[Vector3](class_vector3.md) **get_octree_size**() |const| [🔗](class_voxelgidata.md)

Returns the baked octree size for this **VoxelGIData**, which corresponds to the number of subdivisions per axis. This can be viewed in the editor by hovering the **Bake VoxelGI** button at the top of the 3D editor viewport when a [VoxelGI](class_voxelgi.md) node is selected and looking at the **Subdivisions** field in the tooltip.

----

[Transform3D](class_transform3d.md) **get_to_cell_xform**() |const| [🔗](class_voxelgidata.md)

Returns the baked cell transform for this **VoxelGIData**.
