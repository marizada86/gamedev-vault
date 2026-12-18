---
title: "NavigationPathQueryParameters3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_navigationpathqueryparameters3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_navigationpathqueryparameters3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_navigationpathqueryparameters3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1dbdc1516384a6327b55cfad6fa72473a346284297b72b413dd003680cc06c9b
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# NavigationPathQueryParameters3D

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Provides parameters for 3D navigation path queries.

## Description

By changing various properties of this object, such as the start and target position, you can configure path queries to the [NavigationServer3D](class_navigationserver3d.md).

## Tutorials

- [Using NavigationPathQueryObjects](../tutorials/navigation/navigation_using_navigationpathqueryobjects.md)

## Properties

| [Array](class_array.md)\[[RID](class_rid.md)\] | [excluded_regions](class_navigationpathqueryparameters3d.md) | `[]` |
| --- | --- | --- |
| [Array](class_array.md)\[[RID](class_rid.md)\] | [included_regions](class_navigationpathqueryparameters3d.md) | `[]` |
| [RID](class_rid.md) | [map](class_navigationpathqueryparameters3d.md) | `RID()` |
| \|bitfield\|\[[PathMetadataFlags](class_navigationpathqueryparameters3d.md)\] | [metadata_flags](class_navigationpathqueryparameters3d.md) | `7` |
| [int](class_int.md) | [navigation_layers](class_navigationpathqueryparameters3d.md) | `1` |
| [PathPostProcessing](class_navigationpathqueryparameters3d.md) | [path_postprocessing](class_navigationpathqueryparameters3d.md) | `0` |
| [float](class_float.md) | [path_return_max_length](class_navigationpathqueryparameters3d.md) | `0.0` |
| [float](class_float.md) | [path_return_max_radius](class_navigationpathqueryparameters3d.md) | `0.0` |
| [float](class_float.md) | [path_search_max_distance](class_navigationpathqueryparameters3d.md) | `0.0` |
| [int](class_int.md) | [path_search_max_polygons](class_navigationpathqueryparameters3d.md) | `4096` |
| [PathfindingAlgorithm](class_navigationpathqueryparameters3d.md) | [pathfinding_algorithm](class_navigationpathqueryparameters3d.md) | `0` |
| [float](class_float.md) | [simplify_epsilon](class_navigationpathqueryparameters3d.md) | `0.0` |
| [bool](class_bool.md) | [simplify_path](class_navigationpathqueryparameters3d.md) | `false` |
| [Vector3](class_vector3.md) | [start_position](class_navigationpathqueryparameters3d.md) | `Vector3(0, 0, 0)` |
| [Vector3](class_vector3.md) | [target_position](class_navigationpathqueryparameters3d.md) | `Vector3(0, 0, 0)` |

----

## Enumerations

enum **PathfindingAlgorithm**: [🔗](class_navigationpathqueryparameters3d.md)

[PathfindingAlgorithm](class_navigationpathqueryparameters3d.md) **PATHFINDING_ALGORITHM_ASTAR** = `0`

The path query uses the default A* pathfinding algorithm.

----

enum **PathPostProcessing**: [🔗](class_navigationpathqueryparameters3d.md)

[PathPostProcessing](class_navigationpathqueryparameters3d.md) **PATH_POSTPROCESSING_CORRIDORFUNNEL** = `0`

Applies a funnel algorithm to the raw path corridor found by the pathfinding algorithm. This will result in the shortest path possible inside the path corridor. This postprocessing very much depends on the navigation mesh polygon layout and the created corridor. Especially tile- or gridbased layouts can face artificial corners with diagonal movement due to a jagged path corridor imposed by the cell shapes.

[PathPostProcessing](class_navigationpathqueryparameters3d.md) **PATH_POSTPROCESSING_EDGECENTERED** = `1`

Centers every position in the middle of the traveled navigation mesh's polygon edge. This creates better paths for tile- or grid-based layouts that restrict the movement to the cells' centers.

[PathPostProcessing](class_navigationpathqueryparameters3d.md) **PATH_POSTPROCESSING_NONE** = `2`

Applies no postprocessing and returns the raw path corridor as found by the pathfinding algorithm.

----

