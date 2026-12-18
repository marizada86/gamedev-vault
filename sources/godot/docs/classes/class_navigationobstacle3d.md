---
title: "NavigationObstacle3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_navigationobstacle3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_navigationobstacle3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_navigationobstacle3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 57a3578e856468af07aa366abc07f51b28a8094a4ace6dff9abe0abfc5fde0c9
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# NavigationObstacle3D

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

3D obstacle used to affect navigation mesh baking or constrain velocities of avoidance controlled agents.

## Description

An obstacle needs a navigation map and outline [vertices](class_navigationobstacle3d.md) defined to work correctly. The outlines can not cross or overlap and are restricted to a plane projection. This means the y-axis of the vertices is ignored, instead the obstacle's global y-axis position is used for placement. The projected shape is extruded by the obstacles height along the y-axis.

Obstacles can be included in the navigation mesh baking process when [affect_navigation_mesh](class_navigationobstacle3d.md) is enabled. They do not add walkable geometry, instead their role is to discard other source geometry inside the shape. This can be used to prevent navigation mesh from appearing in unwanted places, e.g. inside "solid" geometry or on top of it. If [carve_navigation_mesh](class_navigationobstacle3d.md) is enabled the baked shape will not be affected by offsets of the navigation mesh baking, e.g. the agent radius.

With [avoidance_enabled](class_navigationobstacle3d.md) the obstacle can constrain the avoidance velocities of avoidance using agents. If the obstacle's vertices are wound in clockwise order, avoidance agents will be pushed in by the obstacle, otherwise, avoidance agents will be pushed out. Obstacles using vertices and avoidance can warp to a new position but should not be moved every single frame as each change requires a rebuild of the avoidance map.

## Tutorials

- [Using NavigationObstacles](../tutorials/navigation/navigation_using_navigationobstacles.md)

## Properties

| [bool](class_bool.md) | [affect_navigation_mesh](class_navigationobstacle3d.md) | `false` |
| --- | --- | --- |
| [bool](class_bool.md) | [avoidance_enabled](class_navigationobstacle3d.md) | `true` |
| [int](class_int.md) | [avoidance_layers](class_navigationobstacle3d.md) | `1` |
| [bool](class_bool.md) | [carve_navigation_mesh](class_navigationobstacle3d.md) | `false` |
| [float](class_float.md) | [height](class_navigationobstacle3d.md) | `1.0` |
| [float](class_float.md) | [radius](class_navigationobstacle3d.md) | `0.0` |
| [bool](class_bool.md) | [use_3d_avoidance](class_navigationobstacle3d.md) | `false` |
| [Vector3](class_vector3.md) | [velocity](class_navigationobstacle3d.md) | `Vector3(0, 0, 0)` |
| [PackedVector3Array](class_packedvector3array.md) | [vertices](class_navigationobstacle3d.md) | `PackedVector3Array()` |

## Methods

| [bool](class_bool.md) | [get_avoidance_layer_value](class_navigationobstacle3d.md)(layer_number\: [int](class_int.md)) \|const\| |
| --- | --- |
| [RID](class_rid.md) | [get_navigation_map](class_navigationobstacle3d.md)() \|const\| |
| [RID](class_rid.md) | [get_rid](class_navigationobstacle3d.md)() \|const\| |
| \|void\| | [set_avoidance_layer_value](class_navigationobstacle3d.md)(layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) |
| \|void\| | [set_navigation_map](class_navigationobstacle3d.md)(navigation_map\: [RID](class_rid.md)) |

----

## Property Descriptions

[bool](class_bool.md) **affect_navigation_mesh** = `false` [🔗](class_navigationobstacle3d.md)

- |void| **set_affect_navigation_mesh**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_affect_navigation_mesh**()

If enabled and parsed in a navigation mesh baking process the obstacle will discard source geometry inside its [vertices](class_navigationobstacle3d.md) and [height](class_navigationobstacle3d.md) defined shape.

----

[bool](class_bool.md) **avoidance_enabled** = `true` [🔗](class_navigationobstacle3d.md)

- |void| **set_avoidance_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_avoidance_enabled**()

If `true` the obstacle affects avoidance using agents.

----

[int](class_int.md) **avoidance_layers** = `1` [🔗](class_navigationobstacle3d.md)

- |void| **set_avoidance_layers**(value\: [int](class_int.md))
- [int](class_int.md) **get_avoidance_layers**()

