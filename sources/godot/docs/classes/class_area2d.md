---
title: "Area2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_area2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_area2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_area2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e68c7e0101f8d44d298fc2034d4c15c3aa3c2b0a25dd8f70fa3f3bc1a6a6bcba
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Area2D

**Inherits:** [CollisionObject2D](class_collisionobject2d.md) **<** [Node2D](class_node2d.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A region of 2D space that detects other [CollisionObject2D](class_collisionobject2d.md)s entering or exiting it.

## Description

**Area2D** is a region of 2D space defined by one or multiple [CollisionShape2D](class_collisionshape2d.md) or [CollisionPolygon2D](class_collisionpolygon2d.md) child nodes. It detects when other [CollisionObject2D](class_collisionobject2d.md)s enter or exit it, and it also keeps track of which collision objects haven't exited it yet (i.e. which one are overlapping it).

This node can also locally alter or override physics parameters (gravity, damping) and route audio to custom audio buses.

**Note:** Areas and bodies created with [PhysicsServer2D](class_physicsserver2d.md) might not interact as expected with **Area2D**s, and might not emit signals or track objects correctly.

## Tutorials

- [Using Area2D](../tutorials/physics/using_area_2d.md)

- [2D Dodge The Creeps Demo](https://store.godotengine.org/asset/godot-foundation/dodge-the-creeps-demo/)

- [2D Pong Demo](https://store.godotengine.org/asset/godot-foundation/pong-with-gdscript-demo/)

- [2D Platformer Demo](https://store.godotengine.org/asset/godot-foundation/platformer-2d-demo/)

## Properties

| [float](class_float.md) | [angular_damp](class_area2d.md) | `1.0` |
| --- | --- | --- |
| [SpaceOverride](class_area2d.md) | [angular_damp_space_override](class_area2d.md) | `0` |
| [StringName](class_stringname.md) | [audio_bus_name](class_area2d.md) | `&"Master"` |
| [bool](class_bool.md) | [audio_bus_override](class_area2d.md) | `false` |
| [float](class_float.md) | [gravity](class_area2d.md) | `980.0` |
| [Vector2](class_vector2.md) | [gravity_direction](class_area2d.md) | `Vector2(0, 1)` |
| [bool](class_bool.md) | [gravity_point](class_area2d.md) | `false` |
| [Vector2](class_vector2.md) | [gravity_point_center](class_area2d.md) | `Vector2(0, 1)` |
| [float](class_float.md) | [gravity_point_unit_distance](class_area2d.md) | `0.0` |
| [SpaceOverride](class_area2d.md) | [gravity_space_override](class_area2d.md) | `0` |
| [float](class_float.md) | [linear_damp](class_area2d.md) | `0.1` |
| [SpaceOverride](class_area2d.md) | [linear_damp_space_override](class_area2d.md) | `0` |
| [bool](class_bool.md) | [monitorable](class_area2d.md) | `true` |
| [bool](class_bool.md) | [monitoring](class_area2d.md) | `true` |
| [int](class_int.md) | [priority](class_area2d.md) | `0` |

## Methods

| [Array](class_array.md)\[[Area2D](class_area2d.md)\] | [get_overlapping_areas](class_area2d.md)() \|const\| |
| --- | --- |
| [Array](class_array.md)\[[Node2D](class_node2d.md)\] | [get_overlapping_bodies](class_area2d.md)() \|const\| |
| [bool](class_bool.md) | [has_overlapping_areas](class_area2d.md)() \|const\| |
| [bool](class_bool.md) | [has_overlapping_bodies](class_area2d.md)() \|const\| |
| [bool](class_bool.md) | [overlaps_area](class_area2d.md)(area\: [Node](class_node.md)) \|const\| |
| [bool](class_bool.md) | [overlaps_body](class_area2d.md)(body\: [Node](class_node.md)) \|const\| |

----

## Signals

**area_entered**(area\: [Area2D](class_area2d.md)) [🔗](class_area2d.md)

Emitted when the received `area` enters this area. Requires [monitoring](class_area2d.md) to be set to `true`.

----

**area_exited**(area\: [Area2D](class_area2d.md)) [🔗](class_area2d.md)

Emitted when the received `area` exits this area. Requires [monitoring](class_area2d.md) to be set to `true`.

----

**area_shape_entered**(area_rid\: [RID](class_rid.md), area\: [Area2D](class_area2d.md), area_shape_index\: [int](class_int.md), local_shape_index\: [int](class_int.md)) [🔗](class_area2d.md)

Emitted when a [Shape2D](class_shape2d.md) of the received `area` enters a shape of this area. Requires [monitoring](class_area2d.md) to be set to `true`.

`local_shape_index` and `area_shape_index` contain indices of the interacting shapes from this area and the other area, respectively. `area_rid` contains the [RID](class_rid.md) of the other area. These values can be used with the [PhysicsServer2D](class_physicsserver2d.md).

**Example:** Get the [CollisionShape2D](class_collisionshape2d.md) node from the shape index:

```gdscript
var other_shape_owner = area.shape_find_owner(area_shape_index)
var other_shape_node = area.shape_owner_get_owner(other_shape_owner)

var local_shape_owner = shape_find_owner(local_shape_index)
var local_shape_node = shape_owner_get_owner(local_shape_owner)
```

----

**area_shape_exited**(area_rid\: [RID](class_rid.md), area\: [Area2D](class_area2d.md), area_shape_index\: [int](class_int.md), local_shape_index\: [int](class_int.md)) [🔗](class_area2d.md)

Emitted when a [Shape2D](class_shape2d.md) of the received `area` exits a shape of this area. Requires [monitoring](class_area2d.md) to be set to `true`.

See also [area_shape_entered](class_area2d.md).

----

**body_entered**(body\: [Node2D](class_node2d.md)) [🔗](class_area2d.md)

Emitted when the received `body` enters this area. `body` can be a [PhysicsBody2D](class_physicsbody2d.md) or a [TileMap](class_tilemap.md). [TileMap](class_tilemap.md)s are detected if their [TileSet](class_tileset.md) has collision shapes configured. Requires [monitoring](class_area2d.md) to be set to `true`.

----

**body_exited**(body\: [Node2D](class_node2d.md)) [🔗](class_area2d.md)

Emitted when the received `body` exits this area. `body` can be a [PhysicsBody2D](class_physicsbody2d.md) or a [TileMap](class_tilemap.md). [TileMap](class_tilemap.md)s are detected if their [TileSet](class_tileset.md) has collision shapes configured. Requires [monitoring](class_area2d.md) to be set to `true`.

----

**body_shape_entered**(body_rid\: [RID](class_rid.md), body\: [Node2D](class_node2d.md), body_shape_index\: [int](class_int.md), local_shape_index\: [int](class_int.md)) [🔗](class_area2d.md)

Emitted when a [Shape2D](class_shape2d.md) of the received `body` enters a shape of this area. `body` can be a [PhysicsBody2D](class_physicsbody2d.md) or a [TileMap](class_tilemap.md). [TileMap](class_tilemap.md)s are detected if their [TileSet](class_tileset.md) has collision shapes configured. Requires [monitoring](class_area2d.md) to be set to `true`.

`local_shape_index` and `body_shape_index` contain indices of the interacting shapes from this area and the interacting body, respectively. `body_rid` contains the [RID](class_rid.md) of the body. These values can be used with the [PhysicsServer2D](class_physicsserver2d.md).

**Example:** Get the [CollisionShape2D](class_collisionshape2d.md) node from the shape index:

```gdscript
var body_shape_owner = body.shape_find_owner(body_shape_index)
var body_shape_node = body.shape_owner_get_owner(body_shape_owner)

var local_shape_owner = shape_find_owner(local_shape_index)
var local_shape_node = shape_owner_get_owner(local_shape_owner)
```

----

**body_shape_exited**(body_rid\: [RID](class_rid.md), body\: [Node2D](class_node2d.md), body_shape_index\: [int](class_int.md), local_shape_index\: [int](class_int.md)) [🔗](class_area2d.md)

Emitted when a [Shape2D](class_shape2d.md) of the received `body` exits a shape of this area. `body` can be a [PhysicsBody2D](class_physicsbody2d.md) or a [TileMap](class_tilemap.md). [TileMap](class_tilemap.md)s are detected if their [TileSet](class_tileset.md) has collision shapes configured. Requires [monitoring](class_area2d.md) to be set to `true`.

See also [body_shape_entered](class_area2d.md).

----

## Enumerations

enum **SpaceOverride**: [🔗](class_area2d.md)

[SpaceOverride](class_area2d.md) **SPACE_OVERRIDE_DISABLED** = `0`

This area does not affect gravity/damping.

[SpaceOverride](class_area2d.md) **SPACE_OVERRIDE_COMBINE** = `1`

This area adds its gravity/damping values to whatever has been calculated so far (in [priority](class_area2d.md) order).

[SpaceOverride](class_area2d.md) **SPACE_OVERRIDE_COMBINE_REPLACE** = `2`

This area adds its gravity/damping values to whatever has been calculated so far (in [priority](class_area2d.md) order), ignoring any lower priority areas.

[SpaceOverride](class_area2d.md) **SPACE_OVERRIDE_REPLACE** = `3`

This area replaces any gravity/damping, even the defaults, ignoring any lower priority areas.

[SpaceOverride](class_area2d.md) **SPACE_OVERRIDE_REPLACE_COMBINE** = `4`

This area replaces any gravity/damping calculated so far (in [priority](class_area2d.md) order), but keeps calculating the rest of the areas.

----

## Property Descriptions

[float](class_float.md) **angular_damp** = `1.0` [🔗](class_area2d.md)

- |void| **set_angular_damp**(value\: [float](class_float.md))
- [float](class_float.md) **get_angular_damp**()

The rate at which objects stop spinning in this area. Represents the angular velocity lost per second.

See [ProjectSettings.physics/2d/default_angular_damp](class_projectsettings.md) for more details about damping.

----

[SpaceOverride](class_area2d.md) **angular_damp_space_override** = `0` [🔗](class_area2d.md)

- |void| **set_angular_damp_space_override_mode**(value\: [SpaceOverride](class_area2d.md))
- [SpaceOverride](class_area2d.md) **get_angular_damp_space_override_mode**()

Override mode for angular damping calculations within this area.

----

[StringName](class_stringname.md) **audio_bus_name** = `&"Master"` [🔗](class_area2d.md)

- |void| **set_audio_bus_name**(value\: [StringName](class_stringname.md))
- [StringName](class_stringname.md) **get_audio_bus_name**()

The name of the area's audio bus.

----

[bool](class_bool.md) **audio_bus_override** = `false` [🔗](class_area2d.md)

- |void| **set_audio_bus_override**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_overriding_audio_bus**()

If `true`, the area's audio bus overrides the default audio bus.

----

[float](class_float.md) **gravity** = `980.0` [🔗](class_area2d.md)

- |void| **set_gravity**(value\: [float](class_float.md))
- [float](class_float.md) **get_gravity**()

The area's gravity intensity (in pixels per second squared). This value multiplies the gravity direction. This is useful to alter the force of gravity without altering its direction.

----

[Vector2](class_vector2.md) **gravity_direction** = `Vector2(0, 1)` [🔗](class_area2d.md)

- |void| **set_gravity_direction**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_gravity_direction**()

The area's gravity vector (not normalized).

----

[bool](class_bool.md) **gravity_point** = `false` [🔗](class_area2d.md)

- |void| **set_gravity_is_point**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_gravity_a_point**()

If `true`, gravity is calculated from a point (set via [gravity_point_center](class_area2d.md)). See also [gravity_space_override](class_area2d.md).

----

[Vector2](class_vector2.md) **gravity_point_center** = `Vector2(0, 1)` [🔗](class_area2d.md)

- |void| **set_gravity_point_center**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_gravity_point_center**()

If gravity is a point (see [gravity_point](class_area2d.md)), this will be the point of attraction.

----

[float](class_float.md) **gravity_point_unit_distance** = `0.0` [🔗](class_area2d.md)

- |void| **set_gravity_point_unit_distance**(value\: [float](class_float.md))
- [float](class_float.md) **get_gravity_point_unit_distance**()

The distance at which the gravity strength is equal to [gravity](class_area2d.md). For example, on a planet 100 pixels in radius with a surface gravity of 4.0 px/s², set the [gravity](class_area2d.md) to 4.0 and the unit distance to 100.0. The gravity will have falloff according to the inverse square law, so in the example, at 200 pixels from the center the gravity will be 1.0 px/s² (twice the distance, 1/4th the gravity), at 50 pixels it will be 16.0 px/s² (half the distance, 4× the gravity), and so on.

The above is true only when the unit distance is a positive number. When this is set to 0.0, the gravity will be constant regardless of distance.

----

[SpaceOverride](class_area2d.md) **gravity_space_override** = `0` [🔗](class_area2d.md)

- |void| **set_gravity_space_override_mode**(value\: [SpaceOverride](class_area2d.md))
- [SpaceOverride](class_area2d.md) **get_gravity_space_override_mode**()

Override mode for gravity calculations within this area.

----

[float](class_float.md) **linear_damp** = `0.1` [🔗](class_area2d.md)

- |void| **set_linear_damp**(value\: [float](class_float.md))
- [float](class_float.md) **get_linear_damp**()

The rate at which objects stop moving in this area. Represents the linear velocity lost per second.

See [ProjectSettings.physics/2d/default_linear_damp](class_projectsettings.md) for more details about damping.

----

[SpaceOverride](class_area2d.md) **linear_damp_space_override** = `0` [🔗](class_area2d.md)

- |void| **set_linear_damp_space_override_mode**(value\: [SpaceOverride](class_area2d.md))
- [SpaceOverride](class_area2d.md) **get_linear_damp_space_override_mode**()

Override mode for linear damping calculations within this area.

----

[bool](class_bool.md) **monitorable** = `true` [🔗](class_area2d.md)

- |void| **set_monitorable**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_monitorable**()

If `true`, other monitoring areas can detect this area.

----

[bool](class_bool.md) **monitoring** = `true` [🔗](class_area2d.md)

- |void| **set_monitoring**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_monitoring**()

If `true`, the area detects bodies or areas entering and exiting it.

----

[int](class_int.md) **priority** = `0` [🔗](class_area2d.md)

- |void| **set_priority**(value\: [int](class_int.md))
- [int](class_int.md) **get_priority**()

The area's priority. Higher priority areas are processed first. The [World2D](class_world2d.md)'s physics is always processed last, after all areas.

----

## Method Descriptions

[Array](class_array.md)\[[Area2D](class_area2d.md)\] **get_overlapping_areas**() |const| [🔗](class_area2d.md)

Returns a list of intersecting **Area2D**s. The overlapping area's [CollisionObject2D.collision_layer](class_collisionobject2d.md) must be part of this area's [CollisionObject2D.collision_mask](class_collisionobject2d.md) in order to be detected.

For performance reasons (collisions are all processed at the same time) this list is modified once during the physics step, not immediately after objects are moved. Consider using signals instead.

----

[Array](class_array.md)\[[Node2D](class_node2d.md)\] **get_overlapping_bodies**() |const| [🔗](class_area2d.md)

Returns a list of intersecting [PhysicsBody2D](class_physicsbody2d.md)s and [TileMap](class_tilemap.md)s. The overlapping body's [CollisionObject2D.collision_layer](class_collisionobject2d.md) must be part of this area's [CollisionObject2D.collision_mask](class_collisionobject2d.md) in order to be detected.

For performance reasons (collisions are all processed at the same time) this list is modified once during the physics step, not immediately after objects are moved. Consider using signals instead.

----

[bool](class_bool.md) **has_overlapping_areas**() |const| [🔗](class_area2d.md)

Returns `true` if intersecting any **Area2D**s, otherwise returns `false`. The overlapping area's [CollisionObject2D.collision_layer](class_collisionobject2d.md) must be part of this area's [CollisionObject2D.collision_mask](class_collisionobject2d.md) in order to be detected.

For performance reasons (collisions are all processed at the same time) the list of overlapping areas is modified once during the physics step, not immediately after objects are moved. Consider using signals instead.

----

[bool](class_bool.md) **has_overlapping_bodies**() |const| [🔗](class_area2d.md)

Returns `true` if intersecting any [PhysicsBody2D](class_physicsbody2d.md)s or [TileMap](class_tilemap.md)s, otherwise returns `false`. The overlapping body's [CollisionObject2D.collision_layer](class_collisionobject2d.md) must be part of this area's [CollisionObject2D.collision_mask](class_collisionobject2d.md) in order to be detected.

For performance reasons (collisions are all processed at the same time) the list of overlapping bodies is modified once during the physics step, not immediately after objects are moved. Consider using signals instead.

----

[bool](class_bool.md) **overlaps_area**(area\: [Node](class_node.md)) |const| [🔗](class_area2d.md)

Returns `true` if the given **Area2D** intersects or overlaps this **Area2D**, `false` otherwise.

**Note:** The result of this test is not immediate after moving objects. For performance, the list of overlaps is updated once per frame and before the physics step. Consider using signals instead.

----

[bool](class_bool.md) **overlaps_body**(body\: [Node](class_node.md)) |const| [🔗](class_area2d.md)

Returns `true` if the given physics body intersects or overlaps this **Area2D**, `false` otherwise.

**Note:** The result of this test is not immediate after moving objects. For performance, list of overlaps is updated once per frame and before the physics step. Consider using signals instead.

The `body` argument can either be a [PhysicsBody2D](class_physicsbody2d.md) or a [TileMap](class_tilemap.md) instance. While TileMaps are not physics bodies themselves, they register their tiles with collision shapes as a virtual physics body.
