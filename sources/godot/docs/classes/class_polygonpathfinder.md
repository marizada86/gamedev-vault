---
title: "PolygonPathFinder"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_polygonpathfinder.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_polygonpathfinder.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_polygonpathfinder.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4af5355a509fd64657cc0484a4a13f66da1da65303a77b11c2046c821395d4ed
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PolygonPathFinder

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

contribute

There is currently no description for this class. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!

## Methods

| [PackedVector2Array](class_packedvector2array.md) | [find_path](class_polygonpathfinder.md)(from\: [Vector2](class_vector2.md), to\: [Vector2](class_vector2.md)) |
| --- | --- |
| [Rect2](class_rect2.md) | [get_bounds](class_polygonpathfinder.md)() \|const\| |
| [Vector2](class_vector2.md) | [get_closest_point](class_polygonpathfinder.md)(point\: [Vector2](class_vector2.md)) \|const\| |
| [PackedVector2Array](class_packedvector2array.md) | [get_intersections](class_polygonpathfinder.md)(from\: [Vector2](class_vector2.md), to\: [Vector2](class_vector2.md)) \|const\| |
| [float](class_float.md) | [get_point_penalty](class_polygonpathfinder.md)(idx\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_point_inside](class_polygonpathfinder.md)(point\: [Vector2](class_vector2.md)) \|const\| |
| \|void\| | [set_point_penalty](class_polygonpathfinder.md)(idx\: [int](class_int.md), penalty\: [float](class_float.md)) |
| \|void\| | [setup](class_polygonpathfinder.md)(points\: [PackedVector2Array](class_packedvector2array.md), connections\: [PackedInt32Array](class_packedint32array.md)) |

----

## Method Descriptions

[PackedVector2Array](class_packedvector2array.md) **find_path**(from\: [Vector2](class_vector2.md), to\: [Vector2](class_vector2.md)) [🔗](class_polygonpathfinder.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Rect2](class_rect2.md) **get_bounds**() |const| [🔗](class_polygonpathfinder.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Vector2](class_vector2.md) **get_closest_point**(point\: [Vector2](class_vector2.md)) |const| [🔗](class_polygonpathfinder.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[PackedVector2Array](class_packedvector2array.md) **get_intersections**(from\: [Vector2](class_vector2.md), to\: [Vector2](class_vector2.md)) |const| [🔗](class_polygonpathfinder.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[float](class_float.md) **get_point_penalty**(idx\: [int](class_int.md)) |const| [🔗](class_polygonpathfinder.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **is_point_inside**(point\: [Vector2](class_vector2.md)) |const| [🔗](class_polygonpathfinder.md)

Returns `true` if `point` falls inside the polygon area.

```gdscript
var polygon_path_finder = PolygonPathFinder.new()
var points = [Vector2(0.0, 0.0), Vector2(1.0, 0.0), Vector2(0.0, 1.0)]
var connections = [0, 1, 1, 2, 2, 0]
polygon_path_finder.setup(points, connections)
print(polygon_path_finder.is_point_inside(Vector2(0.2, 0.2))) # Prints true
print(polygon_path_finder.is_point_inside(Vector2(1.0, 1.0))) # Prints false
```

```csharp
var polygonPathFinder = new PolygonPathFinder();
Vector2[] points =
[
    new Vector2(0.0f, 0.0f),
    new Vector2(1.0f, 0.0f),
    new Vector2(0.0f, 1.0f)
];
int[] connections = [0, 1, 1, 2, 2, 0];
polygonPathFinder.Setup(points, connections);
GD.Print(polygonPathFinder.IsPointInside(new Vector2(0.2f, 0.2f))); // Prints True
GD.Print(polygonPathFinder.IsPointInside(new Vector2(1.0f, 1.0f))); // Prints False
```

----

|void| **set_point_penalty**(idx\: [int](class_int.md), penalty\: [float](class_float.md)) [🔗](class_polygonpathfinder.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **setup**(points\: [PackedVector2Array](class_packedvector2array.md), connections\: [PackedInt32Array](class_packedint32array.md)) [🔗](class_polygonpathfinder.md)

Sets up **PolygonPathFinder** with an array of points that define the vertices of the polygon, and an array of indices that determine the edges of the polygon.

The length of `connections` must be even, returns an error if odd.

```gdscript
var polygon_path_finder = PolygonPathFinder.new()
var points = [Vector2(0.0, 0.0), Vector2(1.0, 0.0), Vector2(0.0, 1.0)]
var connections = [0, 1, 1, 2, 2, 0]
polygon_path_finder.setup(points, connections)
```

```csharp
var polygonPathFinder = new PolygonPathFinder();
Vector2[] points =
[
    new Vector2(0.0f, 0.0f),
    new Vector2(1.0f, 0.0f),
    new Vector2(0.0f, 1.0f)
];
int[] connections = [0, 1, 1, 2, 2, 0];
polygonPathFinder.Setup(points, connections);
```
