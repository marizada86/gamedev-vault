---
title: "AStar2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_astar2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_astar2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_astar2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 10577ead9ffea15ef45e8d491144f33c2dd6789f50ff320a07dd6d1faf741f8c
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AStar2D

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

An implementation of A* for finding the shortest path between two vertices on a connected graph in 2D space.

## Description

An implementation of the A* algorithm, used to find the shortest path between two vertices on a connected graph in 2D space.

See [AStar3D](class_astar3d.md) for a more thorough explanation on how to use this class. **AStar2D** is a wrapper for [AStar3D](class_astar3d.md) that enforces 2D coordinates.

## Tutorials

- [Grid-based Navigation with AStarGrid2D Demo](https://store.godotengine.org/asset/godot-foundation/grid-based-navigation-with-astargrid2d-demo/)

## Properties

| [bool](class_bool.md) | [neighbor_filter_enabled](class_astar2d.md) | `false` |
| --- | --- | --- |

## Methods

| [float](class_float.md) | [_compute_cost](class_astar2d.md)(from_id\: [int](class_int.md), to_id\: [int](class_int.md)) \|virtual\| \|const\| |
| --- | --- |
| [float](class_float.md) | [_estimate_cost](class_astar2d.md)(from_id\: [int](class_int.md), end_id\: [int](class_int.md)) \|virtual\| \|const\| |
| [bool](class_bool.md) | [_filter_neighbor](class_astar2d.md)(from_id\: [int](class_int.md), neighbor_id\: [int](class_int.md)) \|virtual\| \|const\| |
| \|void\| | [add_point](class_astar2d.md)(id\: [int](class_int.md), position\: [Vector2](class_vector2.md), weight_scale\: [float](class_float.md) = 1.0) |
| [bool](class_bool.md) | [are_points_connected](class_astar2d.md)(id\: [int](class_int.md), to_id\: [int](class_int.md), bidirectional\: [bool](class_bool.md) = true) \|const\| |
| \|void\| | [clear](class_astar2d.md)() |
| \|void\| | [connect_points](class_astar2d.md)(id\: [int](class_int.md), to_id\: [int](class_int.md), bidirectional\: [bool](class_bool.md) = true) |
| \|void\| | [disconnect_points](class_astar2d.md)(id\: [int](class_int.md), to_id\: [int](class_int.md), bidirectional\: [bool](class_bool.md) = true) |
| [int](class_int.md) | [get_available_point_id](class_astar2d.md)() \|const\| |
| [int](class_int.md) | [get_closest_point](class_astar2d.md)(to_position\: [Vector2](class_vector2.md), include_disabled\: [bool](class_bool.md) = false) \|const\| |
| [Vector2](class_vector2.md) | [get_closest_position_in_segment](class_astar2d.md)(to_position\: [Vector2](class_vector2.md)) \|const\| |
| [PackedInt64Array](class_packedint64array.md) | [get_id_path](class_astar2d.md)(from_id\: [int](class_int.md), to_id\: [int](class_int.md), allow_partial_path\: [bool](class_bool.md) = false) |
| [int](class_int.md) | [get_point_capacity](class_astar2d.md)() \|const\| |
| [PackedInt64Array](class_packedint64array.md) | [get_point_connections](class_astar2d.md)(id\: [int](class_int.md)) |
| [int](class_int.md) | [get_point_count](class_astar2d.md)() \|const\| |
| [PackedInt64Array](class_packedint64array.md) | [get_point_ids](class_astar2d.md)() |
| [PackedVector2Array](class_packedvector2array.md) | [get_point_path](class_astar2d.md)(from_id\: [int](class_int.md), to_id\: [int](class_int.md), allow_partial_path\: [bool](class_bool.md) = false) |
| [Vector2](class_vector2.md) | [get_point_position](class_astar2d.md)(id\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_point_weight_scale](class_astar2d.md)(id\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [has_point](class_astar2d.md)(id\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_point_disabled](class_astar2d.md)(id\: [int](class_int.md)) \|const\| |
| \|void\| | [remove_point](class_astar2d.md)(id\: [int](class_int.md)) |
| \|void\| | [reserve_space](class_astar2d.md)(num_nodes\: [int](class_int.md)) |
| \|void\| | [set_point_disabled](class_astar2d.md)(id\: [int](class_int.md), disabled\: [bool](class_bool.md) = true) |
| \|void\| | [set_point_position](class_astar2d.md)(id\: [int](class_int.md), position\: [Vector2](class_vector2.md)) |
| \|void\| | [set_point_weight_scale](class_astar2d.md)(id\: [int](class_int.md), weight_scale\: [float](class_float.md)) |

----

## Property Descriptions

[bool](class_bool.md) **neighbor_filter_enabled** = `false` [🔗](class_astar2d.md)

- |void| **set_neighbor_filter_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_neighbor_filter_enabled**()

If `true` enables the filtering of neighbors via [_filter_neighbor()](class_astar2d.md).

----

## Method Descriptions

[float](class_float.md) **_compute_cost**(from_id\: [int](class_int.md), to_id\: [int](class_int.md)) |virtual| |const| [🔗](class_astar2d.md)

Called when computing the cost between two connected points.

Note that this function is hidden in the default **AStar2D** class.

----

[float](class_float.md) **_estimate_cost**(from_id\: [int](class_int.md), end_id\: [int](class_int.md)) |virtual| |const| [🔗](class_astar2d.md)

Called when estimating the cost between a point and the path's ending point.

Note that this function is hidden in the default **AStar2D** class.

----

[bool](class_bool.md) **_filter_neighbor**(from_id\: [int](class_int.md), neighbor_id\: [int](class_int.md)) |virtual| |const| [🔗](class_astar2d.md)

Called when neighboring enters processing and if [neighbor_filter_enabled](class_astar2d.md) is `true`. If `true` is returned the point will not be processed.

Note that this function is hidden in the default **AStar2D** class.

----

|void| **add_point**(id\: [int](class_int.md), position\: [Vector2](class_vector2.md), weight_scale\: [float](class_float.md) = 1.0) [🔗](class_astar2d.md)

Adds a new point at the given position with the given identifier. The `id` must be 0 or larger, and the `weight_scale` must be 0.0 or greater.

The `weight_scale` is multiplied by the result of [_compute_cost()](class_astar2d.md) when determining the overall cost of traveling across a segment from a neighboring point to this point. Thus, all else being equal, the algorithm prefers points with lower `weight_scale`s to form a path.

```gdscript
var astar = AStar2D.new()
astar.add_point(1, Vector2(1, 0), 4) # Adds the point (1, 0) with weight_scale 4 and id 1
```

```csharp
var astar = new AStar2D();
astar.AddPoint(1, new Vector2(1, 0), 4); // Adds the point (1, 0) with weight_scale 4 and id 1
```

If there already exists a point for the given `id`, its position and weight scale are updated to the given values.

----

[bool](class_bool.md) **are_points_connected**(id\: [int](class_int.md), to_id\: [int](class_int.md), bidirectional\: [bool](class_bool.md) = true) |const| [🔗](class_astar2d.md)

Returns whether there is a connection/segment between the given points. If `bidirectional` is `false`, returns whether movement from `id` to `to_id` is possible through this segment.

----

|void| **clear**() [🔗](class_astar2d.md)

Clears all the points and segments.

----

|void| **connect_points**(id\: [int](class_int.md), to_id\: [int](class_int.md), bidirectional\: [bool](class_bool.md) = true) [🔗](class_astar2d.md)

Creates a segment between the given points. If `bidirectional` is `false`, only movement from `id` to `to_id` is allowed, not the reverse direction.

```gdscript
var astar = AStar2D.new()
astar.add_point(1, Vector2(1, 1))
astar.add_point(2, Vector2(0, 5))
astar.connect_points(1, 2, false)
```

```csharp
var astar = new AStar2D();
astar.AddPoint(1, new Vector2(1, 1));
astar.AddPoint(2, new Vector2(0, 5));
astar.ConnectPoints(1, 2, false);
```

----

|void| **disconnect_points**(id\: [int](class_int.md), to_id\: [int](class_int.md), bidirectional\: [bool](class_bool.md) = true) [🔗](class_astar2d.md)

Deletes the segment between the given points. If `bidirectional` is `false`, only movement from `id` to `to_id` is prevented, and a unidirectional segment possibly remains.

----

[int](class_int.md) **get_available_point_id**() |const| [🔗](class_astar2d.md)

Returns the next available point ID with no point associated to it.

----

[int](class_int.md) **get_closest_point**(to_position\: [Vector2](class_vector2.md), include_disabled\: [bool](class_bool.md) = false) |const| [🔗](class_astar2d.md)

Returns the ID of the closest point to `to_position`, optionally taking disabled points into account. Returns `-1` if there are no points in the points pool.

**Note:** If several points are the closest to `to_position`, the one with the smallest ID will be returned, ensuring a deterministic result.

----

[Vector2](class_vector2.md) **get_closest_position_in_segment**(to_position\: [Vector2](class_vector2.md)) |const| [🔗](class_astar2d.md)

Returns the closest position to `to_position` that resides inside a segment between two connected points.

```gdscript
var astar = AStar2D.new()
astar.add_point(1, Vector2(0, 0))
astar.add_point(2, Vector2(0, 5))
astar.connect_points(1, 2)
var res = astar.get_closest_position_in_segment(Vector2(3, 3)) # Returns (0, 3)
```

```csharp
var astar = new AStar2D();
astar.AddPoint(1, new Vector2(0, 0));
astar.AddPoint(2, new Vector2(0, 5));
astar.ConnectPoints(1, 2);
Vector2 res = astar.GetClosestPositionInSegment(new Vector2(3, 3)); // Returns (0, 3)
```

The result is in the segment that goes from `y = 0` to `y = 5`. It's the closest position in the segment to the given point.

----

[PackedInt64Array](class_packedint64array.md) **get_id_path**(from_id\: [int](class_int.md), to_id\: [int](class_int.md), allow_partial_path\: [bool](class_bool.md) = false) [🔗](class_astar2d.md)

Returns an array with the IDs of the points that form the path found by AStar2D between the given points. The array is ordered from the starting point to the ending point of the path.

If `from_id` point is disabled, returns an empty array (even if `from_id == to_id`).

If `from_id` point is not disabled, there is no valid path to the target, and `allow_partial_path` is `true`, returns a path to the point closest to the target that can be reached.

**Note:** When `allow_partial_path` is `true` and `to_id` is disabled the search may take an unusually long time to finish.

```gdscript
var astar = AStar2D.new()
astar.add_point(1, Vector2(0, 0))
astar.add_point(2, Vector2(0, 1), 1) # Default weight is 1
astar.add_point(3, Vector2(1, 1))
astar.add_point(4, Vector2(2, 0))

astar.connect_points(1, 2, false)
astar.connect_points(2, 3, false)
astar.connect_points(4, 3, false)
astar.connect_points(1, 4, false)

var res = astar.get_id_path(1, 3) # Returns [1, 2, 3]
```

```csharp
var astar = new AStar2D();
astar.AddPoint(1, new Vector2(0, 0));
astar.AddPoint(2, new Vector2(0, 1), 1); // Default weight is 1
astar.AddPoint(3, new Vector2(1, 1));
astar.AddPoint(4, new Vector2(2, 0));

astar.ConnectPoints(1, 2, false);
astar.ConnectPoints(2, 3, false);
astar.ConnectPoints(4, 3, false);
astar.ConnectPoints(1, 4, false);
long[] res = astar.GetIdPath(1, 3); // Returns [1, 2, 3]
```

If you change the 2nd point's weight to 3, then the result will be `[1, 4, 3]` instead, because now even though the distance is longer, it's "easier" to get through point 4 than through point 2.

----

[int](class_int.md) **get_point_capacity**() |const| [🔗](class_astar2d.md)

Returns the capacity of the structure backing the points, useful in conjunction with [reserve_space()](class_astar2d.md).

----

[PackedInt64Array](class_packedint64array.md) **get_point_connections**(id\: [int](class_int.md)) [🔗](class_astar2d.md)

Returns an array with the IDs of the points that form the connection with the given point.

```gdscript
var astar = AStar2D.new()
astar.add_point(1, Vector2(0, 0))
astar.add_point(2, Vector2(0, 1))
astar.add_point(3, Vector2(1, 1))
astar.add_point(4, Vector2(2, 0))

astar.connect_points(1, 2, true)
astar.connect_points(1, 3, true)

var neighbors = astar.get_point_connections(1) # Returns [2, 3]
```

```csharp
var astar = new AStar2D();
astar.AddPoint(1, new Vector2(0, 0));
astar.AddPoint(2, new Vector2(0, 1));
astar.AddPoint(3, new Vector2(1, 1));
astar.AddPoint(4, new Vector2(2, 0));

astar.ConnectPoints(1, 2, true);
astar.ConnectPoints(1, 3, true);

long[] neighbors = astar.GetPointConnections(1); // Returns [2, 3]
```

----

[int](class_int.md) **get_point_count**() |const| [🔗](class_astar2d.md)

Returns the number of points currently in the points pool.

----

[PackedInt64Array](class_packedint64array.md) **get_point_ids**() [🔗](class_astar2d.md)

Returns an array of all point IDs.

----

[PackedVector2Array](class_packedvector2array.md) **get_point_path**(from_id\: [int](class_int.md), to_id\: [int](class_int.md), allow_partial_path\: [bool](class_bool.md) = false) [🔗](class_astar2d.md)

Returns an array with the points that are in the path found by AStar2D between the given points. The array is ordered from the starting point to the ending point of the path.

If `from_id` point is disabled, returns an empty array (even if `from_id == to_id`).

If `from_id` point is not disabled, there is no valid path to the target, and `allow_partial_path` is `true`, returns a path to the point closest to the target that can be reached.

**Note:** This method is not thread-safe; it can only be used from a single [Thread](class_thread.md) at a given time. Consider using [Mutex](class_mutex.md) to ensure exclusive access to one thread to avoid race conditions.

Additionally, when `allow_partial_path` is `true` and `to_id` is disabled the search may take an unusually long time to finish.

----

[Vector2](class_vector2.md) **get_point_position**(id\: [int](class_int.md)) |const| [🔗](class_astar2d.md)

Returns the position of the point associated with the given `id`.

----

[float](class_float.md) **get_point_weight_scale**(id\: [int](class_int.md)) |const| [🔗](class_astar2d.md)

Returns the weight scale of the point associated with the given `id`.

----

[bool](class_bool.md) **has_point**(id\: [int](class_int.md)) |const| [🔗](class_astar2d.md)

Returns whether a point associated with the given `id` exists.

----

[bool](class_bool.md) **is_point_disabled**(id\: [int](class_int.md)) |const| [🔗](class_astar2d.md)

Returns whether a point is disabled or not for pathfinding. By default, all points are enabled.

----

|void| **remove_point**(id\: [int](class_int.md)) [🔗](class_astar2d.md)

Removes the point associated with the given `id` from the points pool.

----

|void| **reserve_space**(num_nodes\: [int](class_int.md)) [🔗](class_astar2d.md)

Reserves space internally for `num_nodes` points. Useful if you're adding a known large number of points at once, such as points on a grid.

----

|void| **set_point_disabled**(id\: [int](class_int.md), disabled\: [bool](class_bool.md) = true) [🔗](class_astar2d.md)

Disables or enables the specified point for pathfinding. Useful for making a temporary obstacle.

----

|void| **set_point_position**(id\: [int](class_int.md), position\: [Vector2](class_vector2.md)) [🔗](class_astar2d.md)

Sets the `position` for the point with the given `id`.

----

|void| **set_point_weight_scale**(id\: [int](class_int.md), weight_scale\: [float](class_float.md)) [🔗](class_astar2d.md)

Sets the `weight_scale` for the point with the given `id`. The `weight_scale` is multiplied by the result of [_compute_cost()](class_astar2d.md) when determining the overall cost of traveling across a segment from a neighboring point to this point.
