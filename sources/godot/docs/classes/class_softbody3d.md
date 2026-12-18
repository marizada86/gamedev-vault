---
title: "SoftBody3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_softbody3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_softbody3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_softbody3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 39b492b556c0c6b3224ffb1eb9c2df68d4b3c06bc84be9487c9217677f4bed8c
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# SoftBody3D

**Inherits:** [MeshInstance3D](class_meshinstance3d.md) **<** [GeometryInstance3D](class_geometryinstance3d.md) **<** [VisualInstance3D](class_visualinstance3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A deformable 3D physics mesh.

## Description

A deformable 3D physics mesh. Used to create elastic or deformable objects such as cloth, rubber, or other flexible materials.

Additionally, **SoftBody3D** is subject to wind forces defined in [Area3D](class_area3d.md) (see [Area3D.wind_source_path](class_area3d.md), [Area3D.wind_force_magnitude](class_area3d.md), and [Area3D.wind_attenuation_factor](class_area3d.md)).

**Note:** It's recommended to use Jolt Physics when using **SoftBody3D** instead of GodotPhysics3D, as Jolt Physics' soft body implementation is faster and more reliable. Jolt Physics is the default for projects created with Godot 4.6 or later. For projects created with older Godot versions, you can switch the physics engine using the [ProjectSettings.physics/3d/physics_engine](class_projectsettings.md) project setting.

## Tutorials

- [SoftBody](../tutorials/physics/soft_body.md)

## Properties

| [int](class_int.md) | [collision_layer](class_softbody3d.md) | `1` |
| --- | --- | --- |
| [int](class_int.md) | [collision_mask](class_softbody3d.md) | `1` |
| [float](class_float.md) | [damping_coefficient](class_softbody3d.md) | `0.01` |
| [DisableMode](class_softbody3d.md) | [disable_mode](class_softbody3d.md) | `0` |
| [float](class_float.md) | [drag_coefficient](class_softbody3d.md) | `0.0` |
| [float](class_float.md) | [linear_stiffness](class_softbody3d.md) | `0.5` |
| [NodePath](class_nodepath.md) | [parent_collision_ignore](class_softbody3d.md) | `NodePath("")` |
| [int](class_int.md) | [point_count](class_softbody3d.md) |  |
| [float](class_float.md) | [pressure_coefficient](class_softbody3d.md) | `0.0` |
| [bool](class_bool.md) | [ray_pickable](class_softbody3d.md) | `true` |
| [float](class_float.md) | [shrinking_factor](class_softbody3d.md) | `0.0` |
| [int](class_int.md) | [simulation_precision](class_softbody3d.md) | `5` |
| [float](class_float.md) | [total_mass](class_softbody3d.md) | `1.0` |

## Methods

| \|void\| | [add_collision_exception_with](class_softbody3d.md)(body\: [Node](class_node.md)) |
| --- | --- |
| \|void\| | [apply_central_force](class_softbody3d.md)(force\: [Vector3](class_vector3.md)) |
| \|void\| | [apply_central_impulse](class_softbody3d.md)(impulse\: [Vector3](class_vector3.md)) |
| \|void\| | [apply_force](class_softbody3d.md)(point_index\: [int](class_int.md), force\: [Vector3](class_vector3.md)) |
| \|void\| | [apply_impulse](class_softbody3d.md)(point_index\: [int](class_int.md), impulse\: [Vector3](class_vector3.md)) |
| [Array](class_array.md)\[[PhysicsBody3D](class_physicsbody3d.md)\] | [get_collision_exceptions](class_softbody3d.md)() |
| [bool](class_bool.md) | [get_collision_layer_value](class_softbody3d.md)(layer_number\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [get_collision_mask_value](class_softbody3d.md)(layer_number\: [int](class_int.md)) \|const\| |
| [RID](class_rid.md) | [get_physics_rid](class_softbody3d.md)() \|const\| |
| [Vector3](class_vector3.md) | [get_point_transform](class_softbody3d.md)(point_index\: [int](class_int.md)) |
| [bool](class_bool.md) | [is_point_pinned](class_softbody3d.md)(point_index\: [int](class_int.md)) \|const\| |
| \|void\| | [remove_collision_exception_with](class_softbody3d.md)(body\: [Node](class_node.md)) |
| \|void\| | [set_collision_layer_value](class_softbody3d.md)(layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) |
| \|void\| | [set_collision_mask_value](class_softbody3d.md)(layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) |
| \|void\| | [set_point_pinned](class_softbody3d.md)(point_index\: [int](class_int.md), pinned\: [bool](class_bool.md), attachment_path\: [NodePath](class_nodepath.md) = NodePath(""), insert_at\: [int](class_int.md) = -1) |

----

## Enumerations

enum **DisableMode**: [🔗](class_softbody3d.md)

[DisableMode](class_softbody3d.md) **DISABLE_MODE_REMOVE** = `0`

When [Node.process_mode](class_node.md) is set to [Node.PROCESS_MODE_DISABLED](class_node.md), remove from the physics simulation to stop all physics interactions with this **SoftBody3D**.

Automatically re-added to the physics simulation when the [Node](class_node.md) is processed again.

[DisableMode](class_softbody3d.md) **DISABLE_MODE_KEEP_ACTIVE** = `1`

When [Node.process_mode](class_node.md) is set to [Node.PROCESS_MODE_DISABLED](class_node.md), do not affect the physics simulation.

----

## Property Descriptions

[int](class_int.md) **collision_layer** = `1` [🔗](class_softbody3d.md)

- |void| **set_collision_layer**(value\: [int](class_int.md))
- [int](class_int.md) **get_collision_layer**()

The physics layers this SoftBody3D **is in**. Collision objects can exist in one or more of 32 different layers. See also [collision_mask](class_softbody3d.md).

**Note:** Object A can detect a contact with object B only if object B is in any of the layers that object A scans. See [Collision layers and masks](../tutorials/physics/physics_introduction.html#collision-layers-and-masks) in the documentation for more information.

----

[int](class_int.md) **collision_mask** = `1` [🔗](class_softbody3d.md)

- |void| **set_collision_mask**(value\: [int](class_int.md))
- [int](class_int.md) **get_collision_mask**()

The physics layers this SoftBody3D **scans**. Collision objects can scan one or more of 32 different layers. See also [collision_layer](class_softbody3d.md).

**Note:** Object A can detect a contact with object B only if object B is in any of the layers that object A scans. See [Collision layers and masks](../tutorials/physics/physics_introduction.html#collision-layers-and-masks) in the documentation for more information.

----

[float](class_float.md) **damping_coefficient** = `0.01` [🔗](class_softbody3d.md)

- |void| **set_damping_coefficient**(value\: [float](class_float.md))
- [float](class_float.md) **get_damping_coefficient**()

The body's damping coefficient. Higher values will slow down the body more noticeably when forces are applied.

----

[DisableMode](class_softbody3d.md) **disable_mode** = `0` [🔗](class_softbody3d.md)

- |void| **set_disable_mode**(value\: [DisableMode](class_softbody3d.md))
- [DisableMode](class_softbody3d.md) **get_disable_mode**()

Defines the behavior in physics when [Node.process_mode](class_node.md) is set to [Node.PROCESS_MODE_DISABLED](class_node.md).

----

[float](class_float.md) **drag_coefficient** = `0.0` [🔗](class_softbody3d.md)

- |void| **set_drag_coefficient**(value\: [float](class_float.md))
- [float](class_float.md) **get_drag_coefficient**()

The body's drag coefficient. Higher values increase this body's air resistance.

**Note:** This value is currently unused by Godot's default physics implementation.

----

[float](class_float.md) **linear_stiffness** = `0.5` [🔗](class_softbody3d.md)

- |void| **set_linear_stiffness**(value\: [float](class_float.md))
- [float](class_float.md) **get_linear_stiffness**()

Higher values will result in a stiffer body, while lower values will increase the body's ability to bend. The value can be between `0.0` and `1.0` (inclusive).

----

[NodePath](class_nodepath.md) **parent_collision_ignore** = `NodePath("")` [🔗](class_softbody3d.md)

- |void| **set_parent_collision_ignore**(value\: [NodePath](class_nodepath.md))
- [NodePath](class_nodepath.md) **get_parent_collision_ignore**()

[NodePath](class_nodepath.md) to a [CollisionObject3D](class_collisionobject3d.md) this SoftBody3D should avoid clipping.

----

[int](class_int.md) **point_count** [🔗](class_softbody3d.md)

- [int](class_int.md) **get_point_count**()

The number of vertices (points) on the soft body mesh.

----

[float](class_float.md) **pressure_coefficient** = `0.0` [🔗](class_softbody3d.md)

- |void| **set_pressure_coefficient**(value\: [float](class_float.md))
- [float](class_float.md) **get_pressure_coefficient**()

The pressure coefficient of this soft body. Simulate pressure build-up from inside this body. Higher values increase the strength of this effect.

----

[bool](class_bool.md) **ray_pickable** = `true` [🔗](class_softbody3d.md)

- |void| **set_ray_pickable**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_ray_pickable**()

If `true`, the **SoftBody3D** will respond to [RayCast3D](class_raycast3d.md)s.

----

[float](class_float.md) **shrinking_factor** = `0.0` [🔗](class_softbody3d.md)

- |void| **set_shrinking_factor**(value\: [float](class_float.md))
- [float](class_float.md) **get_shrinking_factor**()

Scales the rest lengths of **SoftBody3D**'s edge constraints. Positive values shrink the mesh, while negative values expand it. For example, a value of `0.1` shortens the edges of the mesh by 10%, while `-0.1` expands the edges by 10%.

**Note:** [shrinking_factor](class_softbody3d.md) is best used on surface meshes with pinned points.

----

[int](class_int.md) **simulation_precision** = `5` [🔗](class_softbody3d.md)

- |void| **set_simulation_precision**(value\: [int](class_int.md))
- [int](class_int.md) **get_simulation_precision**()

Increasing this value will improve the resulting simulation, but can affect performance. Use with care.

----

[float](class_float.md) **total_mass** = `1.0` [🔗](class_softbody3d.md)

- |void| **set_total_mass**(value\: [float](class_float.md))
- [float](class_float.md) **get_total_mass**()

The SoftBody3D's mass.

----

## Method Descriptions

|void| **add_collision_exception_with**(body\: [Node](class_node.md)) [🔗](class_softbody3d.md)

Adds a body to the list of bodies that this body can't collide with.

----

|void| **apply_central_force**(force\: [Vector3](class_vector3.md)) [🔗](class_softbody3d.md)

Distributes and applies a force to all points. A force is time dependent and meant to be applied every physics update.

----

|void| **apply_central_impulse**(impulse\: [Vector3](class_vector3.md)) [🔗](class_softbody3d.md)

Distributes and applies an impulse to all points.

An impulse is time-independent! Applying an impulse every frame would result in a framerate-dependent force. For this reason, it should only be used when simulating one-time impacts (use the "_force" functions otherwise).

----

|void| **apply_force**(point_index\: [int](class_int.md), force\: [Vector3](class_vector3.md)) [🔗](class_softbody3d.md)

Applies a force to a point. A force is time dependent and meant to be applied every physics update.

----

|void| **apply_impulse**(point_index\: [int](class_int.md), impulse\: [Vector3](class_vector3.md)) [🔗](class_softbody3d.md)

Applies an impulse to a point.

An impulse is time-independent! Applying an impulse every frame would result in a framerate-dependent force. For this reason, it should only be used when simulating one-time impacts (use the "_force" functions otherwise).

----

[Array](class_array.md)\[[PhysicsBody3D](class_physicsbody3d.md)\] **get_collision_exceptions**() [🔗](class_softbody3d.md)

Returns an array of nodes that were added as collision exceptions for this body.

----

[bool](class_bool.md) **get_collision_layer_value**(layer_number\: [int](class_int.md)) |const| [🔗](class_softbody3d.md)

Returns whether or not the specified layer of the [collision_layer](class_softbody3d.md) is enabled, given a `layer_number` between 1 and 32.

----

[bool](class_bool.md) **get_collision_mask_value**(layer_number\: [int](class_int.md)) |const| [🔗](class_softbody3d.md)

Returns whether or not the specified layer of the [collision_mask](class_softbody3d.md) is enabled, given a `layer_number` between 1 and 32.

----

[RID](class_rid.md) **get_physics_rid**() |const| [🔗](class_softbody3d.md)

Returns the internal [RID](class_rid.md) used by the [PhysicsServer3D](class_physicsserver3d.md) for this body.

----

[Vector3](class_vector3.md) **get_point_transform**(point_index\: [int](class_int.md)) [🔗](class_softbody3d.md)

Returns local translation of a vertex in the surface array.

----

[bool](class_bool.md) **is_point_pinned**(point_index\: [int](class_int.md)) |const| [🔗](class_softbody3d.md)

Returns `true` if vertex is set to pinned.

----

|void| **remove_collision_exception_with**(body\: [Node](class_node.md)) [🔗](class_softbody3d.md)

Removes a body from the list of bodies that this body can't collide with.

----

|void| **set_collision_layer_value**(layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) [🔗](class_softbody3d.md)

Based on `value`, enables or disables the specified layer in the [collision_layer](class_softbody3d.md), given a `layer_number` between 1 and 32.

----

|void| **set_collision_mask_value**(layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) [🔗](class_softbody3d.md)

Based on `value`, enables or disables the specified layer in the [collision_mask](class_softbody3d.md), given a `layer_number` between 1 and 32.

----

|void| **set_point_pinned**(point_index\: [int](class_int.md), pinned\: [bool](class_bool.md), attachment_path\: [NodePath](class_nodepath.md) = NodePath(""), insert_at\: [int](class_int.md) = -1) [🔗](class_softbody3d.md)

Sets the pinned state of a surface vertex. When set to `true`, the optional `attachment_path` can define a [Node3D](class_node3d.md) the pinned vertex will be attached to.
