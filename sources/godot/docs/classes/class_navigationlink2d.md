---
title: "NavigationLink2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_navigationlink2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_navigationlink2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_navigationlink2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8886798c2fbd4da76dbcc2696be217c4b7be64a99149f543b5a09e1135147e6e
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# NavigationLink2D

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [Node2D](class_node2d.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A link between two positions on [NavigationRegion2D](class_navigationregion2d.md)s that agents can be routed through.

## Description

A link between two positions on [NavigationRegion2D](class_navigationregion2d.md)s that agents can be routed through. These positions can be on the same [NavigationRegion2D](class_navigationregion2d.md) or on two different ones. Links are useful to express navigation methods other than traveling along the surface of the navigation polygon, such as ziplines, teleporters, or gaps that can be jumped across.

## Tutorials

- [Using NavigationLinks](../tutorials/navigation/navigation_using_navigationlinks.md)

## Properties

| [bool](class_bool.md) | [bidirectional](class_navigationlink2d.md) | `true` |
| --- | --- | --- |
| [bool](class_bool.md) | [enabled](class_navigationlink2d.md) | `true` |
| [Vector2](class_vector2.md) | [end_position](class_navigationlink2d.md) | `Vector2(0, 0)` |
| [float](class_float.md) | [enter_cost](class_navigationlink2d.md) | `0.0` |
| [int](class_int.md) | [navigation_layers](class_navigationlink2d.md) | `1` |
| [Vector2](class_vector2.md) | [start_position](class_navigationlink2d.md) | `Vector2(0, 0)` |
| [float](class_float.md) | [travel_cost](class_navigationlink2d.md) | `1.0` |

## Methods

| [Vector2](class_vector2.md) | [get_global_end_position](class_navigationlink2d.md)() \|const\| |
| --- | --- |
| [Vector2](class_vector2.md) | [get_global_start_position](class_navigationlink2d.md)() \|const\| |
| [bool](class_bool.md) | [get_navigation_layer_value](class_navigationlink2d.md)(layer_number\: [int](class_int.md)) \|const\| |
| [RID](class_rid.md) | [get_navigation_map](class_navigationlink2d.md)() \|const\| |
| [RID](class_rid.md) | [get_rid](class_navigationlink2d.md)() \|const\| |
| \|void\| | [set_global_end_position](class_navigationlink2d.md)(position\: [Vector2](class_vector2.md)) |
| \|void\| | [set_global_start_position](class_navigationlink2d.md)(position\: [Vector2](class_vector2.md)) |
| \|void\| | [set_navigation_layer_value](class_navigationlink2d.md)(layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) |
| \|void\| | [set_navigation_map](class_navigationlink2d.md)(navigation_map\: [RID](class_rid.md)) |

----

## Property Descriptions

[bool](class_bool.md) **bidirectional** = `true` [🔗](class_navigationlink2d.md)

- |void| **set_bidirectional**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_bidirectional**()

Whether this link can be traveled in both directions or only from [start_position](class_navigationlink2d.md) to [end_position](class_navigationlink2d.md).

----

[bool](class_bool.md) **enabled** = `true` [🔗](class_navigationlink2d.md)

- |void| **set_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_enabled**()

Whether this link is currently active. If `false`, [NavigationServer2D.map_get_path()](class_navigationserver2d.md) will ignore this link.

----

[Vector2](class_vector2.md) **end_position** = `Vector2(0, 0)` [🔗](class_navigationlink2d.md)

- |void| **set_end_position**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_end_position**()

Ending position of the link.

This position will search out the nearest polygon in the navigation mesh to attach to.

The distance the link will search is controlled by [NavigationServer2D.map_set_link_connection_radius()](class_navigationserver2d.md).

----

[float](class_float.md) **enter_cost** = `0.0` [🔗](class_navigationlink2d.md)

- |void| **set_enter_cost**(value\: [float](class_float.md))
- [float](class_float.md) **get_enter_cost**()

When pathfinding enters this link from another region's navigation mesh the [enter_cost](class_navigationlink2d.md) value is added to the path distance for determining the shortest path.

----

[int](class_int.md) **navigation_layers** = `1` [🔗](class_navigationlink2d.md)

- |void| **set_navigation_layers**(value\: [int](class_int.md))
- [int](class_int.md) **get_navigation_layers**()

A bitfield determining all navigation layers the link belongs to. These navigation layers will be checked when requesting a path with [NavigationServer2D.map_get_path()](class_navigationserver2d.md).

----

[Vector2](class_vector2.md) **start_position** = `Vector2(0, 0)` [🔗](class_navigationlink2d.md)

- |void| **set_start_position**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_start_position**()

Starting position of the link.

This position will search out the nearest polygon in the navigation mesh to attach to.

The distance the link will search is controlled by [NavigationServer2D.map_set_link_connection_radius()](class_navigationserver2d.md).

----

[float](class_float.md) **travel_cost** = `1.0` [🔗](class_navigationlink2d.md)

- |void| **set_travel_cost**(value\: [float](class_float.md))
- [float](class_float.md) **get_travel_cost**()

When pathfinding moves along the link the traveled distance is multiplied with [travel_cost](class_navigationlink2d.md) for determining the shortest path.

----

## Method Descriptions

[Vector2](class_vector2.md) **get_global_end_position**() |const| [🔗](class_navigationlink2d.md)

Returns the [end_position](class_navigationlink2d.md) that is relative to the link as a global position.

----

[Vector2](class_vector2.md) **get_global_start_position**() |const| [🔗](class_navigationlink2d.md)

Returns the [start_position](class_navigationlink2d.md) that is relative to the link as a global position.

----

[bool](class_bool.md) **get_navigation_layer_value**(layer_number\: [int](class_int.md)) |const| [🔗](class_navigationlink2d.md)

Returns whether or not the specified layer of the [navigation_layers](class_navigationlink2d.md) bitmask is enabled, given a `layer_number` between 1 and 32.

----

[RID](class_rid.md) **get_navigation_map**() |const| [🔗](class_navigationlink2d.md)

Returns the current navigation map [RID](class_rid.md) used by this link.

----

[RID](class_rid.md) **get_rid**() |const| [🔗](class_navigationlink2d.md)

Returns the [RID](class_rid.md) of this link on the [NavigationServer2D](class_navigationserver2d.md).

----

|void| **set_global_end_position**(position\: [Vector2](class_vector2.md)) [🔗](class_navigationlink2d.md)

Sets the [end_position](class_navigationlink2d.md) that is relative to the link from a global `position`.

----

|void| **set_global_start_position**(position\: [Vector2](class_vector2.md)) [🔗](class_navigationlink2d.md)

Sets the [start_position](class_navigationlink2d.md) that is relative to the link from a global `position`.

----

|void| **set_navigation_layer_value**(layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) [🔗](class_navigationlink2d.md)

Based on `value`, enables or disables the specified layer in the [navigation_layers](class_navigationlink2d.md) bitmask, given a `layer_number` between 1 and 32.

----

|void| **set_navigation_map**(navigation_map\: [RID](class_rid.md)) [🔗](class_navigationlink2d.md)

Sets the [RID](class_rid.md) of the navigation map this link should use. By default the link will automatically join the [World2D](class_world2d.md) default navigation map so this function is only required to override the default map.
