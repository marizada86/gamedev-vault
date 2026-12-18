---
title: "PhysicsDirectBodyState2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_physicsdirectbodystate2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_physicsdirectbodystate2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_physicsdirectbodystate2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5577d5e165261bef354c7870ececac262a5be556590613bcda95d0525b9a150f
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PhysicsDirectBodyState2D

**Inherits:** [Object](class_object.md)

**Inherited By:** [PhysicsDirectBodyState2DExtension](class_physicsdirectbodystate2dextension.md)

Provides direct access to a physics body in the [PhysicsServer2D](class_physicsserver2d.md).

## Description

Provides direct access to a physics body in the [PhysicsServer2D](class_physicsserver2d.md), allowing safe changes to physics properties. This object is passed via the direct state callback of [RigidBody2D](class_rigidbody2d.md), and is intended for changing the direct state of that body. See [RigidBody2D._integrate_forces()](class_rigidbody2d.md).

## Tutorials

- [Physics introduction](../tutorials/physics/physics_introduction.md)

- [Ray-casting](../tutorials/physics/ray-casting.md)

## Properties

| [float](class_float.md) | [angular_velocity](class_physicsdirectbodystate2d.md) |
| --- | --- |
| [Vector2](class_vector2.md) | [center_of_mass](class_physicsdirectbodystate2d.md) |
| [Vector2](class_vector2.md) | [center_of_mass_local](class_physicsdirectbodystate2d.md) |
| [int](class_int.md) | [collision_layer](class_physicsdirectbodystate2d.md) |
| [int](class_int.md) | [collision_mask](class_physicsdirectbodystate2d.md) |
| [float](class_float.md) | [inverse_inertia](class_physicsdirectbodystate2d.md) |
| [float](class_float.md) | [inverse_mass](class_physicsdirectbodystate2d.md) |
| [Vector2](class_vector2.md) | [linear_velocity](class_physicsdirectbodystate2d.md) |
| [bool](class_bool.md) | [sleeping](class_physicsdirectbodystate2d.md) |
| [float](class_float.md) | [step](class_physicsdirectbodystate2d.md) |
| [float](class_float.md) | [total_angular_damp](class_physicsdirectbodystate2d.md) |
| [Vector2](class_vector2.md) | [total_gravity](class_physicsdirectbodystate2d.md) |
| [float](class_float.md) | [total_linear_damp](class_physicsdirectbodystate2d.md) |
| [Transform2D](class_transform2d.md) | [transform](class_physicsdirectbodystate2d.md) |

## Methods

| \|void\| | [add_constant_central_force](class_physicsdirectbodystate2d.md)(force\: [Vector2](class_vector2.md) = Vector2(0, 0)) |
| --- | --- |
| \|void\| | [add_constant_force](class_physicsdirectbodystate2d.md)(force\: [Vector2](class_vector2.md), position\: [Vector2](class_vector2.md) = Vector2(0, 0)) |
| \|void\| | [add_constant_torque](class_physicsdirectbodystate2d.md)(torque\: [float](class_float.md)) |
| \|void\| | [apply_central_force](class_physicsdirectbodystate2d.md)(force\: [Vector2](class_vector2.md) = Vector2(0, 0)) |
| \|void\| | [apply_central_impulse](class_physicsdirectbodystate2d.md)(impulse\: [Vector2](class_vector2.md)) |
| \|void\| | [apply_force](class_physicsdirectbodystate2d.md)(force\: [Vector2](class_vector2.md), position\: [Vector2](class_vector2.md) = Vector2(0, 0)) |
| \|void\| | [apply_impulse](class_physicsdirectbodystate2d.md)(impulse\: [Vector2](class_vector2.md), position\: [Vector2](class_vector2.md) = Vector2(0, 0)) |
| \|void\| | [apply_torque](class_physicsdirectbodystate2d.md)(torque\: [float](class_float.md)) |
| \|void\| | [apply_torque_impulse](class_physicsdirectbodystate2d.md)(impulse\: [float](class_float.md)) |
| [Vector2](class_vector2.md) | [get_constant_force](class_physicsdirectbodystate2d.md)() \|const\| |
| [float](class_float.md) | [get_constant_torque](class_physicsdirectbodystate2d.md)() \|const\| |
| [RID](class_rid.md) | [get_contact_collider](class_physicsdirectbodystate2d.md)(contact_idx\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_contact_collider_id](class_physicsdirectbodystate2d.md)(contact_idx\: [int](class_int.md)) \|const\| |
| [Object](class_object.md) | [get_contact_collider_object](class_physicsdirectbodystate2d.md)(contact_idx\: [int](class_int.md)) \|const\| |
| [Vector2](class_vector2.md) | [get_contact_collider_position](class_physicsdirectbodystate2d.md)(contact_idx\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_contact_collider_shape](class_physicsdirectbodystate2d.md)(contact_idx\: [int](class_int.md)) \|const\| |
| [Vector2](class_vector2.md) | [get_contact_collider_velocity_at_position](class_physicsdirectbodystate2d.md)(contact_idx\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_contact_count](class_physicsdirectbodystate2d.md)() \|const\| |
| [Vector2](class_vector2.md) | [get_contact_impulse](class_physicsdirectbodystate2d.md)(contact_idx\: [int](class_int.md)) \|const\| |
| [Vector2](class_vector2.md) | [get_contact_local_normal](class_physicsdirectbodystate2d.md)(contact_idx\: [int](class_int.md)) \|const\| |
| [Vector2](class_vector2.md) | [get_contact_local_position](class_physicsdirectbodystate2d.md)(contact_idx\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_contact_local_shape](class_physicsdirectbodystate2d.md)(contact_idx\: [int](class_int.md)) \|const\| |
| [Vector2](class_vector2.md) | [get_contact_local_velocity_at_position](class_physicsdirectbodystate2d.md)(contact_idx\: [int](class_int.md)) \|const\| |
| [PhysicsDirectSpaceState2D](class_physicsdirectspacestate2d.md) | [get_space_state](class_physicsdirectbodystate2d.md)() |
| [Vector2](class_vector2.md) | [get_velocity_at_local_position](class_physicsdirectbodystate2d.md)(local_position\: [Vector2](class_vector2.md)) \|const\| |
| \|void\| | [integrate_forces](class_physicsdirectbodystate2d.md)() |
| \|void\| | [set_constant_force](class_physicsdirectbodystate2d.md)(force\: [Vector2](class_vector2.md)) |
| \|void\| | [set_constant_torque](class_physicsdirectbodystate2d.md)(torque\: [float](class_float.md)) |

