---
title: "NavigationRegion2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_navigationregion2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_navigationregion2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_navigationregion2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f47aa4943c9c345fdb1f234c9ae0c726e3fe485be26452fe39d489c51d710458
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# NavigationRegion2D

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [Node2D](class_node2d.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A traversable 2D region that [NavigationAgent2D](class_navigationagent2d.md)s can use for pathfinding.

## Description

A traversable 2D region based on a [NavigationPolygon](class_navigationpolygon.md) that [NavigationAgent2D](class_navigationagent2d.md)s can use for pathfinding.

Two regions can be connected to each other if they share a similar edge. You can set the minimum distance between two vertices required to connect two edges by using [NavigationServer2D.map_set_edge_connection_margin()](class_navigationserver2d.md).

**Note:** Overlapping two regions' navigation polygons is not enough for connecting two regions. They must share a similar edge.

The pathfinding cost of entering a region from another region can be controlled with the [enter_cost](class_navigationregion2d.md) value.

**Note:** This value is not added to the path cost when the start position is already inside this region.

The pathfinding cost of traveling distances inside this region can be controlled with the [travel_cost](class_navigationregion2d.md) multiplier.

**Note:** This node caches changes to its properties, so if you make changes to the underlying region [RID](class_rid.md) in [NavigationServer2D](class_navigationserver2d.md), they will not be reflected in this node's properties.

## Tutorials

- [Using NavigationRegions](../tutorials/navigation/navigation_using_navigationregions.md)

## Properties

| [bool](class_bool.md) | [enabled](class_navigationregion2d.md) | `true` |
| --- | --- | --- |
| [float](class_float.md) | [enter_cost](class_navigationregion2d.md) | `0.0` |
| [int](class_int.md) | [navigation_layers](class_navigationregion2d.md) | `1` |
| [NavigationPolygon](class_navigationpolygon.md) | [navigation_polygon](class_navigationregion2d.md) |  |
| [float](class_float.md) | [travel_cost](class_navigationregion2d.md) | `1.0` |
| [bool](class_bool.md) | [use_edge_connections](class_navigationregion2d.md) | `true` |

## Methods

| \|void\| | [bake_navigation_polygon](class_navigationregion2d.md)(on_thread\: [bool](class_bool.md) = true) |
| --- | --- |
| [Rect2](class_rect2.md) | [get_bounds](class_navigationregion2d.md)() \|const\| |
| [bool](class_bool.md) | [get_navigation_layer_value](class_navigationregion2d.md)(layer_number\: [int](class_int.md)) \|const\| |
| [RID](class_rid.md) | [get_navigation_map](class_navigationregion2d.md)() \|const\| |
| [RID](class_rid.md) | [get_region_rid](class_navigationregion2d.md)() \|const\| |
| [RID](class_rid.md) | [get_rid](class_navigationregion2d.md)() \|const\| |
| [bool](class_bool.md) | [is_baking](class_navigationregion2d.md)() \|const\| |
| \|void\| | [set_navigation_layer_value](class_navigationregion2d.md)(layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) |
| \|void\| | [set_navigation_map](class_navigationregion2d.md)(navigation_map\: [RID](class_rid.md)) |

----

## Signals

**bake_finished**() [🔗](class_navigationregion2d.md)

Emitted when a navigation polygon bake operation is completed.

----

**navigation_polygon_changed**() [🔗](class_navigationregion2d.md)

Emitted when the used navigation polygon is replaced or changes to the internals of the current navigation polygon are committed.

----

## Property Descriptions

[bool](class_bool.md) **enabled** = `true` [🔗](class_navigationregion2d.md)

- |void| **set_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_enabled**()

Determines if the **NavigationRegion2D** is enabled or disabled.

----

[float](class_float.md) **enter_cost** = `0.0` [🔗](class_navigationregion2d.md)

- |void| **set_enter_cost**(value\: [float](class_float.md))
- [float](class_float.md) **get_enter_cost**()

When pathfinding enters this region's navigation mesh from another region's navigation mesh, this property's value is added to the path distance used to determine the shortest path.

----

[int](class_int.md) **navigation_layers** = `1` [🔗](class_navigationregion2d.md)

- |void| **set_navigation_layers**(value\: [int](class_int.md))
- [int](class_int.md) **get_navigation_layers**()

A bitfield determining all navigation layers the region belongs to. These navigation layers can be checked upon when requesting a path with [NavigationServer2D.map_get_path()](class_navigationserver2d.md).

----

[NavigationPolygon](class_navigationpolygon.md) **navigation_polygon** [🔗](class_navigationregion2d.md)

- |void| **set_navigation_polygon**(value\: [NavigationPolygon](class_navigationpolygon.md))
- [NavigationPolygon](class_navigationpolygon.md) **get_navigation_polygon**()

The [NavigationPolygon](class_navigationpolygon.md) resource to use.

----

[float](class_float.md) **travel_cost** = `1.0` [🔗](class_navigationregion2d.md)

- |void| **set_travel_cost**(value\: [float](class_float.md))
- [float](class_float.md) **get_travel_cost**()

When pathfinding moves inside this region's navigation mesh the traveled distances are multiplied with [travel_cost](class_navigationregion2d.md) for determining the shortest path.

----

[bool](class_bool.md) **use_edge_connections** = `true` [🔗](class_navigationregion2d.md)

- |void| **set_use_edge_connections**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_use_edge_connections**()

If enabled the navigation region will use edge connections to connect with other navigation regions within proximity of the navigation map edge connection margin.

----

## Method Descriptions

|void| **bake_navigation_polygon**(on_thread\: [bool](class_bool.md) = true) [🔗](class_navigationregion2d.md)

Bakes the [NavigationPolygon](class_navigationpolygon.md). If `on_thread` is set to `true` (default), the baking is done on a separate thread.

----

[Rect2](class_rect2.md) **get_bounds**() |const| [🔗](class_navigationregion2d.md)

Returns the axis-aligned rectangle for the region's transformed navigation mesh.

----

[bool](class_bool.md) **get_navigation_layer_value**(layer_number\: [int](class_int.md)) |const| [🔗](class_navigationregion2d.md)

Returns whether or not the specified layer of the [navigation_layers](class_navigationregion2d.md) bitmask is enabled, given a `layer_number` between 1 and 32.

----

[RID](class_rid.md) **get_navigation_map**() |const| [🔗](class_navigationregion2d.md)

Returns the current navigation map [RID](class_rid.md) used by this region.

----

[RID](class_rid.md) **get_region_rid**() |const| [🔗](class_navigationregion2d.md)

**Deprecated:** Use [get_rid()](class_navigationregion2d.md) instead.

Returns the [RID](class_rid.md) of this region on the [NavigationServer2D](class_navigationserver2d.md).

----

[RID](class_rid.md) **get_rid**() |const| [🔗](class_navigationregion2d.md)

Returns the [RID](class_rid.md) of this region on the [NavigationServer2D](class_navigationserver2d.md). Combined with [NavigationServer2D.map_get_closest_point_owner()](class_navigationserver2d.md) can be used to identify the **NavigationRegion2D** closest to a point on the merged navigation map.

----

[bool](class_bool.md) **is_baking**() |const| [🔗](class_navigationregion2d.md)

Returns `true` when the [NavigationPolygon](class_navigationpolygon.md) is being baked on a background thread.

----

|void| **set_navigation_layer_value**(layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) [🔗](class_navigationregion2d.md)

Based on `value`, enables or disables the specified layer in the [navigation_layers](class_navigationregion2d.md) bitmask, given a `layer_number` between 1 and 32.

----

|void| **set_navigation_map**(navigation_map\: [RID](class_rid.md)) [🔗](class_navigationregion2d.md)

Sets the [RID](class_rid.md) of the navigation map this region should use. By default the region will automatically join the [World2D](class_world2d.md) default navigation map so this function is only required to override the default map.
