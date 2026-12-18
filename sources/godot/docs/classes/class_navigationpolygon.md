---
title: "NavigationPolygon"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_navigationpolygon.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_navigationpolygon.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_navigationpolygon.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 710b6d160d582f3feae78f847cd7931852a0f677519e734a0288b0d6654ac4bb
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# NavigationPolygon

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A 2D navigation mesh that describes a traversable surface for pathfinding.

## Description

A navigation mesh can be created either by baking it with the help of the [NavigationServer2D](class_navigationserver2d.md), or by adding vertices and convex polygon indices arrays manually.

To bake a navigation mesh at least one outline needs to be added that defines the outer bounds of the baked area.

```gdscript
var new_navigation_mesh = NavigationPolygon.new()
var bounding_outline = PackedVector2Array([Vector2(0, 0), Vector2(0, 50), Vector2(50, 50), Vector2(50, 0)])
new_navigation_mesh.add_outline(bounding_outline)
NavigationServer2D.bake_from_source_geometry_data(new_navigation_mesh, NavigationMeshSourceGeometryData2D.new());
$NavigationRegion2D.navigation_polygon = new_navigation_mesh
```

```csharp
var newNavigationMesh = new NavigationPolygon();
Vector2[] boundingOutline = [new Vector2(0, 0), new Vector2(0, 50), new Vector2(50, 50), new Vector2(50, 0)];
newNavigationMesh.AddOutline(boundingOutline);
NavigationServer2D.BakeFromSourceGeometryData(newNavigationMesh, new NavigationMeshSourceGeometryData2D());
GetNode<NavigationRegion2D>("NavigationRegion2D").NavigationPolygon = newNavigationMesh;
```

Adding vertices and polygon indices manually.

```gdscript
var new_navigation_mesh = NavigationPolygon.new()
var new_vertices = PackedVector2Array([Vector2(0, 0), Vector2(0, 50), Vector2(50, 50), Vector2(50, 0)])
new_navigation_mesh.vertices = new_vertices
var new_polygon_indices = PackedInt32Array([0, 1, 2, 3])
new_navigation_mesh.add_polygon(new_polygon_indices)
$NavigationRegion2D.navigation_polygon = new_navigation_mesh
```

```csharp
var newNavigationMesh = new NavigationPolygon();
Vector2[] newVertices = [new Vector2(0, 0), new Vector2(0, 50), new Vector2(50, 50), new Vector2(50, 0)];
newNavigationMesh.Vertices = newVertices;
int[] newPolygonIndices = [0, 1, 2, 3];
newNavigationMesh.AddPolygon(newPolygonIndices);
GetNode<NavigationRegion2D>("NavigationRegion2D").NavigationPolygon = newNavigationMesh;
```

## Tutorials

- [Using NavigationMeshes](../tutorials/navigation/navigation_using_navigationmeshes.md)