A bitfield determining the avoidance layers for this obstacle. Agents with a matching bit on the their avoidance mask will avoid this obstacle.

----

[bool](class_bool.md) **carve_navigation_mesh** = `false` [🔗](class_navigationobstacle3d.md)

- |void| **set_carve_navigation_mesh**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_carve_navigation_mesh**()

If enabled the obstacle vertices will carve into the baked navigation mesh with the shape unaffected by additional offsets (e.g. agent radius).

It will still be affected by further postprocessing of the baking process, like edge and polygon simplification.

Requires [affect_navigation_mesh](class_navigationobstacle3d.md) to be enabled.

----

[float](class_float.md) **height** = `1.0` [🔗](class_navigationobstacle3d.md)

- |void| **set_height**(value\: [float](class_float.md))
- [float](class_float.md) **get_height**()

Sets the obstacle height used in 2D avoidance. 2D avoidance using agents ignore obstacles that are below or above them.

----

[float](class_float.md) **radius** = `0.0` [🔗](class_navigationobstacle3d.md)

- |void| **set_radius**(value\: [float](class_float.md))
- [float](class_float.md) **get_radius**()

Sets the avoidance radius for the obstacle.

----

[bool](class_bool.md) **use_3d_avoidance** = `false` [🔗](class_navigationobstacle3d.md)

- |void| **set_use_3d_avoidance**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_use_3d_avoidance**()

If `true` the obstacle affects 3D avoidance using agents with obstacle [radius](class_navigationobstacle3d.md).

If `false` the obstacle affects 2D avoidance using agents with both obstacle [vertices](class_navigationobstacle3d.md) as well as obstacle [radius](class_navigationobstacle3d.md).

----

[Vector3](class_vector3.md) **velocity** = `Vector3(0, 0, 0)` [🔗](class_navigationobstacle3d.md)

- |void| **set_velocity**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_velocity**()

The wanted velocity for the obstacle, used by other agents to better predict the obstacle if it is moved with a velocity regularly (every frame), instead of warped to a new position.

**Note:** This property only affects avoidance for the obstacle's [radius](class_navigationobstacle3d.md). Does nothing for the obstacle's static vertices.

----

[PackedVector3Array](class_packedvector3array.md) **vertices** = `PackedVector3Array()` [🔗](class_navigationobstacle3d.md)

- |void| **set_vertices**(value\: [PackedVector3Array](class_packedvector3array.md))
- [PackedVector3Array](class_packedvector3array.md) **get_vertices**()

The outline vertices of the obstacle. If the vertices are winded in clockwise order, agents will be pushed in by the obstacle, otherwise they will be pushed out. Outlines cannot be crossed or overlap. If the obstacle is warped to a new position, agents cannot predict this movement and may get trapped inside the obstacle.

----

## Method Descriptions

[bool](class_bool.md) **get_avoidance_layer_value**(layer_number\: [int](class_int.md)) |const| [🔗](class_navigationobstacle3d.md)

Returns whether or not the specified layer of the [avoidance_layers](class_navigationobstacle3d.md) bitmask is enabled, given a `layer_number` between 1 and 32.

----

[RID](class_rid.md) **get_navigation_map**() |const| [🔗](class_navigationobstacle3d.md)

Returns the [RID](class_rid.md) of the navigation map for this NavigationObstacle node. This function returns always the map set on the NavigationObstacle node and not the map of the abstract obstacle on the NavigationServer. If the obstacle map is changed directly with the NavigationServer API the NavigationObstacle node will not be aware of the map change. Use [set_navigation_map()](class_navigationobstacle3d.md) to change the navigation map for the NavigationObstacle and also update the obstacle on the NavigationServer.

----

[RID](class_rid.md) **get_rid**() |const| [🔗](class_navigationobstacle3d.md)

Returns the [RID](class_rid.md) of this obstacle on the [NavigationServer3D](class_navigationserver3d.md).

----

|void| **set_avoidance_layer_value**(layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) [🔗](class_navigationobstacle3d.md)

Based on `value`, enables or disables the specified layer in the [avoidance_layers](class_navigationobstacle3d.md) bitmask, given a `layer_number` between 1 and 32.

----

|void| **set_navigation_map**(navigation_map\: [RID](class_rid.md)) [🔗](class_navigationobstacle3d.md)

Sets the [RID](class_rid.md) of the navigation map this NavigationObstacle node should use and also updates the `obstacle` on the NavigationServer.
