---
title: "Area3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_area3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_area3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_area3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3dc35379d4fc4f353384fade33275649b740f9b044f553d19d46c137138a2288
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Area3D

**Inherits:** [CollisionObject3D](class_collisionobject3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A region of 3D space that detects other [CollisionObject3D](class_collisionobject3d.md)s entering or exiting it.

## Description

**Area3D** is a region of 3D space defined by one or multiple [CollisionShape3D](class_collisionshape3d.md) or [CollisionPolygon3D](class_collisionpolygon3d.md) child nodes. It detects when other [CollisionObject3D](class_collisionobject3d.md)s enter or exit it, and it also keeps track of which collision objects haven't exited it yet (i.e. which one are overlapping it).

This node can also locally alter or override physics parameters (gravity, damping) and route audio to custom audio buses.

**Note:** Areas and bodies created with [PhysicsServer3D](class_physicsserver3d.md) might not interact as expected with **Area3D**s, and might not emit signals or track objects correctly.

**Warning:** Using a [ConcavePolygonShape3D](class_concavepolygonshape3d.md) inside a [CollisionShape3D](class_collisionshape3d.md) child of this node (created e.g. by using the **Create Trimesh Collision Sibling** option in the **Mesh** menu that appears when selecting a [MeshInstance3D](class_meshinstance3d.md) node) may give unexpected results, since this collision shape is hollow. If this is not desired, it has to be split into multiple [ConvexPolygonShape3D](class_convexpolygonshape3d.md)s or primitive shapes like [BoxShape3D](class_boxshape3d.md), or in some cases it may be replaceable by a [CollisionPolygon3D](class_collisionpolygon3d.md).

## Tutorials

- [Using Area2D](../tutorials/physics/using_area_2d.md)

- [3D Platformer Demo](https://store.godotengine.org/asset/godot-foundation/platformer-3d-demo/)

- [GUI in 3D Viewport Demo](https://store.godotengine.org/asset/godot-foundation/gui-in-3d-demo/)

## Properties

| [float](class_float.md) | [angular_damp](class_area3d.md) | `0.1` |
| --- | --- | --- |
| [SpaceOverride](class_area3d.md) | [angular_damp_space_override](class_area3d.md) | `0` |
| [StringName](class_stringname.md) | [audio_bus_name](class_area3d.md) | `&"Master"` |
| [bool](class_bool.md) | [audio_bus_override](class_area3d.md) | `false` |
| [float](class_float.md) | [gravity](class_area3d.md) | `9.8` |
| [Vector3](class_vector3.md) | [gravity_direction](class_area3d.md) | `Vector3(0, -1, 0)` |
| [bool](class_bool.md) | [gravity_point](class_area3d.md) | `false` |
| [Vector3](class_vector3.md) | [gravity_point_center](class_area3d.md) | `Vector3(0, -1, 0)` |
| [float](class_float.md) | [gravity_point_unit_distance](class_area3d.md) | `0.0` |
| [SpaceOverride](class_area3d.md) | [gravity_space_override](class_area3d.md) | `0` |
| [float](class_float.md) | [linear_damp](class_area3d.md) | `0.1` |
| [SpaceOverride](class_area3d.md) | [linear_damp_space_override](class_area3d.md) | `0` |
| [bool](class_bool.md) | [monitorable](class_area3d.md) | `true` |
| [bool](class_bool.md) | [monitoring](class_area3d.md) | `true` |
| [int](class_int.md) | [priority](class_area3d.md) | `0` |
| [float](class_float.md) | [reverb_bus_amount](class_area3d.md) | `0.0` |
| [bool](class_bool.md) | [reverb_bus_enabled](class_area3d.md) | `false` |
| [StringName](class_stringname.md) | [reverb_bus_name](class_area3d.md) | `&"Master"` |
| [float](class_float.md) | [reverb_bus_uniformity](class_area3d.md) | `0.0` |
| [float](class_float.md) | [wind_attenuation_factor](class_area3d.md) | `0.0` |
| [float](class_float.md) | [wind_force_magnitude](class_area3d.md) | `0.0` |
| [NodePath](class_nodepath.md) | [wind_source_path](class_area3d.md) | `NodePath("")` |

## Methods

| [Array](class_array.md)\[[Area3D](class_area3d.md)\] | [get_overlapping_areas](class_area3d.md)() \|const\| |
| --- | --- |
| [Array](class_array.md)\[[Node3D](class_node3d.md)\] | [get_overlapping_bodies](class_area3d.md)() \|const\| |
| [bool](class_bool.md) | [has_overlapping_areas](class_area3d.md)() \|const\| |
| [bool](class_bool.md) | [has_overlapping_bodies](class_area3d.md)() \|const\| |
| [bool](class_bool.md) | [overlaps_area](class_area3d.md)(area\: [Node](class_node.md)) \|const\| |
| [bool](class_bool.md) | [overlaps_body](class_area3d.md)(body\: [Node](class_node.md)) \|const\| |

----

## Signals

**area_entered**(area\: [Area3D](class_area3d.md)) [🔗](class_area3d.md)

Emitted when the received `area` enters this area. Requires [monitoring](class_area3d.md) to be set to `true`.

----

**area_exited**(area\: [Area3D](class_area3d.md)) [🔗](class_area3d.md)

Emitted when the received `area` exits this area. Requires [monitoring](class_area3d.md) to be set to `true`.

----

**area_shape_entered**(area_rid\: [RID](class_rid.md), area\: [Area3D](class_area3d.md), area_shape_index\: [int](class_int.md), local_shape_index\: [int](class_int.md)) [🔗](class_area3d.md)

Emitted when a [Shape3D](class_shape3d.md) of the received `area` enters a shape of this area. Requires [monitoring](class_area3d.md) to be set to `true`.

`local_shape_index` and `area_shape_index` contain indices of the interacting shapes from this area and the other area, respectively. `area_rid` contains the [RID](class_rid.md) of the other area. These values can be used with the [PhysicsServer3D](class_physicsserver3d.md).

**Example:** Get the [CollisionShape3D](class_collisionshape3d.md) node from the shape index:

```gdscript
var other_shape_owner = area.shape_find_owner(area_shape_index)
var other_shape_node = area.shape_owner_get_owner(other_shape_owner)

var local_shape_owner = shape_find_owner(local_shape_index)
var local_shape_node = shape_owner_get_owner(local_shape_owner)
```

----

**area_shape_exited**(area_rid\: [RID](class_rid.md), area\: [Area3D](class_area3d.md), area_shape_index\: [int](class_int.md), local_shape_index\: [int](class_int.md)) [🔗](class_area3d.md)

Emitted when a [Shape3D](class_shape3d.md) of the received `area` exits a shape of this area. Requires [monitoring](class_area3d.md) to be set to `true`.

See also [area_shape_entered](class_area3d.md).

----

**body_entered**(body\: [Node3D](class_node3d.md)) [🔗](class_area3d.md)

Emitted when the received `body` enters this area. `body` can be a [PhysicsBody3D](class_physicsbody3d.md), [SoftBody3D](class_softbody3d.md) or [GridMap](class_gridmap.md). [GridMap](class_gridmap.md)s are detected if their [MeshLibrary](class_meshlibrary.md) has collision shapes configured. Requires [monitoring](class_area3d.md) to be set to `true`.

**Note:** Godot Physics does not support reporting overlaps with [SoftBody3D](class_softbody3d.md), so will not emit this signal in such cases.

----

**body_exited**(body\: [Node3D](class_node3d.md)) [🔗](class_area3d.md)

Emitted when the received `body` exits this area. `body` can be a [PhysicsBody3D](class_physicsbody3d.md), [SoftBody3D](class_softbody3d.md) or [GridMap](class_gridmap.md). [GridMap](class_gridmap.md)s are detected if their [MeshLibrary](class_meshlibrary.md) has collision shapes configured. Requires [monitoring](class_area3d.md) to be set to `true`.

**Note:** Godot Physics does not support reporting overlaps with [SoftBody3D](class_softbody3d.md), so will not emit this signal in such cases.

----

**body_shape_entered**(body_rid\: [RID](class_rid.md), body\: [Node3D](class_node3d.md), body_shape_index\: [int](class_int.md), local_shape_index\: [int](class_int.md)) [🔗](class_area3d.md)

Emitted when a [Shape3D](class_shape3d.md) of the received `body` enters a shape of this area. `body` can be a [PhysicsBody3D](class_physicsbody3d.md), [SoftBody3D](class_softbody3d.md) or [GridMap](class_gridmap.md). [GridMap](class_gridmap.md)s are detected if their [MeshLibrary](class_meshlibrary.md) has collision shapes configured. Requires [monitoring](class_area3d.md) to be set to `true`.

`local_shape_index` and `body_shape_index` contain indices of the interacting shapes from this area and the interacting body, respectively. `body_rid` contains the [RID](class_rid.md) of the body. These values can be used with the [PhysicsServer3D](class_physicsserver3d.md).

**Note:** Godot Physics does not support reporting overlaps with [SoftBody3D](class_softbody3d.md), so will not emit this signal in such cases.

**Example:** Get the [CollisionShape3D](class_collisionshape3d.md) node from the shape index:

```gdscript
var body_shape_owner = body.shape_find_owner(body_shape_index)
var body_shape_node = body.shape_owner_get_owner(body_shape_owner)

var local_shape_owner = shape_find_owner(local_shape_index)
var local_shape_node = shape_owner_get_owner(local_shape_owner)
```

----

**body_shape_exited**(body_rid\: [RID](class_rid.md), body\: [Node3D](class_node3d.md), body_shape_index\: [int](class_int.md), local_shape_index\: [int](class_int.md)) [🔗](class_area3d.md)

Emitted when a [Shape3D](class_shape3d.md) of the received `body` exits a shape of this area. `body` can be a [PhysicsBody3D](class_physicsbody3d.md), [SoftBody3D](class_softbody3d.md) or [GridMap](class_gridmap.md). [GridMap](class_gridmap.md)s are detected if their [MeshLibrary](class_meshlibrary.md) has collision shapes configured. Requires [monitoring](class_area3d.md) to be set to `true`.

See also [body_shape_entered](class_area3d.md).

**Note:** Godot Physics does not support reporting overlaps with [SoftBody3D](class_softbody3d.md), so will not emit this signal in such cases.

----

## Enumerations

enum **SpaceOverride**: [🔗](class_area3d.md)

[SpaceOverride](class_area3d.md) **SPACE_OVERRIDE_DISABLED** = `0`

This area does not affect gravity/damping.

[SpaceOverride](class_area3d.md) **SPACE_OVERRIDE_COMBINE** = `1`

This area adds its gravity/damping values to whatever has been calculated so far (in [priority](class_area3d.md) order).

[SpaceOverride](class_area3d.md) **SPACE_OVERRIDE_COMBINE_REPLACE** = `2`

This area adds its gravity/damping values to whatever has been calculated so far (in [priority](class_area3d.md) order), ignoring any lower priority areas.

[SpaceOverride](class_area3d.md) **SPACE_OVERRIDE_REPLACE** = `3`

This area replaces any gravity/damping, even the defaults, ignoring any lower priority areas.

[SpaceOverride](class_area3d.md) **SPACE_OVERRIDE_REPLACE_COMBINE** = `4`

This area replaces any gravity/damping calculated so far (in [priority](class_area3d.md) order), but keeps calculating the rest of the areas.

----

## Property Descriptions

[float](class_float.md) **angular_damp** = `0.1` [🔗](class_area3d.md)

- |void| **set_angular_damp**(value\: [float](class_float.md))
- [float](class_float.md) **get_angular_damp**()

The rate at which objects stop spinning in this area. Represents the angular velocity lost per second.

See [ProjectSettings.physics/3d/default_angular_damp](class_projectsettings.md) for more details about damping.

----

[SpaceOverride](class_area3d.md) **angular_damp_space_override** = `0` [🔗](class_area3d.md)

- |void| **set_angular_damp_space_override_mode**(value\: [SpaceOverride](class_area3d.md))
- [SpaceOverride](class_area3d.md) **get_angular_damp_space_override_mode**()

Override mode for angular damping calculations within this area.

----

[StringName](class_stringname.md) **audio_bus_name** = `&"Master"` [🔗](class_area3d.md)

- |void| **set_audio_bus_name**(value\: [StringName](class_stringname.md))
- [StringName](class_stringname.md) **get_audio_bus_name**()

The name of the area's audio bus.

----

[bool](class_bool.md) **audio_bus_override** = `false` [🔗](class_area3d.md)

- |void| **set_audio_bus_override**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_overriding_audio_bus**()

If `true`, the area's audio bus overrides the default audio bus.

----

[float](class_float.md) **gravity** = `9.8` [🔗](class_area3d.md)

- |void| **set_gravity**(value\: [float](class_float.md))
- [float](class_float.md) **get_gravity**()

The area's gravity intensity (in meters per second squared). This value multiplies the gravity direction. This is useful to alter the force of gravity without altering its direction.

----

[Vector3](class_vector3.md) **gravity_direction** = `Vector3(0, -1, 0)` [🔗](class_area3d.md)

- |void| **set_gravity_direction**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_gravity_direction**()

The area's gravity vector (not normalized).

----

[bool](class_bool.md) **gravity_point** = `false` [🔗](class_area3d.md)

- |void| **set_gravity_is_point**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_gravity_a_point**()

If `true`, gravity is calculated from a point (set via [gravity_point_center](class_area3d.md)). See also [gravity_space_override](class_area3d.md).

----

[Vector3](class_vector3.md) **gravity_point_center** = `Vector3(0, -1, 0)` [🔗](class_area3d.md)

- |void| **set_gravity_point_center**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_gravity_point_center**()

If gravity is a point (see [gravity_point](class_area3d.md)), this will be the point of attraction.

----

[float](class_float.md) **gravity_point_unit_distance** = `0.0` [🔗](class_area3d.md)

- |void| **set_gravity_point_unit_distance**(value\: [float](class_float.md))
- [float](class_float.md) **get_gravity_point_unit_distance**()

The distance at which the gravity strength is equal to [gravity](class_area3d.md). For example, on a planet 100 meters in radius with a surface gravity of 4.0 m/s², set the [gravity](class_area3d.md) to 4.0 and the unit distance to 100.0. The gravity will have falloff according to the inverse square law, so in the example, at 200 meters from the center the gravity will be 1.0 m/s² (twice the distance, 1/4th the gravity), at 50 meters it will be 16.0 m/s² (half the distance, 4× the gravity), and so on.

The above is true only when the unit distance is a positive number. When this is set to 0.0, the gravity will be constant regardless of distance.

----

[SpaceOverride](class_area3d.md) **gravity_space_override** = `0` [🔗](class_area3d.md)

- |void| **set_gravity_space_override_mode**(value\: [SpaceOverride](class_area3d.md))
- [SpaceOverride](class_area3d.md) **get_gravity_space_override_mode**()

Override mode for gravity calculations within this area.

----

[float](class_float.md) **linear_damp** = `0.1` [🔗](class_area3d.md)

- |void| **set_linear_damp**(value\: [float](class_float.md))
- [float](class_float.md) **get_linear_damp**()

The rate at which objects stop moving in this area. Represents the linear velocity lost per second.

See [ProjectSettings.physics/3d/default_linear_damp](class_projectsettings.md) for more details about damping.

----

[SpaceOverride](class_area3d.md) **linear_damp_space_override** = `0` [🔗](class_area3d.md)

- |void| **set_linear_damp_space_override_mode**(value\: [SpaceOverride](class_area3d.md))
- [SpaceOverride](class_area3d.md) **get_linear_damp_space_override_mode**()

Override mode for linear damping calculations within this area.

----

[bool](class_bool.md) **monitorable** = `true` [🔗](class_area3d.md)

- |void| **set_monitorable**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_monitorable**()

If `true`, other monitoring areas can detect this area.

----

[bool](class_bool.md) **monitoring** = `true` [🔗](class_area3d.md)

- |void| **set_monitoring**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_monitoring**()

If `true`, the area detects bodies or areas entering and exiting it.

----

[int](class_int.md) **priority** = `0` [🔗](class_area3d.md)

- |void| **set_priority**(value\: [int](class_int.md))
- [int](class_int.md) **get_priority**()

The area's priority. Higher priority areas are processed first. The [World3D](class_world3d.md)'s physics is always processed last, after all areas.

----

[float](class_float.md) **reverb_bus_amount** = `0.0` [🔗](class_area3d.md)

- |void| **set_reverb_amount**(value\: [float](class_float.md))
- [float](class_float.md) **get_reverb_amount**()

The degree to which this area applies reverb to its associated audio. Ranges from `0` to `1` with `0.1` precision.

----

[bool](class_bool.md) **reverb_bus_enabled** = `false` [🔗](class_area3d.md)

- |void| **set_use_reverb_bus**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_using_reverb_bus**()

If `true`, the area applies reverb to its associated audio.

----

[StringName](class_stringname.md) **reverb_bus_name** = `&"Master"` [🔗](class_area3d.md)

- |void| **set_reverb_bus_name**(value\: [StringName](class_stringname.md))
- [StringName](class_stringname.md) **get_reverb_bus_name**()

The name of the reverb bus to use for this area's associated audio.

----

[float](class_float.md) **reverb_bus_uniformity** = `0.0` [🔗](class_area3d.md)

- |void| **set_reverb_uniformity**(value\: [float](class_float.md))
- [float](class_float.md) **get_reverb_uniformity**()

The degree to which this area's reverb is a uniform effect. Ranges from `0` to `1` with `0.1` precision.

----

[float](class_float.md) **wind_attenuation_factor** = `0.0` [🔗](class_area3d.md)

- |void| **set_wind_attenuation_factor**(value\: [float](class_float.md))
- [float](class_float.md) **get_wind_attenuation_factor**()

The exponential rate at which wind force decreases with distance from its origin.

**Note:** This wind force only applies to [SoftBody3D](class_softbody3d.md) nodes. Other physics bodies are currently not affected by wind.

----

[float](class_float.md) **wind_force_magnitude** = `0.0` [🔗](class_area3d.md)

- |void| **set_wind_force_magnitude**(value\: [float](class_float.md))
- [float](class_float.md) **get_wind_force_magnitude**()

The magnitude of area-specific wind force.

**Note:** This wind force only applies to [SoftBody3D](class_softbody3d.md) nodes. Other physics bodies are currently not affected by wind.

----

[NodePath](class_nodepath.md) **wind_source_path** = `NodePath("")` [🔗](class_area3d.md)

- |void| **set_wind_source_path**(value\: [NodePath](class_nodepath.md))
- [NodePath](class_nodepath.md) **get_wind_source_path**()

The [Node3D](class_node3d.md) which is used to specify the direction and origin of an area-specific wind force. The direction is opposite to the z-axis of the [Node3D](class_node3d.md)'s local transform, and its origin is the origin of the [Node3D](class_node3d.md)'s local transform.

**Note:** This wind force only applies to [SoftBody3D](class_softbody3d.md) nodes. Other physics bodies are currently not affected by wind.

----

## Method Descriptions

[Array](class_array.md)\[[Area3D](class_area3d.md)\] **get_overlapping_areas**() |const| [🔗](class_area3d.md)

Returns a list of intersecting **Area3D**s. The overlapping area's [CollisionObject3D.collision_layer](class_collisionobject3d.md) must be part of this area's [CollisionObject3D.collision_mask](class_collisionobject3d.md) in order to be detected.

For performance reasons (collisions are all processed at the same time) this list is modified once during the physics step, not immediately after objects are moved. Consider using signals instead.

----

[Array](class_array.md)\[[Node3D](class_node3d.md)\] **get_overlapping_bodies**() |const| [🔗](class_area3d.md)

Returns a list of intersecting [PhysicsBody3D](class_physicsbody3d.md)s, [SoftBody3D](class_softbody3d.md)s, and [GridMap](class_gridmap.md)s. The overlapping body's [CollisionObject3D.collision_layer](class_collisionobject3d.md) must be part of this area's [CollisionObject3D.collision_mask](class_collisionobject3d.md) in order to be detected.

For performance reasons (collisions are all processed at the same time) this list is modified once during the physics step, not immediately after objects are moved. Consider using signals instead.

**Note:** Godot Physics does not support reporting overlaps with [SoftBody3D](class_softbody3d.md), so will not return any such bodies.

----

[bool](class_bool.md) **has_overlapping_areas**() |const| [🔗](class_area3d.md)

Returns `true` if intersecting any **Area3D**s, otherwise returns `false`. The overlapping area's [CollisionObject3D.collision_layer](class_collisionobject3d.md) must be part of this area's [CollisionObject3D.collision_mask](class_collisionobject3d.md) in order to be detected.

For performance reasons (collisions are all processed at the same time) the list of overlapping areas is modified once during the physics step, not immediately after objects are moved. Consider using signals instead.

----

[bool](class_bool.md) **has_overlapping_bodies**() |const| [🔗](class_area3d.md)

Returns `true` if intersecting any [PhysicsBody3D](class_physicsbody3d.md)s, [SoftBody3D](class_softbody3d.md)s, or [GridMap](class_gridmap.md)s, otherwise returns `false`. The overlapping body's [CollisionObject3D.collision_layer](class_collisionobject3d.md) must be part of this area's [CollisionObject3D.collision_mask](class_collisionobject3d.md) in order to be detected.

For performance reasons (collisions are all processed at the same time) the list of overlapping bodies is modified once during the physics step, not immediately after objects are moved. Consider using signals instead.

**Note:** Godot Physics does not support reporting overlaps with [SoftBody3D](class_softbody3d.md), so will not consider such bodies.

----

[bool](class_bool.md) **overlaps_area**(area\: [Node](class_node.md)) |const| [🔗](class_area3d.md)

Returns `true` if the given **Area3D** intersects or overlaps this **Area3D**, `false` otherwise.

**Note:** The result of this test is not immediate after moving objects. For performance, list of overlaps is updated once per frame and before the physics step. Consider using signals instead.

----

[bool](class_bool.md) **overlaps_body**(body\: [Node](class_node.md)) |const| [🔗](class_area3d.md)

Returns `true` if the given physics body intersects or overlaps this **Area3D**, `false` otherwise.

`body` argument can either be a [PhysicsBody3D](class_physicsbody3d.md), [SoftBody3D](class_softbody3d.md), or a [GridMap](class_gridmap.md) instance. While GridMaps are not physics body themselves, they register their tiles with collision shapes as a virtual physics body.

**Note:** The result of this test is not immediate after moving objects. For performance, list of overlaps is updated once per frame and before the physics step. Consider using signals instead.

**Note:** Godot Physics does not support reporting overlaps with [SoftBody3D](class_softbody3d.md), so will return `false` in such cases.