flags **PathMetadataFlags**: [🔗](class_navigationpathqueryparameters3d.md)

[PathMetadataFlags](class_navigationpathqueryparameters3d.md) **PATH_METADATA_INCLUDE_NONE** = `0`

Don't include any additional metadata about the returned path.

[PathMetadataFlags](class_navigationpathqueryparameters3d.md) **PATH_METADATA_INCLUDE_TYPES** = `1`

Include the type of navigation primitive (region or link) that each point of the path goes through.

[PathMetadataFlags](class_navigationpathqueryparameters3d.md) **PATH_METADATA_INCLUDE_RIDS** = `2`

Include the [RID](class_rid.md)s of the regions and links that each point of the path goes through.

[PathMetadataFlags](class_navigationpathqueryparameters3d.md) **PATH_METADATA_INCLUDE_OWNERS** = `4`

Include the `ObjectID`s of the [Object](class_object.md)s which manage the regions and links each point of the path goes through.

[PathMetadataFlags](class_navigationpathqueryparameters3d.md) **PATH_METADATA_INCLUDE_ALL** = `7`

Include all available metadata about the returned path.

----

## Property Descriptions

[Array](class_array.md)\[[RID](class_rid.md)\] **excluded_regions** = `[]` [🔗](class_navigationpathqueryparameters3d.md)

- |void| **set_excluded_regions**(value\: [Array](class_array.md)\[[RID](class_rid.md)\])
- [Array](class_array.md)\[[RID](class_rid.md)\] **get_excluded_regions**()

The list of region [RID](class_rid.md)s that will be excluded from the path query. Use [NavigationRegion3D.get_rid()](class_navigationregion3d.md) to get the [RID](class_rid.md) associated with a [NavigationRegion3D](class_navigationregion3d.md) node.

**Note:** The returned array is copied and any changes to it will not update the original property value. To update the value you need to modify the returned array, and then set it to the property again.

----

[Array](class_array.md)\[[RID](class_rid.md)\] **included_regions** = `[]` [🔗](class_navigationpathqueryparameters3d.md)

- |void| **set_included_regions**(value\: [Array](class_array.md)\[[RID](class_rid.md)\])
- [Array](class_array.md)\[[RID](class_rid.md)\] **get_included_regions**()

The list of region [RID](class_rid.md)s that will be included by the path query. Use [NavigationRegion3D.get_rid()](class_navigationregion3d.md) to get the [RID](class_rid.md) associated with a [NavigationRegion3D](class_navigationregion3d.md) node. If left empty all regions are included. If a region ends up being both included and excluded at the same time it will be excluded.

**Note:** The returned array is copied and any changes to it will not update the original property value. To update the value you need to modify the returned array, and then set it to the property again.

----

[RID](class_rid.md) **map** = `RID()` [🔗](class_navigationpathqueryparameters3d.md)

- |void| **set_map**(value\: [RID](class_rid.md))
- [RID](class_rid.md) **get_map**()

The navigation map [RID](class_rid.md) used in the path query.

----

|bitfield|\[[PathMetadataFlags](class_navigationpathqueryparameters3d.md)\] **metadata_flags** = `7` [🔗](class_navigationpathqueryparameters3d.md)

- |void| **set_metadata_flags**(value\: |bitfield|\[[PathMetadataFlags](class_navigationpathqueryparameters3d.md)\])
- |bitfield|\[[PathMetadataFlags](class_navigationpathqueryparameters3d.md)\] **get_metadata_flags**()

Additional information to include with the navigation path.

----

[int](class_int.md) **navigation_layers** = `1` [🔗](class_navigationpathqueryparameters3d.md)

- |void| **set_navigation_layers**(value\: [int](class_int.md))
- [int](class_int.md) **get_navigation_layers**()

The navigation layers the query will use (as a bitmask).

----

[PathPostProcessing](class_navigationpathqueryparameters3d.md) **path_postprocessing** = `0` [🔗](class_navigationpathqueryparameters3d.md)

- |void| **set_path_postprocessing**(value\: [PathPostProcessing](class_navigationpathqueryparameters3d.md))
- [PathPostProcessing](class_navigationpathqueryparameters3d.md) **get_path_postprocessing**()