----

## Property Descriptions

[float](class_float.md) **angular_velocity** [🔗](class_physicsdirectbodystate2d.md)

- |void| **set_angular_velocity**(value\: [float](class_float.md))
- [float](class_float.md) **get_angular_velocity**()

The body's rotational velocity in *radians* per second.

----

[Vector2](class_vector2.md) **center_of_mass** [🔗](class_physicsdirectbodystate2d.md)

- [Vector2](class_vector2.md) **get_center_of_mass**()

The body's center of mass position relative to the body's center in the global coordinate system.

----

[Vector2](class_vector2.md) **center_of_mass_local** [🔗](class_physicsdirectbodystate2d.md)

- [Vector2](class_vector2.md) **get_center_of_mass_local**()

The body's center of mass position in the body's local coordinate system.

----

[int](class_int.md) **collision_layer** [🔗](class_physicsdirectbodystate2d.md)

- |void| **set_collision_layer**(value\: [int](class_int.md))
- [int](class_int.md) **get_collision_layer**()

The body's collision layer.

----

[int](class_int.md) **collision_mask** [🔗](class_physicsdirectbodystate2d.md)

- |void| **set_collision_mask**(value\: [int](class_int.md))
- [int](class_int.md) **get_collision_mask**()

The body's collision mask.

----

[float](class_float.md) **inverse_inertia** [🔗](class_physicsdirectbodystate2d.md)

- [float](class_float.md) **get_inverse_inertia**()

The inverse of the inertia of the body.

----

[float](class_float.md) **inverse_mass** [🔗](class_physicsdirectbodystate2d.md)

- [float](class_float.md) **get_inverse_mass**()

The inverse of the mass of the body.

----

[Vector2](class_vector2.md) **linear_velocity** [🔗](class_physicsdirectbodystate2d.md)

- |void| **set_linear_velocity**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_linear_velocity**()

The body's linear velocity in pixels per second.

----

[bool](class_bool.md) **sleeping** [🔗](class_physicsdirectbodystate2d.md)

- |void| **set_sleep_state**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_sleeping**()

If `true`, this body is currently sleeping (not active).

----

[float](class_float.md) **step** [🔗](class_physicsdirectbodystate2d.md)

- [float](class_float.md) **get_step**()

The timestep (delta) used for the simulation.

----

[float](class_float.md) **total_angular_damp** [🔗](class_physicsdirectbodystate2d.md)

- [float](class_float.md) **get_total_angular_damp**()

The rate at which the body stops rotating, if there are not any other forces moving it.

----

