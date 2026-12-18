---
title: "NavigationObstacle2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_navigationobstacle2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_navigationobstacle2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_navigationobstacle2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 323a22bcd6dc0cadb23e163d2ce16453f846400e93b9f7b86258d830c446985c
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# NavigationObstacle2D

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [Node2D](class_node2d.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

2D obstacle used to affect navigation mesh baking or constrain velocities of avoidance controlled agents.

## Description

An obstacle needs a navigation map and outline [vertices](class_navigationobstacle2d.md) defined to work correctly. The outlines can not cross or overlap.

Obstacles can be included in the navigation mesh baking process when [affect_navigation_mesh](class_navigationobstacle2d.md) is enabled. They do not add walkable geometry, instead their role is to discard other source geometry inside the shape. This can be used to prevent navigation mesh from appearing in unwanted places. If [carve_navigation_mesh](class_navigationobstacle2d.md) is enabled the baked shape will not be affected by offsets of the navigation mesh baking, e.g. the agent radius.

With [avoidance_enabled](class_navigationobstacle2d.md) the obstacle can constrain the avoidance velocities of avoidance using agents. If the obstacle's vertices are wound in clockwise order, avoidance agents will be pushed in by the obstacle, otherwise, avoidance agents will be pushed out. Obstacles using vertices and avoidance can warp to a new position but should not be moved every single frame as each change requires a rebuild of the avoidance map.

## Tutorials

- [Using NavigationObstacles](../tutorials/navigation/navigation_using_navigationobstacles.md)

## Properties

| [bool](class_bool.md) | [affect_navigation_mesh](class_navigationobstacle2d.md) | `false` |
| --- | --- | --- |
| [bool](class_bool.md) | [avoidance_enabled](class_navigationobstacle2d.md) | `true` |
| [int](class_int.md) | [avoidance_layers](class_navigationobstacle2d.md) | `1` |
| [bool](class_bool.md) | [carve_navigation_mesh](class_navigationobstacle2d.md) | `false` |
| [float](class_float.md) | [radius](class_navigationobstacle2d.md) | `0.0` |
| [Vector2](class_vector2.md) | [velocity](class_navigationobstacle2d.md) | `Vector2(0, 0)` |
| [PackedVector2Array](class_packedvector2array.md) | [vertices](class_navigationobstacle2d.md) | `PackedVector2Array()` |

## Methods

| [bool](class_bool.md) | [get_avoidance_layer_value](class_navigationobstacle2d.md)(layer_number\: [int](class_int.md)) \|const\| |
| --- | --- |
| [RID](class_rid.md) | [get_navigation_map](class_navigationobstacle2d.md)() \|const\| |
| [RID](class_rid.md) | [get_rid](class_navigationobstacle2d.md)() \|const\| |
| \|void\| | [set_avoidance_layer_value](class_navigationobstacle2d.md)(layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) |
| \|void\| | [set_navigation_map](class_navigationobstacle2d.md)(navigation_map\: [RID](class_rid.md)) |

----

## Property Descriptions

[bool](class_bool.md) **affect_navigation_mesh** = `false` [🔗](class_navigationobstacle2d.md)

- |void| **set_affect_navigation_mesh**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_affect_navigation_mesh**()

If enabled and parsed in a navigation mesh baking process the obstacle will discard source geometry inside its [vertices](class_navigationobstacle2d.md) defined shape.

----

[bool](class_bool.md) **avoidance_enabled** = `true` [🔗](class_navigationobstacle2d.md)

- |void| **set_avoidance_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_avoidance_enabled**()

If `true` the obstacle affects avoidance using agents.

----

[int](class_int.md) **avoidance_layers** = `1` [🔗](class_navigationobstacle2d.md)

- |void| **set_avoidance_layers**(value\: [int](class_int.md))
- [int](class_int.md) **get_avoidance_layers**()

A bitfield determining the avoidance layers for this obstacle. Agents with a matching bit on the their avoidance mask will avoid this obstacle.

----

[bool](class_bool.md) **carve_navigation_mesh** = `false` [🔗](class_navigationobstacle2d.md)

- |void| **set_carve_navigation_mesh**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_carve_navigation_mesh**()

If enabled the obstacle vertices will carve into the baked navigation mesh with the shape unaffected by additional offsets (e.g. agent radius).

It will still be affected by further postprocessing of the baking process, like edge and polygon simplification.

Requires [affect_navigation_mesh](class_navigationobstacle2d.md) to be enabled.

----

[float](class_float.md) **radius** = `0.0` [🔗](class_navigationobstacle2d.md)

- |void| **set_radius**(value\: [float](class_float.md))
- [float](class_float.md) **get_radius**()

Sets the avoidance radius for the obstacle.

----

[Vector2](class_vector2.md) **velocity** = `Vector2(0, 0)` [🔗](class_navigationobstacle2d.md)

- |void| **set_velocity**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_velocity**()

The wanted velocity for the obstacle, used by other agents to better predict the obstacle if it is moved with a velocity regularly (every frame), instead of warped to a new position.

**Note:** This property only affects avoidance for the obstacle's [radius](class_navigationobstacle2d.md). Does nothing for the obstacle's static vertices.

----

[PackedVector2Array](class_packedvector2array.md) **vertices** = `PackedVector2Array()` [🔗](class_navigationobstacle2d.md)

- |void| **set_vertices**(value\: [PackedVector2Array](class_packedvector2array.md))
- [PackedVector2Array](class_packedvector2array.md) **get_vertices**()

The outline vertices of the obstacle. If the vertices are winded in clockwise order, agents will be pushed in by the obstacle, otherwise they will be pushed out. Outlines cannot be crossed or overlap. If the obstacle is warped to a new position, agents cannot predict this movement and may get trapped inside the obstacle.

----

## Method Descriptions

[bool](class_bool.md) **get_avoidance_layer_value**(layer_number\: [int](class_int.md)) |const| [🔗](class_navigationobstacle2d.md)

Returns whether or not the specified layer of the [avoidance_layers](class_navigationobstacle2d.md) bitmask is enabled, given a `layer_number` between 1 and 32.

----

[RID](class_rid.md) **get_navigation_map**() |const| [🔗](class_navigationobstacle2d.md)

Returns the [RID](class_rid.md) of the navigation map for this NavigationObstacle node. This function returns always the map set on the NavigationObstacle node and not the map of the abstract obstacle on the NavigationServer. If the obstacle map is changed directly with the NavigationServer API the NavigationObstacle node will not be aware of the map change. Use [set_navigation_map()](class_navigationobstacle2d.md) to change the navigation map for the NavigationObstacle and also update the obstacle on the NavigationServer.

----

[RID](class_rid.md) **get_rid**() |const| [🔗](class_navigationobstacle2d.md)

Returns the [RID](class_rid.md) of this obstacle on the [NavigationServer2D](class_navigationserver2d.md).

----

|void| **set_avoidance_layer_value**(layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) [🔗](class_navigationobstacle2d.md)

Based on `value`, enables or disables the specified layer in the [avoidance_layers](class_navigationobstacle2d.md) bitmask, given a `layer_number` between 1 and 32.

----

|void| **set_navigation_map**(navigation_map\: [RID](class_rid.md)) [🔗](class_navigationobstacle2d.md)

Sets the [RID](class_rid.md) of the navigation map this NavigationObstacle node should use and also updates the `obstacle` on the NavigationServer.