The path postprocessing applied to the raw path corridor found by the [pathfinding_algorithm](class_navigationpathqueryparameters3d.md).

----

[float](class_float.md) **path_return_max_length** = `0.0` [🔗](class_navigationpathqueryparameters3d.md)

- |void| **set_path_return_max_length**(value\: [float](class_float.md))
- [float](class_float.md) **get_path_return_max_length**()

The maximum allowed length of the returned path in world units. A path will be clipped when going over this length. A value of `0` or below counts as disabled.

----

[float](class_float.md) **path_return_max_radius** = `0.0` [🔗](class_navigationpathqueryparameters3d.md)

- |void| **set_path_return_max_radius**(value\: [float](class_float.md))
- [float](class_float.md) **get_path_return_max_radius**()

The maximum allowed radius in world units that the returned path can be from the path start. The path will be clipped when going over this radius. A value of `0` or below counts as disabled.

**Note:** This will perform a sphere shaped clip operation on the path with the first path position being the sphere's center position.

----

[float](class_float.md) **path_search_max_distance** = `0.0` [🔗](class_navigationpathqueryparameters3d.md)

- |void| **set_path_search_max_distance**(value\: [float](class_float.md))
- [float](class_float.md) **get_path_search_max_distance**()

The maximum distance a searched polygon can be away from the start polygon before the pathfinding cancels the search for a path to the (possibly unreachable or very far away) target position polygon. In this case the pathfinding resets and builds a path from the start polygon to the polygon that was found closest to the target position so far. A value of `0` or below counts as unlimited. In case of unlimited the pathfinding will search all polygons connected with the start polygon until either the target position polygon is found or all available polygon search options are exhausted.

----

[int](class_int.md) **path_search_max_polygons** = `4096` [🔗](class_navigationpathqueryparameters3d.md)

- |void| **set_path_search_max_polygons**(value\: [int](class_int.md))
- [int](class_int.md) **get_path_search_max_polygons**()

The maximum number of polygons that are searched before the pathfinding cancels the search for a path to the (possibly unreachable or very far away) target position polygon. In this case the pathfinding resets and builds a path from the start polygon to the polygon that was found closest to the target position so far. A value of `0` or below counts as unlimited. In case of unlimited the pathfinding will search all polygons connected with the start polygon until either the target position polygon is found or all available polygon search options are exhausted.

----

[PathfindingAlgorithm](class_navigationpathqueryparameters3d.md) **pathfinding_algorithm** = `0` [🔗](class_navigationpathqueryparameters3d.md)

- |void| **set_pathfinding_algorithm**(value\: [PathfindingAlgorithm](class_navigationpathqueryparameters3d.md))
- [PathfindingAlgorithm](class_navigationpathqueryparameters3d.md) **get_pathfinding_algorithm**()

The pathfinding algorithm used in the path query.

----

[float](class_float.md) **simplify_epsilon** = `0.0` [🔗](class_navigationpathqueryparameters3d.md)

- |void| **set_simplify_epsilon**(value\: [float](class_float.md))
- [float](class_float.md) **get_simplify_epsilon**()

The path simplification amount in world units.

----

[bool](class_bool.md) **simplify_path** = `false` [🔗](class_navigationpathqueryparameters3d.md)

- |void| **set_simplify_path**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_simplify_path**()

If `true` a simplified version of the path will be returned with less critical path points removed. The simplification amount is controlled by [simplify_epsilon](class_navigationpathqueryparameters3d.md). The simplification uses a variant of Ramer-Douglas-Peucker algorithm for curve point decimation.

Path simplification can be helpful to mitigate various path following issues that can arise with certain agent types and script behaviors. E.g. "steering" agents or avoidance in "open fields".

----

[Vector3](class_vector3.md) **start_position** = `Vector3(0, 0, 0)` [🔗](class_navigationpathqueryparameters3d.md)

- |void| **set_start_position**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_start_position**()

The pathfinding start position in global coordinates.

----

[Vector3](class_vector3.md) **target_position** = `Vector3(0, 0, 0)` [🔗](class_navigationpathqueryparameters3d.md)

- |void| **set_target_position**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_target_position**()

The pathfinding target position in global coordinates.