[Vector2](class_vector2.md) **total_gravity** [🔗](class_physicsdirectbodystate2d.md)

- [Vector2](class_vector2.md) **get_total_gravity**()

The total gravity vector being currently applied to this body.

----

[float](class_float.md) **total_linear_damp** [🔗](class_physicsdirectbodystate2d.md)

- [float](class_float.md) **get_total_linear_damp**()

The rate at which the body stops moving, if there are not any other forces moving it.

----

[Transform2D](class_transform2d.md) **transform** [🔗](class_physicsdirectbodystate2d.md)

- |void| **set_transform**(value\: [Transform2D](class_transform2d.md))
- [Transform2D](class_transform2d.md) **get_transform**()

The body's transformation matrix.

----

## Method Descriptions

|void| **add_constant_central_force**(force\: [Vector2](class_vector2.md) = Vector2(0, 0)) [🔗](class_physicsdirectbodystate2d.md)

Adds a constant directional force without affecting rotation that keeps being applied over time until cleared with `constant_force = Vector2(0, 0)`.

This is equivalent to using [add_constant_force()](class_physicsdirectbodystate2d.md) at the body's center of mass.

----

|void| **add_constant_force**(force\: [Vector2](class_vector2.md), position\: [Vector2](class_vector2.md) = Vector2(0, 0)) [🔗](class_physicsdirectbodystate2d.md)

Adds a constant positioned force to the body that keeps being applied over time until cleared with `constant_force = Vector2(0, 0)`.

`position` is the offset from the body origin in global coordinates.

----

|void| **add_constant_torque**(torque\: [float](class_float.md)) [🔗](class_physicsdirectbodystate2d.md)

Adds a constant rotational force without affecting position that keeps being applied over time until cleared with `constant_torque = 0`.

----

|void| **apply_central_force**(force\: [Vector2](class_vector2.md) = Vector2(0, 0)) [🔗](class_physicsdirectbodystate2d.md)

Applies a directional force without affecting rotation. A force is time dependent and meant to be applied every physics update.

This is equivalent to using [apply_force()](class_physicsdirectbodystate2d.md) at the body's center of mass.

----

|void| **apply_central_impulse**(impulse\: [Vector2](class_vector2.md)) [🔗](class_physicsdirectbodystate2d.md)

Applies a directional impulse without affecting rotation.

An impulse is time-independent! Applying an impulse every frame would result in a framerate-dependent force. For this reason, it should only be used when simulating one-time impacts (use the "_force" functions otherwise).

This is equivalent to using [apply_impulse()](class_physicsdirectbodystate2d.md) at the body's center of mass.

----

|void| **apply_force**(force\: [Vector2](class_vector2.md), position\: [Vector2](class_vector2.md) = Vector2(0, 0)) [🔗](class_physicsdirectbodystate2d.md)

Applies a positioned force to the body. A force is time dependent and meant to be applied every physics update.

`position` is the offset from the body origin in global coordinates.

----

|void| **apply_impulse**(impulse\: [Vector2](class_vector2.md), position\: [Vector2](class_vector2.md) = Vector2(0, 0)) [🔗](class_physicsdirectbodystate2d.md)

Applies a positioned impulse to the body.

An impulse is time-independent! Applying an impulse every frame would result in a framerate-dependent force. For this reason, it should only be used when simulating one-time impacts (use the "_force" functions otherwise).

`position` is the offset from the body origin in global coordinates.

----

|void| **apply_torque**(torque\: [float](class_float.md)) [🔗](class_physicsdirectbodystate2d.md)

Applies a rotational force without affecting position. A force is time dependent and meant to be applied every physics update.

**Note:** [inverse_inertia](class_physicsdirectbodystate2d.md) is required for this to work. To have [inverse_inertia](class_physicsdirectbodystate2d.md), an active [CollisionShape2D](class_collisionshape2d.md) must be a child of the node, or you can manually set [inverse_inertia](class_physicsdirectbodystate2d.md).

----

|void| **apply_torque_impulse**(impulse\: [float](class_float.md)) [🔗](class_physicsdirectbodystate2d.md)

Applies a rotational impulse to the body without affecting the position.

An impulse is time-independent! Applying an impulse every frame would result in a framerate-dependent force. For this reason, it should only be used when simulating one-time impacts (use the "_force" functions otherwise).

**Note:** [inverse_inertia](class_physicsdirectbodystate2d.md) is required for this to work. To have [inverse_inertia](class_physicsdirectbodystate2d.md), an active [CollisionShape2D](class_collisionshape2d.md) must be a child of the node, or you can manually set [inverse_inertia](class_physicsdirectbodystate2d.md).

----

