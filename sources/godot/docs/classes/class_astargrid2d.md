---
title: "AStarGrid2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_astargrid2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_astargrid2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_astargrid2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 873d72933c63f2abe93485790b2c060d6a292da1bda7c90442a971846ef5c772
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AStarGrid2D

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

An implementation of A* for finding the shortest path between two points on a partial 2D grid.

## Description

**AStarGrid2D** is a variant of [AStar2D](class_astar2d.md) that is specialized for partial 2D grids. It is simpler to use because it doesn't require you to manually create points and connect them together. This class also supports multiple types of heuristics, modes for diagonal movement, and a jumping mode to speed up calculations.

To use **AStarGrid2D**, you only need to set the [region](class_astargrid2d.md) of the grid, optionally set the [cell_size](class_astargrid2d.md), and then call the [update()](class_astargrid2d.md) method:

```gdscript
var astar_grid = AStarGrid2D.new()
astar_grid.region = Rect2i(0, 0, 32, 32)
astar_grid.cell_size = Vector2(16, 16)
astar_grid.update()
print(astar_grid.get_id_path(Vector2i(0, 0), Vector2i(3, 4))) # Prints [(0, 0), (1, 1), (2, 2), (3, 3), (3, 4)]
print(astar_grid.get_point_path(Vector2i(0, 0), Vector2i(3, 4))) # Prints [(0, 0), (16, 16), (32, 32), (48, 48), (48, 64)]
```

```csharp
AStarGrid2D astarGrid = new AStarGrid2D();
astarGrid.Region = new Rect2I(0, 0, 32, 32);
astarGrid.CellSize = new Vector2I(16, 16);
astarGrid.Update();
GD.Print(astarGrid.GetIdPath(Vector2I.Zero, new Vector2I(3, 4))); // Prints [(0, 0), (1, 1), (2, 2), (3, 3), (3, 4)]
GD.Print(astarGrid.GetPointPath(Vector2I.Zero, new Vector2I(3, 4))); // Prints [(0, 0), (16, 16), (32, 32), (48, 48), (48, 64)]
```

To remove a point from the pathfinding grid, it must be set as "solid" with [set_point_solid()](class_astargrid2d.md).

## Tutorials

