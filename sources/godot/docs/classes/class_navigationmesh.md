---
title: "NavigationMesh"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_navigationmesh.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_navigationmesh.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_navigationmesh.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e6476676c48389ce0575478220796c2098d3bbf6150d651c7584cc9b49a3995e
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# NavigationMesh

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A navigation mesh that defines traversable areas and obstacles.

## Description

A navigation mesh is a collection of polygons that define which areas of an environment are traversable to aid agents in pathfinding through complicated spaces.

## Tutorials

- [Using NavigationMeshes](../tutorials/navigation/navigation_using_navigationmeshes.md)

- [3D Navigation Demo](https://store.godotengine.org/asset/godot-foundation/navigation-3d-demo/)

## Properties

| [float](class_float.md) | [agent_height](class_navigationmesh.md) | `1.5` |
| --- | --- | --- |
| [float](class_float.md) | [agent_max_climb](class_navigationmesh.md) | `0.25` |
| [float](class_float.md) | [agent_max_slope](class_navigationmesh.md) | `45.0` |
| [float](class_float.md) | [agent_radius](class_navigationmesh.md) | `0.5` |
| [float](class_float.md) | [border_size](class_navigationmesh.md) | `0.0` |
| [float](class_float.md) | [cell_height](class_navigationmesh.md) | `0.25` |
| [float](class_float.md) | [cell_size](class_navigationmesh.md) | `0.25` |
| [float](class_float.md) | [detail_sample_distance](class_navigationmesh.md) | `6.0` |
| [float](class_float.md) | [detail_sample_max_error](class_navigationmesh.md) | `1.0` |
| [float](class_float.md) | [edge_max_error](class_navigationmesh.md) | `1.3` |
| [float](class_float.md) | [edge_max_length](class_navigationmesh.md) | `0.0` |
| [AABB](class_aabb.md) | [filter_baking_aabb](class_navigationmesh.md) | `AABB(0, 0, 0, 0, 0, 0)` |
| [Vector3](class_vector3.md) | [filter_baking_aabb_offset](class_navigationmesh.md) | `Vector3(0, 0, 0)` |
| [bool](class_bool.md) | [filter_ledge_spans](class_navigationmesh.md) | `false` |
| [bool](class_bool.md) | [filter_low_hanging_obstacles](class_navigationmesh.md) | `false` |
| [bool](class_bool.md) | [filter_walkable_low_height_spans](class_navigationmesh.md) | `false` |
| [int](class_int.md) | [geometry_collision_mask](class_navigationmesh.md) | `4294967295` |
| [ParsedGeometryType](class_navigationmesh.md) | [geometry_parsed_geometry_type](class_navigationmesh.md) | `2` |
| [SourceGeometryMode](class_navigationmesh.md) | [geometry_source_geometry_mode](class_navigationmesh.md) | `0` |
| [StringName](class_stringname.md) | [geometry_source_group_name](class_navigationmesh.md) | `&"navigation_mesh_source_group"` |
| [float](class_float.md) | [region_merge_size](class_navigationmesh.md) | `20.0` |
| [float](class_float.md) | [region_min_size](class_navigationmesh.md) | `2.0` |
| [SamplePartitionType](class_navigationmesh.md) | [sample_partition_type](class_navigationmesh.md) | `0` |
| [float](class_float.md) | [vertices_per_polygon](class_navigationmesh.md) | `6.0` |

## Methods

| \|void\| | [add_polygon](class_navigationmesh.md)(polygon\: [PackedInt32Array](class_packedint32array.md)) |
| --- | --- |
| \|void\| | [clear](class_navigationmesh.md)() |
| \|void\| | [clear_polygons](class_navigationmesh.md)() |
| \|void\| | [create_from_mesh](class_navigationmesh.md)(mesh\: [Mesh](class_mesh.md)) |
| [bool](class_bool.md) | [get_collision_mask_value](class_navigationmesh.md)(layer_number\: [int](class_int.md)) \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [get_polygon](class_navigationmesh.md)(idx\: [int](class_int.md)) |
| [int](class_int.md) | [get_polygon_count](class_navigationmesh.md)() \|const\| |
| [PackedVector3Array](class_packedvector3array.md) | [get_vertices](class_navigationmesh.md)() \|const\| |
| \|void\| | [set_collision_mask_value](class_navigationmesh.md)(layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) |
| \|void\| | [set_vertices](class_navigationmesh.md)(vertices\: [PackedVector3Array](class_packedvector3array.md)) |

----

## Enumerations

enum **SamplePartitionType**: [🔗](class_navigationmesh.md)

[SamplePartitionType](class_navigationmesh.md) **SAMPLE_PARTITION_WATERSHED** = `0`

Watershed partitioning. Generally the best choice if you precompute the navigation mesh, use this if you have large open areas.

[SamplePartitionType](class_navigationmesh.md) **SAMPLE_PARTITION_MONOTONE** = `1`

Monotone partitioning. Use this if you want fast navigation mesh generation.

[SamplePartitionType](class_navigationmesh.md) **SAMPLE_PARTITION_LAYERS** = `2`

Layer partitioning. Good choice to use for tiled navigation mesh with medium and small sized tiles.

[SamplePartitionType](class_navigationmesh.md) **SAMPLE_PARTITION_MAX** = `3`

Represents the size of the [SamplePartitionType](class_navigationmesh.md) enum.

----

enum **ParsedGeometryType**: [🔗](class_navigationmesh.md)

[ParsedGeometryType](class_navigationmesh.md) **PARSED_GEOMETRY_MESH_INSTANCES** = `0`

Parses mesh instances as geometry. This includes [MeshInstance3D](class_meshinstance3d.md), [CSGShape3D](class_csgshape3d.md), and [GridMap](class_gridmap.md) nodes.

[ParsedGeometryType](class_navigationmesh.md) **PARSED_GEOMETRY_STATIC_COLLIDERS** = `1`

Parses [StaticBody3D](class_staticbody3d.md) colliders as geometry. The collider should be in any of the layers specified by [geometry_collision_mask](class_navigationmesh.md).

[ParsedGeometryType](class_navigationmesh.md) **PARSED_GEOMETRY_BOTH** = `2`

Both [PARSED_GEOMETRY_MESH_INSTANCES](class_navigationmesh.md) and [PARSED_GEOMETRY_STATIC_COLLIDERS](class_navigationmesh.md).

[ParsedGeometryType](class_navigationmesh.md) **PARSED_GEOMETRY_MAX** = `3`

Represents the size of the [ParsedGeometryType](class_navigationmesh.md) enum.

----

enum **SourceGeometryMode**: [🔗](class_navigationmesh.md)

[SourceGeometryMode](class_navigationmesh.md) **SOURCE_GEOMETRY_ROOT_NODE_CHILDREN** = `0`

Scans the child nodes of the root node recursively for geometry.

[SourceGeometryMode](class_navigationmesh.md) **SOURCE_GEOMETRY_GROUPS_WITH_CHILDREN** = `1`

Scans nodes in a group and their child nodes recursively for geometry. The group is specified by [geometry_source_group_name](class_navigationmesh.md).

[SourceGeometryMode](class_navigationmesh.md) **SOURCE_GEOMETRY_GROUPS_EXPLICIT** = `2`

Uses nodes in a group for geometry. The group is specified by [geometry_source_group_name](class_navigationmesh.md).

[SourceGeometryMode](class_navigationmesh.md) **SOURCE_GEOMETRY_MAX** = `3`

Represents the size of the [SourceGeometryMode](class_navigationmesh.md) enum.

----

## Property Descriptions

[float](class_float.md) **agent_height** = `1.5` [🔗](class_navigationmesh.md)

- |void| **set_agent_height**(value\: [float](class_float.md))
- [float](class_float.md) **get_agent_height**()

The minimum floor to ceiling height that will still allow the floor area to be considered walkable.

**Note:** While baking, this value will be rounded up to the nearest multiple of [cell_height](class_navigationmesh.md).

----

[float](class_float.md) **agent_max_climb** = `0.25` [🔗](class_navigationmesh.md)

- |void| **set_agent_max_climb**(value\: [float](class_float.md))
- [float](class_float.md) **get_agent_max_climb**()

The minimum ledge height that is considered to still be traversable.

**Note:** While baking, this value will be rounded down to the nearest multiple of [cell_height](class_navigationmesh.md).

----

[float](class_float.md) **agent_max_slope** = `45.0` [🔗](class_navigationmesh.md)

- |void| **set_agent_max_slope**(value\: [float](class_float.md))
- [float](class_float.md) **get_agent_max_slope**()

The maximum slope that is considered walkable, in degrees.

----

[float](class_float.md) **agent_radius** = `0.5` [🔗](class_navigationmesh.md)

- |void| **set_agent_radius**(value\: [float](class_float.md))
- [float](class_float.md) **get_agent_radius**()

The distance to erode/shrink the walkable area of the heightfield away from obstructions.

**Note:** While baking, this value will be rounded up to the nearest multiple of [cell_size](class_navigationmesh.md).

**Note:** The radius must be equal or higher than `0.0`. If the radius is `0.0`, it won't be possible to fix invalid outline overlaps and other precision errors during the baking process. As a result, some obstacles may be excluded incorrectly from the final navigation mesh, or may delete the navigation mesh's polygons.

----

[float](class_float.md) **border_size** = `0.0` [🔗](class_navigationmesh.md)

- |void| **set_border_size**(value\: [float](class_float.md))
- [float](class_float.md) **get_border_size**()

The size of the non-navigable border around the bake bounding area.

In conjunction with the [filter_baking_aabb](class_navigationmesh.md) and a [edge_max_error](class_navigationmesh.md) value at `1.0` or below the border size can be used to bake tile aligned navigation meshes without the tile edges being shrunk by [agent_radius](class_navigationmesh.md).

**Note:** If this value is not `0.0`, it will be rounded up to the nearest multiple of [cell_size](class_navigationmesh.md) during baking.

----

[float](class_float.md) **cell_height** = `0.25` [🔗](class_navigationmesh.md)

- |void| **set_cell_height**(value\: [float](class_float.md))
- [float](class_float.md) **get_cell_height**()

The cell height used to rasterize the navigation mesh vertices on the Y axis. Must match with the cell height on the navigation map.

----

[float](class_float.md) **cell_size** = `0.25` [🔗](class_navigationmesh.md)

- |void| **set_cell_size**(value\: [float](class_float.md))
- [float](class_float.md) **get_cell_size**()

The cell size used to rasterize the navigation mesh vertices on the XZ plane. Must match with the cell size on the navigation map.

----

[float](class_float.md) **detail_sample_distance** = `6.0` [🔗](class_navigationmesh.md)

- |void| **set_detail_sample_distance**(value\: [float](class_float.md))
- [float](class_float.md) **get_detail_sample_distance**()

The sampling distance to use when generating the detail mesh, in cell unit.

----

[float](class_float.md) **detail_sample_max_error** = `1.0` [🔗](class_navigationmesh.md)

- |void| **set_detail_sample_max_error**(value\: [float](class_float.md))
- [float](class_float.md) **get_detail_sample_max_error**()

The maximum distance the detail mesh surface should deviate from heightfield, in cell unit.

----

[float](class_float.md) **edge_max_error** = `1.3` [🔗](class_navigationmesh.md)

- |void| **set_edge_max_error**(value\: [float](class_float.md))
- [float](class_float.md) **get_edge_max_error**()

The maximum distance a simplified contour's border edges should deviate the original raw contour.

----

[float](class_float.md) **edge_max_length** = `0.0` [🔗](class_navigationmesh.md)

- |void| **set_edge_max_length**(value\: [float](class_float.md))
- [float](class_float.md) **get_edge_max_length**()

The maximum allowed length for contour edges along the border of the mesh. A value of `0.0` disables this feature.

**Note:** While baking, this value will be rounded up to the nearest multiple of [cell_size](class_navigationmesh.md).

----

[AABB](class_aabb.md) **filter_baking_aabb** = `AABB(0, 0, 0, 0, 0, 0)` [🔗](class_navigationmesh.md)

- |void| **set_filter_baking_aabb**(value\: [AABB](class_aabb.md))
- [AABB](class_aabb.md) **get_filter_baking_aabb**()

If the baking [AABB](class_aabb.md) has a volume the navigation mesh baking will be restricted to its enclosing area.

----

[Vector3](class_vector3.md) **filter_baking_aabb_offset** = `Vector3(0, 0, 0)` [🔗](class_navigationmesh.md)

- |void| **set_filter_baking_aabb_offset**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_filter_baking_aabb_offset**()

The position offset applied to the [filter_baking_aabb](class_navigationmesh.md) [AABB](class_aabb.md).

----

[bool](class_bool.md) **filter_ledge_spans** = `false` [🔗](class_navigationmesh.md)

- |void| **set_filter_ledge_spans**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_filter_ledge_spans**()

If `true`, marks spans that are ledges as non-walkable.

----

[bool](class_bool.md) **filter_low_hanging_obstacles** = `false` [🔗](class_navigationmesh.md)

- |void| **set_filter_low_hanging_obstacles**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_filter_low_hanging_obstacles**()

If `true`, marks non-walkable spans as walkable if their maximum is within [agent_max_climb](class_navigationmesh.md) of a walkable neighbor.

----

[bool](class_bool.md) **filter_walkable_low_height_spans** = `false` [🔗](class_navigationmesh.md)

- |void| **set_filter_walkable_low_height_spans**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_filter_walkable_low_height_spans**()

If `true`, marks walkable spans as not walkable if the clearance above the span is less than [agent_height](class_navigationmesh.md).

----

[int](class_int.md) **geometry_collision_mask** = `4294967295` [🔗](class_navigationmesh.md)

- |void| **set_collision_mask**(value\: [int](class_int.md))
- [int](class_int.md) **get_collision_mask**()

The physics layers to scan for static colliders.

Only used when [geometry_parsed_geometry_type](class_navigationmesh.md) is [PARSED_GEOMETRY_STATIC_COLLIDERS](class_navigationmesh.md) or [PARSED_GEOMETRY_BOTH](class_navigationmesh.md).

----

[ParsedGeometryType](class_navigationmesh.md) **geometry_parsed_geometry_type** = `2` [🔗](class_navigationmesh.md)

- |void| **set_parsed_geometry_type**(value\: [ParsedGeometryType](class_navigationmesh.md))
- [ParsedGeometryType](class_navigationmesh.md) **get_parsed_geometry_type**()

Determines which type of nodes will be parsed as geometry.

----

[SourceGeometryMode](class_navigationmesh.md) **geometry_source_geometry_mode** = `0` [🔗](class_navigationmesh.md)

- |void| **set_source_geometry_mode**(value\: [SourceGeometryMode](class_navigationmesh.md))
- [SourceGeometryMode](class_navigationmesh.md) **get_source_geometry_mode**()

The source of the geometry used when baking.

----

[StringName](class_stringname.md) **geometry_source_group_name** = `&"navigation_mesh_source_group"` [🔗](class_navigationmesh.md)

- |void| **set_source_group_name**(value\: [StringName](class_stringname.md))
- [StringName](class_stringname.md) **get_source_group_name**()

The name of the group to scan for geometry.

Only used when [geometry_source_geometry_mode](class_navigationmesh.md) is [SOURCE_GEOMETRY_GROUPS_WITH_CHILDREN](class_navigationmesh.md) or [SOURCE_GEOMETRY_GROUPS_EXPLICIT](class_navigationmesh.md).

----

[float](class_float.md) **region_merge_size** = `20.0` [🔗](class_navigationmesh.md)

- |void| **set_region_merge_size**(value\: [float](class_float.md))
- [float](class_float.md) **get_region_merge_size**()

Any regions with a size smaller than this will be merged with larger regions if possible.

**Note:** This value will be squared to calculate the number of cells. For example, a value of 20 will set the number of cells to 400.

----

[float](class_float.md) **region_min_size** = `2.0` [🔗](class_navigationmesh.md)

- |void| **set_region_min_size**(value\: [float](class_float.md))
- [float](class_float.md) **get_region_min_size**()

The minimum size of a region for it to be created.

**Note:** This value will be squared to calculate the minimum number of cells allowed to form isolated island areas. For example, a value of 8 will set the number of cells to 64.

----

[SamplePartitionType](class_navigationmesh.md) **sample_partition_type** = `0` [🔗](class_navigationmesh.md)

- |void| **set_sample_partition_type**(value\: [SamplePartitionType](class_navigationmesh.md))
- [SamplePartitionType](class_navigationmesh.md) **get_sample_partition_type**()

Partitioning algorithm for creating the navigation mesh polys.

----

[float](class_float.md) **vertices_per_polygon** = `6.0` [🔗](class_navigationmesh.md)

- |void| **set_vertices_per_polygon**(value\: [float](class_float.md))
- [float](class_float.md) **get_vertices_per_polygon**()

The maximum number of vertices allowed for polygons generated during the contour to polygon conversion process.

----

## Method Descriptions

|void| **add_polygon**(polygon\: [PackedInt32Array](class_packedint32array.md)) [🔗](class_navigationmesh.md)

Adds a polygon using the indices of the vertices you get when calling [get_vertices()](class_navigationmesh.md).

----

|void| **clear**() [🔗](class_navigationmesh.md)

Clears the internal arrays for vertices and polygon indices.

----

|void| **clear_polygons**() [🔗](class_navigationmesh.md)

Clears the array of polygons, but it doesn't clear the array of vertices.

----

|void| **create_from_mesh**(mesh\: [Mesh](class_mesh.md)) [🔗](class_navigationmesh.md)

Initializes the navigation mesh by setting the vertices and indices according to a [Mesh](class_mesh.md).

**Note:** The given `mesh` must be of type [Mesh.PRIMITIVE_TRIANGLES](class_mesh.md) and have an index array.

----

[bool](class_bool.md) **get_collision_mask_value**(layer_number\: [int](class_int.md)) |const| [🔗](class_navigationmesh.md)

Returns whether or not the specified layer of the [geometry_collision_mask](class_navigationmesh.md) is enabled, given a `layer_number` between 1 and 32.

----

[PackedInt32Array](class_packedint32array.md) **get_polygon**(idx\: [int](class_int.md)) [🔗](class_navigationmesh.md)

Returns a [PackedInt32Array](class_packedint32array.md) containing the indices of the vertices of a created polygon.

----

[int](class_int.md) **get_polygon_count**() |const| [🔗](class_navigationmesh.md)

Returns the number of polygons in the navigation mesh.

----

[PackedVector3Array](class_packedvector3array.md) **get_vertices**() |const| [🔗](class_navigationmesh.md)

Returns a [PackedVector3Array](class_packedvector3array.md) containing all the vertices being used to create the polygons.

----

|void| **set_collision_mask_value**(layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) [🔗](class_navigationmesh.md)

Based on `value`, enables or disables the specified layer in the [geometry_collision_mask](class_navigationmesh.md), given a `layer_number` between 1 and 32.

----

|void| **set_vertices**(vertices\: [PackedVector3Array](class_packedvector3array.md)) [🔗](class_navigationmesh.md)

Sets the vertices that can be then indexed to create polygons with the [add_polygon()](class_navigationmesh.md) method.