[Vector2](class_vector2.md) **get_constant_force**() |const| [🔗](class_physicsdirectbodystate2d.md)

Returns the body's total constant positional forces applied during each physics update.

See [add_constant_force()](class_physicsdirectbodystate2d.md) and [add_constant_central_force()](class_physicsdirectbodystate2d.md).

----

[float](class_float.md) **get_constant_torque**() |const| [🔗](class_physicsdirectbodystate2d.md)

Returns the body's total constant rotational forces applied during each physics update.

See [add_constant_torque()](class_physicsdirectbodystate2d.md).

----

[RID](class_rid.md) **get_contact_collider**(contact_idx\: [int](class_int.md)) |const| [🔗](class_physicsdirectbodystate2d.md)

Returns the collider's [RID](class_rid.md).

----

[int](class_int.md) **get_contact_collider_id**(contact_idx\: [int](class_int.md)) |const| [🔗](class_physicsdirectbodystate2d.md)

Returns the collider's object id.

----

[Object](class_object.md) **get_contact_collider_object**(contact_idx\: [int](class_int.md)) |const| [🔗](class_physicsdirectbodystate2d.md)

Returns the collider object. This depends on how it was created (will return a scene node if such was used to create it).

----

[Vector2](class_vector2.md) **get_contact_collider_position**(contact_idx\: [int](class_int.md)) |const| [🔗](class_physicsdirectbodystate2d.md)

Returns the position of the contact point on the collider in the global coordinate system.

----

[int](class_int.md) **get_contact_collider_shape**(contact_idx\: [int](class_int.md)) |const| [🔗](class_physicsdirectbodystate2d.md)

Returns the collider's shape index.

----

[Vector2](class_vector2.md) **get_contact_collider_velocity_at_position**(contact_idx\: [int](class_int.md)) |const| [🔗](class_physicsdirectbodystate2d.md)

Returns the velocity vector at the collider's contact point.

----

[int](class_int.md) **get_contact_count**() |const| [🔗](class_physicsdirectbodystate2d.md)

Returns the number of contacts this body has with other bodies.

**Note:** By default, this returns 0 unless bodies are configured to monitor contacts. See [RigidBody2D.contact_monitor](class_rigidbody2d.md).

----

[Vector2](class_vector2.md) **get_contact_impulse**(contact_idx\: [int](class_int.md)) |const| [🔗](class_physicsdirectbodystate2d.md)

Returns the impulse created by the contact.

----

[Vector2](class_vector2.md) **get_contact_local_normal**(contact_idx\: [int](class_int.md)) |const| [🔗](class_physicsdirectbodystate2d.md)

Returns the local normal at the contact point.

----

[Vector2](class_vector2.md) **get_contact_local_position**(contact_idx\: [int](class_int.md)) |const| [🔗](class_physicsdirectbodystate2d.md)

Returns the position of the contact point on the body in the global coordinate system.

----

[int](class_int.md) **get_contact_local_shape**(contact_idx\: [int](class_int.md)) |const| [🔗](class_physicsdirectbodystate2d.md)

Returns the local shape index of the collision.

----

[Vector2](class_vector2.md) **get_contact_local_velocity_at_position**(contact_idx\: [int](class_int.md)) |const| [🔗](class_physicsdirectbodystate2d.md)

Returns the velocity vector at the body's contact point.

----

[PhysicsDirectSpaceState2D](class_physicsdirectspacestate2d.md) **get_space_state**() [🔗](class_physicsdirectbodystate2d.md)

Returns the current state of the space, useful for queries.

----

[Vector2](class_vector2.md) **get_velocity_at_local_position**(local_position\: [Vector2](class_vector2.md)) |const| [🔗](class_physicsdirectbodystate2d.md)

Returns the body's velocity at the given relative position.

`local_position` is the offset from the body origin in global coordinates.

----

|void| **integrate_forces**() [🔗](class_physicsdirectbodystate2d.md)

Updates the body's linear and angular velocity by applying gravity and damping for the equivalent of one physics tick.

----

|void| **set_constant_force**(force\: [Vector2](class_vector2.md)) [🔗](class_physicsdirectbodystate2d.md)

Sets the body's total constant positional forces applied during each physics update.

See [add_constant_force()](class_physicsdirectbodystate2d.md) and [add_constant_central_force()](class_physicsdirectbodystate2d.md).

----

|void| **set_constant_torque**(torque\: [float](class_float.md)) [🔗](class_physicsdirectbodystate2d.md)

Sets the body's total constant rotational forces applied during each physics update.

See [add_constant_torque()](class_physicsdirectbodystate2d.md).