- [Grid-based Navigation with AStarGrid2D Demo](https://store.godotengine.org/asset/godot-foundation/grid-based-navigation-with-astargrid2d-demo/)

## Properties

| [CellShape](class_astargrid2d.md) | [cell_shape](class_astargrid2d.md) | `0` |
| --- | --- | --- |
| [Vector2](class_vector2.md) | [cell_size](class_astargrid2d.md) | `Vector2(1, 1)` |
| [Heuristic](class_astargrid2d.md) | [default_compute_heuristic](class_astargrid2d.md) | `0` |
| [Heuristic](class_astargrid2d.md) | [default_estimate_heuristic](class_astargrid2d.md) | `0` |
| [DiagonalMode](class_astargrid2d.md) | [diagonal_mode](class_astargrid2d.md) | `0` |
| [bool](class_bool.md) | [jumping_enabled](class_astargrid2d.md) | `false` |
| [Vector2](class_vector2.md) | [offset](class_astargrid2d.md) | `Vector2(0, 0)` |
| [Rect2i](class_rect2i.md) | [region](class_astargrid2d.md) | `Rect2i(0, 0, 0, 0)` |
| [Vector2i](class_vector2i.md) | [size](class_astargrid2d.md) | `Vector2i(0, 0)` |

## Methods

| [float](class_float.md) | [_compute_cost](class_astargrid2d.md)(from_id\: [Vector2i](class_vector2i.md), to_id\: [Vector2i](class_vector2i.md)) \|virtual\| \|const\| |
| --- | --- |
| [float](class_float.md) | [_estimate_cost](class_astargrid2d.md)(from_id\: [Vector2i](class_vector2i.md), end_id\: [Vector2i](class_vector2i.md)) \|virtual\| \|const\| |
| \|void\| | [clear](class_astargrid2d.md)() |
| \|void\| | [fill_solid_region](class_astargrid2d.md)(region\: [Rect2i](class_rect2i.md), solid\: [bool](class_bool.md) = true) |
| \|void\| | [fill_weight_scale_region](class_astargrid2d.md)(region\: [Rect2i](class_rect2i.md), weight_scale\: [float](class_float.md)) |
| [Array](class_array.md)\[[Vector2i](class_vector2i.md)\] | [get_id_path](class_astargrid2d.md)(from_id\: [Vector2i](class_vector2i.md), to_id\: [Vector2i](class_vector2i.md), allow_partial_path\: [bool](class_bool.md) = false) |
| [Array](class_array.md)\[[Dictionary](class_dictionary.md)\] | [get_point_data_in_region](class_astargrid2d.md)(region\: [Rect2i](class_rect2i.md)) \|const\| |
| [PackedVector2Array](class_packedvector2array.md) | [get_point_path](class_astargrid2d.md)(from_id\: [Vector2i](class_vector2i.md), to_id\: [Vector2i](class_vector2i.md), allow_partial_path\: [bool](class_bool.md) = false) |
| [Vector2](class_vector2.md) | [get_point_position](class_astargrid2d.md)(id\: [Vector2i](class_vector2i.md)) \|const\| |
| [float](class_float.md) | [get_point_weight_scale](class_astargrid2d.md)(id\: [Vector2i](class_vector2i.md)) \|const\| |
| [bool](class_bool.md) | [is_dirty](class_astargrid2d.md)() \|const\| |
| [bool](class_bool.md) | [is_in_bounds](class_astargrid2d.md)(x\: [int](class_int.md), y\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_in_boundsv](class_astargrid2d.md)(id\: [Vector2i](class_vector2i.md)) \|const\| |
| [bool](class_bool.md) | [is_point_solid](class_astargrid2d.md)(id\: [Vector2i](class_vector2i.md)) \|const\| |
| \|void\| | [set_point_solid](class_astargrid2d.md)(id\: [Vector2i](class_vector2i.md), solid\: [bool](class_bool.md) = true) |
| \|void\| | [set_point_weight_scale](class_astargrid2d.md)(id\: [Vector2i](class_vector2i.md), weight_scale\: [float](class_float.md)) |
| \|void\| | [update](class_astargrid2d.md)() |

----

## Enumerations

enum **Heuristic**: [🔗](class_astargrid2d.md)

[Heuristic](class_astargrid2d.md) **HEURISTIC_EUCLIDEAN** = `0`

The [Euclidean heuristic](https://en.wikipedia.org/wiki/Euclidean_distance) to be used for the pathfinding using the following formula:

```
dx = abs(to_id.x - from_id.x)
dy = abs(to_id.y - from_id.y)
result = sqrt(dx * dx + dy * dy)
```

**Note:** This is also the internal heuristic used in [AStar3D](class_astar3d.md) and [AStar2D](class_astar2d.md) by default (with the inclusion of possible z-axis coordinate).

[Heuristic](class_astargrid2d.md) **HEURISTIC_MANHATTAN** = `1`

The [Manhattan heuristic](https://en.wikipedia.org/wiki/Taxicab_geometry) to be used for the pathfinding using the following formula:

```
dx = abs(to_id.x - from_id.x)
dy = abs(to_id.y - from_id.y)
result = dx + dy
```

**Note:** This heuristic is intended to be used with 4-side orthogonal movements, provided by setting the [diagonal_mode](class_astargrid2d.md) to [DIAGONAL_MODE_NEVER](class_astargrid2d.md).

[Heuristic](class_astargrid2d.md) **HEURISTIC_OCTILE** = `2`

The Octile heuristic to be used for the pathfinding using the following formula:

```
dx = abs(to_id.x - from_id.x)
dy = abs(to_id.y - from_id.y)
f = sqrt(2) - 1
result = (dx < dy) ? f * dx + dy : f * dy + dx;
```

[Heuristic](class_astargrid2d.md) **HEURISTIC_CHEBYSHEV** = `3`

The [Chebyshev heuristic](https://en.wikipedia.org/wiki/Chebyshev_distance) to be used for the pathfinding using the following formula:

```
dx = abs(to_id.x - from_id.x)
dy = abs(to_id.y - from_id.y)
result = max(dx, dy)
```

[Heuristic](class_astargrid2d.md) **HEURISTIC_MAX** = `4`

Represents the size of the [Heuristic](class_astargrid2d.md) enum.

----

enum **DiagonalMode**: [🔗](class_astargrid2d.md)

[DiagonalMode](class_astargrid2d.md) **DIAGONAL_MODE_ALWAYS** = `0`

The pathfinding algorithm will ignore solid neighbors around the target cell and allow passing using diagonals.

[DiagonalMode](class_astargrid2d.md) **DIAGONAL_MODE_NEVER** = `1`

The pathfinding algorithm will ignore all diagonals and the way will be always orthogonal.

[DiagonalMode](class_astargrid2d.md) **DIAGONAL_MODE_AT_LEAST_ONE_WALKABLE** = `2`

The pathfinding algorithm will avoid using diagonals if at least two obstacles have been placed around the neighboring cells of the specific path segment.

[DiagonalMode](class_astargrid2d.md) **DIAGONAL_MODE_ONLY_IF_NO_OBSTACLES** = `3`

The pathfinding algorithm will avoid using diagonals if any obstacle has been placed around the neighboring cells of the specific path segment.

[DiagonalMode](class_astargrid2d.md) **DIAGONAL_MODE_MAX** = `4`

Represents the size of the [DiagonalMode](class_astargrid2d.md) enum.

----

enum **CellShape**: [🔗](class_astargrid2d.md)

[CellShape](class_astargrid2d.md) **CELL_SHAPE_SQUARE** = `0`

Rectangular cell shape.

[CellShape](class_astargrid2d.md) **CELL_SHAPE_ISOMETRIC_RIGHT** = `1`

Diamond cell shape (for isometric look). Cell coordinates layout where the horizontal axis goes up-right, and the vertical one goes down-right.

[CellShape](class_astargrid2d.md) **CELL_SHAPE_ISOMETRIC_DOWN** = `2`

Diamond cell shape (for isometric look). Cell coordinates layout where the horizontal axis goes down-right, and the vertical one goes down-left.

[CellShape](class_astargrid2d.md) **CELL_SHAPE_MAX** = `3`

Represents the size of the [CellShape](class_astargrid2d.md) enum.

----

## Property Descriptions

[CellShape](class_astargrid2d.md) **cell_shape** = `0` [🔗](class_astargrid2d.md)

- |void| **set_cell_shape**(value\: [CellShape](class_astargrid2d.md))
- [CellShape](class_astargrid2d.md) **get_cell_shape**()

The cell shape. Affects how the positions are placed in the grid. If changed, [update()](class_astargrid2d.md) needs to be called before finding the next path.

----

[Vector2](class_vector2.md) **cell_size** = `Vector2(1, 1)` [🔗](class_astargrid2d.md)

- |void| **set_cell_size**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_cell_size**()

The size of the point cell which will be applied to calculate the resulting point position returned by [get_point_path()](class_astargrid2d.md). If changed, [update()](class_astargrid2d.md) needs to be called before finding the next path.

----

[Heuristic](class_astargrid2d.md) **default_compute_heuristic** = `0` [🔗](class_astargrid2d.md)

- |void| **set_default_compute_heuristic**(value\: [Heuristic](class_astargrid2d.md))
- [Heuristic](class_astargrid2d.md) **get_default_compute_heuristic**()

The default [Heuristic](class_astargrid2d.md) which will be used to calculate the cost between two points if [_compute_cost()](class_astargrid2d.md) was not overridden.

----

[Heuristic](class_astargrid2d.md) **default_estimate_heuristic** = `0` [🔗](class_astargrid2d.md)

- |void| **set_default_estimate_heuristic**(value\: [Heuristic](class_astargrid2d.md))
- [Heuristic](class_astargrid2d.md) **get_default_estimate_heuristic**()

The default [Heuristic](class_astargrid2d.md) which will be used to calculate the cost between the point and the end point if [_estimate_cost()](class_astargrid2d.md) was not overridden.

----

[DiagonalMode](class_astargrid2d.md) **diagonal_mode** = `0` [🔗](class_astargrid2d.md)

- |void| **set_diagonal_mode**(value\: [DiagonalMode](class_astargrid2d.md))
- [DiagonalMode](class_astargrid2d.md) **get_diagonal_mode**()

A specific [DiagonalMode](class_astargrid2d.md) mode which will force the path to avoid or accept the specified diagonals.

----

[bool](class_bool.md) **jumping_enabled** = `false` [🔗](class_astargrid2d.md)

- |void| **set_jumping_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_jumping_enabled**()

Enables or disables jumping to skip up the intermediate points and speeds up the searching algorithm.

**Note:** Currently, toggling it on disables the consideration of weight scaling in pathfinding.

----

[Vector2](class_vector2.md) **offset** = `Vector2(0, 0)` [🔗](class_astargrid2d.md)

- |void| **set_offset**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_offset**()

The offset of the grid which will be applied to calculate the resulting point position returned by [get_point_path()](class_astargrid2d.md). If changed, [update()](class_astargrid2d.md) needs to be called before finding the next path.

----

[Rect2i](class_rect2i.md) **region** = `Rect2i(0, 0, 0, 0)` [🔗](class_astargrid2d.md)

- |void| **set_region**(value\: [Rect2i](class_rect2i.md))
- [Rect2i](class_rect2i.md) **get_region**()

The region of grid cells available for pathfinding. If changed, [update()](class_astargrid2d.md) needs to be called before finding the next path.

----

[Vector2i](class_vector2i.md) **size** = `Vector2i(0, 0)` [🔗](class_astargrid2d.md)

- |void| **set_size**(value\: [Vector2i](class_vector2i.md))
- [Vector2i](class_vector2i.md) **get_size**()

**Deprecated:** Use [region](class_astargrid2d.md) instead.

The size of the grid (number of cells of size [cell_size](class_astargrid2d.md) on each axis). If changed, [update()](class_astargrid2d.md) needs to be called before finding the next path.

----

## Method Descriptions

[float](class_float.md) **_compute_cost**(from_id\: [Vector2i](class_vector2i.md), to_id\: [Vector2i](class_vector2i.md)) |virtual| |const| [🔗](class_astargrid2d.md)

Called when computing the cost between two connected points.

Note that this function is hidden in the default **AStarGrid2D** class.

----

[float](class_float.md) **_estimate_cost**(from_id\: [Vector2i](class_vector2i.md), end_id\: [Vector2i](class_vector2i.md)) |virtual| |const| [🔗](class_astargrid2d.md)

Called when estimating the cost between a point and the path's ending point.

Note that this function is hidden in the default **AStarGrid2D** class.

----

|void| **clear**() [🔗](class_astargrid2d.md)

Clears the grid and sets the [region](class_astargrid2d.md) to `Rect2i(0, 0, 0, 0)`.

----

|void| **fill_solid_region**(region\: [Rect2i](class_rect2i.md), solid\: [bool](class_bool.md) = true) [🔗](class_astargrid2d.md)

Fills the given `region` on the grid with the specified value for the solid flag.

**Note:** Calling [update()](class_astargrid2d.md) is not needed after the call of this function.

----

|void| **fill_weight_scale_region**(region\: [Rect2i](class_rect2i.md), weight_scale\: [float](class_float.md)) [🔗](class_astargrid2d.md)

Fills the given `region` on the grid with the specified value for the weight scale.

**Note:** Calling [update()](class_astargrid2d.md) is not needed after the call of this function.

----

[Array](class_array.md)\[[Vector2i](class_vector2i.md)\] **get_id_path**(from_id\: [Vector2i](class_vector2i.md), to_id\: [Vector2i](class_vector2i.md), allow_partial_path\: [bool](class_bool.md) = false) [🔗](class_astargrid2d.md)

Returns an array with the IDs of the points that form the path found by AStar2D between the given points. The array is ordered from the starting point to the ending point of the path.

If `from_id` point is disabled, returns an empty array (even if `from_id == to_id`).

If `from_id` point is not disabled, there is no valid path to the target, and `allow_partial_path` is `true`, returns a path to the point closest to the target that can be reached.

**Note:** When `allow_partial_path` is `true` and `to_id` is solid the search may take an unusually long time to finish.

----

[Array](class_array.md)\[[Dictionary](class_dictionary.md)\] **get_point_data_in_region**(region\: [Rect2i](class_rect2i.md)) |const| [🔗](class_astargrid2d.md)

Returns an array of dictionaries with point data (`id`: [Vector2i](class_vector2i.md), `position`: [Vector2](class_vector2.md), `solid`: [bool](class_bool.md), `weight_scale`: [float](class_float.md)) within a `region`.

----

[PackedVector2Array](class_packedvector2array.md) **get_point_path**(from_id\: [Vector2i](class_vector2i.md), to_id\: [Vector2i](class_vector2i.md), allow_partial_path\: [bool](class_bool.md) = false) [🔗](class_astargrid2d.md)

Returns an array with the points that are in the path found by **AStarGrid2D** between the given points. The array is ordered from the starting point to the ending point of the path.

If `from_id` point is disabled, returns an empty array (even if `from_id == to_id`).

If `from_id` point is not disabled, there is no valid path to the target, and `allow_partial_path` is `true`, returns a path to the point closest to the target that can be reached.

**Note:** This method is not thread-safe; it can only be used from a single [Thread](class_thread.md) at a given time. Consider using [Mutex](class_mutex.md) to ensure exclusive access to one thread to avoid race conditions.

Additionally, when `allow_partial_path` is `true` and `to_id` is solid the search may take an unusually long time to finish.

----

[Vector2](class_vector2.md) **get_point_position**(id\: [Vector2i](class_vector2i.md)) |const| [🔗](class_astargrid2d.md)

Returns the position of the point associated with the given `id`.

----

[float](class_float.md) **get_point_weight_scale**(id\: [Vector2i](class_vector2i.md)) |const| [🔗](class_astargrid2d.md)

Returns the weight scale of the point associated with the given `id`.

----

[bool](class_bool.md) **is_dirty**() |const| [🔗](class_astargrid2d.md)

Indicates that the grid parameters were changed and [update()](class_astargrid2d.md) needs to be called.

----

[bool](class_bool.md) **is_in_bounds**(x\: [int](class_int.md), y\: [int](class_int.md)) |const| [🔗](class_astargrid2d.md)

Returns `true` if the `x` and `y` is a valid grid coordinate (id), i.e. if it is inside [region](class_astargrid2d.md). Equivalent to `region.has_point(Vector2i(x, y))`.

----

[bool](class_bool.md) **is_in_boundsv**(id\: [Vector2i](class_vector2i.md)) |const| [🔗](class_astargrid2d.md)

Returns `true` if the `id` vector is a valid grid coordinate, i.e. if it is inside [region](class_astargrid2d.md). Equivalent to `region.has_point(id)`.

----

[bool](class_bool.md) **is_point_solid**(id\: [Vector2i](class_vector2i.md)) |const| [🔗](class_astargrid2d.md)

Returns `true` if a point is disabled for pathfinding. By default, all points are enabled.

----

|void| **set_point_solid**(id\: [Vector2i](class_vector2i.md), solid\: [bool](class_bool.md) = true) [🔗](class_astargrid2d.md)

Disables or enables the specified point for pathfinding. Useful for making an obstacle. By default, all points are enabled.

**Note:** Calling [update()](class_astargrid2d.md) is not needed after the call of this function.

----

|void| **set_point_weight_scale**(id\: [Vector2i](class_vector2i.md), weight_scale\: [float](class_float.md)) [🔗](class_astargrid2d.md)

Sets the `weight_scale` for the point with the given `id`. The `weight_scale` is multiplied by the result of [_compute_cost()](class_astargrid2d.md) when determining the overall cost of traveling across a segment from a neighboring point to this point.

**Note:** Calling [update()](class_astargrid2d.md) is not needed after the call of this function.

----

|void| **update**() [🔗](class_astargrid2d.md)

Updates the internal state of the grid according to the parameters to prepare it to search the path. Needs to be called if parameters like [region](class_astargrid2d.md), [cell_size](class_astargrid2d.md) or [offset](class_astargrid2d.md) are changed. [is_dirty()](class_astargrid2d.md) will return `true` if this is the case and this needs to be called.

**Note:** All point data (solidity and weight scale) will be cleared.