- [Navigation Polygon 2D Demo](https://store.godotengine.org/asset/godot-foundation/navigation-polygon-2d-demo/)

## Properties

| [float](class_float.md) | [agent_radius](class_navigationpolygon.md) | `10.0` |
| --- | --- | --- |
| [Rect2](class_rect2.md) | [baking_rect](class_navigationpolygon.md) | `Rect2(0, 0, 0, 0)` |
| [Vector2](class_vector2.md) | [baking_rect_offset](class_navigationpolygon.md) | `Vector2(0, 0)` |
| [float](class_float.md) | [border_size](class_navigationpolygon.md) | `0.0` |
| [float](class_float.md) | [cell_size](class_navigationpolygon.md) | `1.0` |
| [int](class_int.md) | [parsed_collision_mask](class_navigationpolygon.md) | `4294967295` |
| [ParsedGeometryType](class_navigationpolygon.md) | [parsed_geometry_type](class_navigationpolygon.md) | `2` |
| [SamplePartitionType](class_navigationpolygon.md) | [sample_partition_type](class_navigationpolygon.md) | `0` |
| [StringName](class_stringname.md) | [source_geometry_group_name](class_navigationpolygon.md) | `&"navigation_polygon_source_geometry_group"` |
| [SourceGeometryMode](class_navigationpolygon.md) | [source_geometry_mode](class_navigationpolygon.md) | `0` |

## Methods

| \|void\| | [add_outline](class_navigationpolygon.md)(outline\: [PackedVector2Array](class_packedvector2array.md)) |
| --- | --- |
| \|void\| | [add_outline_at_index](class_navigationpolygon.md)(outline\: [PackedVector2Array](class_packedvector2array.md), index\: [int](class_int.md)) |
| \|void\| | [add_polygon](class_navigationpolygon.md)(polygon\: [PackedInt32Array](class_packedint32array.md)) |
| \|void\| | [clear](class_navigationpolygon.md)() |
| \|void\| | [clear_outlines](class_navigationpolygon.md)() |
| \|void\| | [clear_polygons](class_navigationpolygon.md)() |
| [NavigationMesh](class_navigationmesh.md) | [get_navigation_mesh](class_navigationpolygon.md)() |
| [PackedVector2Array](class_packedvector2array.md) | [get_outline](class_navigationpolygon.md)(idx\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_outline_count](class_navigationpolygon.md)() \|const\| |
| [bool](class_bool.md) | [get_parsed_collision_mask_value](class_navigationpolygon.md)(layer_number\: [int](class_int.md)) \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [get_polygon](class_navigationpolygon.md)(idx\: [int](class_int.md)) |
| [int](class_int.md) | [get_polygon_count](class_navigationpolygon.md)() \|const\| |
| [PackedVector2Array](class_packedvector2array.md) | [get_vertices](class_navigationpolygon.md)() \|const\| |
| \|void\| | [make_polygons_from_outlines](class_navigationpolygon.md)() |
| \|void\| | [remove_outline](class_navigationpolygon.md)(idx\: [int](class_int.md)) |
| \|void\| | [set_outline](class_navigationpolygon.md)(idx\: [int](class_int.md), outline\: [PackedVector2Array](class_packedvector2array.md)) |
| \|void\| | [set_parsed_collision_mask_value](class_navigationpolygon.md)(layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) |
| \|void\| | [set_vertices](class_navigationpolygon.md)(vertices\: [PackedVector2Array](class_packedvector2array.md)) |

----

## Enumerations

enum **SamplePartitionType**: [🔗](class_navigationpolygon.md)

[SamplePartitionType](class_navigationpolygon.md) **SAMPLE_PARTITION_CONVEX_PARTITION** = `0`

Convex partitioning that results in a navigation mesh with convex polygons.

[SamplePartitionType](class_navigationpolygon.md) **SAMPLE_PARTITION_TRIANGULATE** = `1`

Triangulation partitioning that results in a navigation mesh with triangle polygons.

[SamplePartitionType](class_navigationpolygon.md) **SAMPLE_PARTITION_MAX** = `2`

Represents the size of the [SamplePartitionType](class_navigationpolygon.md) enum.

----

enum **ParsedGeometryType**: [🔗](class_navigationpolygon.md)

[ParsedGeometryType](class_navigationpolygon.md) **PARSED_GEOMETRY_MESH_INSTANCES** = `0`

Parses mesh instances as obstruction geometry. This includes [Polygon2D](class_polygon2d.md), [MeshInstance2D](class_meshinstance2d.md), [MultiMeshInstance2D](class_multimeshinstance2d.md), and [TileMap](class_tilemap.md) nodes.

Meshes are only parsed when they use a 2D vertices surface format.

[ParsedGeometryType](class_navigationpolygon.md) **PARSED_GEOMETRY_STATIC_COLLIDERS** = `1`

Parses [StaticBody2D](class_staticbody2d.md) and [TileMap](class_tilemap.md) colliders as obstruction geometry. The collider should be in any of the layers specified by [parsed_collision_mask](class_navigationpolygon.md).

[ParsedGeometryType](class_navigationpolygon.md) **PARSED_GEOMETRY_BOTH** = `2`

Both [PARSED_GEOMETRY_MESH_INSTANCES](class_navigationpolygon.md) and [PARSED_GEOMETRY_STATIC_COLLIDERS](class_navigationpolygon.md).

[ParsedGeometryType](class_navigationpolygon.md) **PARSED_GEOMETRY_MAX** = `3`

Represents the size of the [ParsedGeometryType](class_navigationpolygon.md) enum.

----

enum **SourceGeometryMode**: [🔗](class_navigationpolygon.md)

[SourceGeometryMode](class_navigationpolygon.md) **SOURCE_GEOMETRY_ROOT_NODE_CHILDREN** = `0`

Scans the child nodes of the root node recursively for geometry.

[SourceGeometryMode](class_navigationpolygon.md) **SOURCE_GEOMETRY_GROUPS_WITH_CHILDREN** = `1`

Scans nodes in a group and their child nodes recursively for geometry. The group is specified by [source_geometry_group_name](class_navigationpolygon.md).

[SourceGeometryMode](class_navigationpolygon.md) **SOURCE_GEOMETRY_GROUPS_EXPLICIT** = `2`

Uses nodes in a group for geometry. The group is specified by [source_geometry_group_name](class_navigationpolygon.md).

[SourceGeometryMode](class_navigationpolygon.md) **SOURCE_GEOMETRY_MAX** = `3`

Represents the size of the [SourceGeometryMode](class_navigationpolygon.md) enum.

----

## Property Descriptions

[float](class_float.md) **agent_radius** = `10.0` [🔗](class_navigationpolygon.md)

- |void| **set_agent_radius**(value\: [float](class_float.md))
- [float](class_float.md) **get_agent_radius**()

The distance to erode/shrink the walkable surface when baking the navigation mesh.

**Note:** The radius must be equal or higher than `0.0`. If the radius is `0.0`, it won't be possible to fix invalid outline overlaps and other precision errors during the baking process. As a result, some obstacles may be excluded incorrectly from the final navigation mesh, or may delete the navigation mesh's polygons.

----

[Rect2](class_rect2.md) **baking_rect** = `Rect2(0, 0, 0, 0)` [🔗](class_navigationpolygon.md)

- |void| **set_baking_rect**(value\: [Rect2](class_rect2.md))
- [Rect2](class_rect2.md) **get_baking_rect**()

If the baking [Rect2](class_rect2.md) has an area the navigation mesh baking will be restricted to its enclosing area.

----

[Vector2](class_vector2.md) **baking_rect_offset** = `Vector2(0, 0)` [🔗](class_navigationpolygon.md)

- |void| **set_baking_rect_offset**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_baking_rect_offset**()

The position offset applied to the [baking_rect](class_navigationpolygon.md) [Rect2](class_rect2.md).

----

[float](class_float.md) **border_size** = `0.0` [🔗](class_navigationpolygon.md)

- |void| **set_border_size**(value\: [float](class_float.md))
- [float](class_float.md) **get_border_size**()

The size of the non-navigable border around the bake bounding area defined by the [baking_rect](class_navigationpolygon.md) [Rect2](class_rect2.md).

In conjunction with the [baking_rect](class_navigationpolygon.md) the border size can be used to bake tile aligned navigation meshes without the tile edges being shrunk by [agent_radius](class_navigationpolygon.md).

----

[float](class_float.md) **cell_size** = `1.0` [🔗](class_navigationpolygon.md)

- |void| **set_cell_size**(value\: [float](class_float.md))
- [float](class_float.md) **get_cell_size**()

The cell size used to rasterize the navigation mesh vertices. Must match with the cell size on the navigation map.

----

[int](class_int.md) **parsed_collision_mask** = `4294967295` [🔗](class_navigationpolygon.md)

- |void| **set_parsed_collision_mask**(value\: [int](class_int.md))
- [int](class_int.md) **get_parsed_collision_mask**()

The physics layers to scan for static colliders.

Only used when [parsed_geometry_type](class_navigationpolygon.md) is [PARSED_GEOMETRY_STATIC_COLLIDERS](class_navigationpolygon.md) or [PARSED_GEOMETRY_BOTH](class_navigationpolygon.md).

----

[ParsedGeometryType](class_navigationpolygon.md) **parsed_geometry_type** = `2` [🔗](class_navigationpolygon.md)

- |void| **set_parsed_geometry_type**(value\: [ParsedGeometryType](class_navigationpolygon.md))
- [ParsedGeometryType](class_navigationpolygon.md) **get_parsed_geometry_type**()

Determines which type of nodes will be parsed as geometry.

----

[SamplePartitionType](class_navigationpolygon.md) **sample_partition_type** = `0` [🔗](class_navigationpolygon.md)

- |void| **set_sample_partition_type**(value\: [SamplePartitionType](class_navigationpolygon.md))
- [SamplePartitionType](class_navigationpolygon.md) **get_sample_partition_type**()

Partitioning algorithm for creating the navigation mesh polys.

----

[StringName](class_stringname.md) **source_geometry_group_name** = `&"navigation_polygon_source_geometry_group"` [🔗](class_navigationpolygon.md)

- |void| **set_source_geometry_group_name**(value\: [StringName](class_stringname.md))
- [StringName](class_stringname.md) **get_source_geometry_group_name**()

The group name of nodes that should be parsed for baking source geometry.

Only used when [source_geometry_mode](class_navigationpolygon.md) is [SOURCE_GEOMETRY_GROUPS_WITH_CHILDREN](class_navigationpolygon.md) or [SOURCE_GEOMETRY_GROUPS_EXPLICIT](class_navigationpolygon.md).

----

[SourceGeometryMode](class_navigationpolygon.md) **source_geometry_mode** = `0` [🔗](class_navigationpolygon.md)

- |void| **set_source_geometry_mode**(value\: [SourceGeometryMode](class_navigationpolygon.md))
- [SourceGeometryMode](class_navigationpolygon.md) **get_source_geometry_mode**()

The source of the geometry used when baking.

----

## Method Descriptions

|void| **add_outline**(outline\: [PackedVector2Array](class_packedvector2array.md)) [🔗](class_navigationpolygon.md)

Appends a [PackedVector2Array](class_packedvector2array.md) that contains the vertices of an outline to the internal array that contains all the outlines.

----

|void| **add_outline_at_index**(outline\: [PackedVector2Array](class_packedvector2array.md), index\: [int](class_int.md)) [🔗](class_navigationpolygon.md)

Adds a [PackedVector2Array](class_packedvector2array.md) that contains the vertices of an outline to the internal array that contains all the outlines at a fixed position.

----

|void| **add_polygon**(polygon\: [PackedInt32Array](class_packedint32array.md)) [🔗](class_navigationpolygon.md)

Adds a polygon using the indices of the vertices you get when calling [get_vertices()](class_navigationpolygon.md).

----

|void| **clear**() [🔗](class_navigationpolygon.md)

Clears the internal arrays for vertices and polygon indices.

----

|void| **clear_outlines**() [🔗](class_navigationpolygon.md)

Clears the array of the outlines, but it doesn't clear the vertices and the polygons that were created by them.

----

|void| **clear_polygons**() [🔗](class_navigationpolygon.md)

Clears the array of polygons, but it doesn't clear the array of outlines and vertices.

----

[NavigationMesh](class_navigationmesh.md) **get_navigation_mesh**() [🔗](class_navigationpolygon.md)

Returns the [NavigationMesh](class_navigationmesh.md) resulting from this navigation polygon. This navigation mesh can be used to update the navigation mesh of a region with the [NavigationServer3D.region_set_navigation_mesh()](class_navigationserver3d.md) API directly.

----

[PackedVector2Array](class_packedvector2array.md) **get_outline**(idx\: [int](class_int.md)) |const| [🔗](class_navigationpolygon.md)

Returns a [PackedVector2Array](class_packedvector2array.md) containing the vertices of an outline that was created in the editor or by script.

----

[int](class_int.md) **get_outline_count**() |const| [🔗](class_navigationpolygon.md)

Returns the number of outlines that were created in the editor or by script.

----

[bool](class_bool.md) **get_parsed_collision_mask_value**(layer_number\: [int](class_int.md)) |const| [🔗](class_navigationpolygon.md)

Returns whether or not the specified layer of the [parsed_collision_mask](class_navigationpolygon.md) is enabled, given a `layer_number` between 1 and 32.

----

[PackedInt32Array](class_packedint32array.md) **get_polygon**(idx\: [int](class_int.md)) [🔗](class_navigationpolygon.md)

Returns a [PackedInt32Array](class_packedint32array.md) containing the indices of the vertices of a created polygon.

----

[int](class_int.md) **get_polygon_count**() |const| [🔗](class_navigationpolygon.md)

Returns the count of all polygons.

----

[PackedVector2Array](class_packedvector2array.md) **get_vertices**() |const| [🔗](class_navigationpolygon.md)

Returns a [PackedVector2Array](class_packedvector2array.md) containing all the vertices being used to create the polygons.

----

|void| **make_polygons_from_outlines**() [🔗](class_navigationpolygon.md)

**Deprecated:** Use [NavigationServer2D.parse_source_geometry_data()](class_navigationserver2d.md) and [NavigationServer2D.bake_from_source_geometry_data()](class_navigationserver2d.md) instead.

Creates polygons from the outlines added in the editor or by script.

----

|void| **remove_outline**(idx\: [int](class_int.md)) [🔗](class_navigationpolygon.md)

Removes an outline created in the editor or by script. You have to call [make_polygons_from_outlines()](class_navigationpolygon.md) for the polygons to update.

----

|void| **set_outline**(idx\: [int](class_int.md), outline\: [PackedVector2Array](class_packedvector2array.md)) [🔗](class_navigationpolygon.md)

Changes an outline created in the editor or by script. You have to call [make_polygons_from_outlines()](class_navigationpolygon.md) for the polygons to update.

----

|void| **set_parsed_collision_mask_value**(layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) [🔗](class_navigationpolygon.md)

Based on `value`, enables or disables the specified layer in the [parsed_collision_mask](class_navigationpolygon.md), given a `layer_number` between 1 and 32.

----

|void| **set_vertices**(vertices\: [PackedVector2Array](class_packedvector2array.md)) [🔗](class_navigationpolygon.md)

Sets the vertices that can be then indexed to create polygons with the [add_polygon()](class_navigationpolygon.md) method.
