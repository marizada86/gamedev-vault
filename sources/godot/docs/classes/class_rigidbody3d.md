---
title: "RigidBody3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_rigidbody3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_rigidbody3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_rigidbody3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4f3705250d4051a2f0f413086b71b11f7a4bc32771a8992238038ed4e0e572a2
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# RigidBody3D

**Inherits:** [PhysicsBody3D](class_physicsbody3d.md) **<** [CollisionObject3D](class_collisionobject3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [VehicleBody3D](class_vehiclebody3d.md)

A 3D physics body that is moved by a physics simulation.

## Description

**RigidBody3D** implements full 3D physics. It cannot be controlled directly, instead, you must apply forces to it (gravity, impulses, etc.), and the physics simulation will calculate the resulting movement, rotation, react to collisions, and affect other physics bodies in its path.

The body's behavior can be adjusted via [lock_rotation](class_rigidbody3d.md), [freeze](class_rigidbody3d.md), and [freeze_mode](class_rigidbody3d.md). By changing various properties of the object, such as [mass](class_rigidbody3d.md), you can control how the physics simulation acts on it.

A rigid body will always maintain its shape and size, even when forces are applied to it. It is useful for objects that can be interacted with in an environment, such as a tree that can be knocked over or a stack of crates that can be pushed around.

If you need to directly affect the body, prefer [_integrate_forces()](class_rigidbody3d.md) as it allows you to directly access the physics state.

If you need to override the default physics behavior, you can write a custom force integration function. See [custom_integrator](class_rigidbody3d.md).

**Note:** Changing the 3D transform or [linear_velocity](class_rigidbody3d.md) of a **RigidBody3D** very often may lead to some unpredictable behaviors. This also happens when a **RigidBody3D** is the descendant of a constantly moving node, like another **RigidBody3D**, as that will cause its global transform to be set whenever its ancestor moves.

## Tutorials

- [Physics introduction](../tutorials/physics/physics_introduction.md)

- [Troubleshooting physics issues](../tutorials/physics/troubleshooting_physics_issues.md)

- [3D Truck Town Demo](https://store.godotengine.org/asset/godot-foundation/truck-town-demo/)

- [3D Physics Tests Demo](https://store.godotengine.org/asset/godot-foundation/physics-tests-3d-demo/)

## Properties

| [float](class_float.md) | [angular_damp](class_rigidbody3d.md) | `0.0` |
| --- | --- | --- |
| [DampMode](class_rigidbody3d.md) | [angular_damp_mode](class_rigidbody3d.md) | `0` |
| [Vector3](class_vector3.md) | [angular_velocity](class_rigidbody3d.md) | `Vector3(0, 0, 0)` |
| [bool](class_bool.md) | [can_sleep](class_rigidbody3d.md) | `true` |
| [Vector3](class_vector3.md) | [center_of_mass](class_rigidbody3d.md) | `Vector3(0, 0, 0)` |
| [CenterOfMassMode](class_rigidbody3d.md) | [center_of_mass_mode](class_rigidbody3d.md) | `0` |
| [Vector3](class_vector3.md) | [constant_force](class_rigidbody3d.md) | `Vector3(0, 0, 0)` |
| [Vector3](class_vector3.md) | [constant_torque](class_rigidbody3d.md) | `Vector3(0, 0, 0)` |
| [bool](class_bool.md) | [contact_monitor](class_rigidbody3d.md) | `false` |
| [bool](class_bool.md) | [continuous_cd](class_rigidbody3d.md) | `false` |
| [bool](class_bool.md) | [custom_integrator](class_rigidbody3d.md) | `false` |
| [bool](class_bool.md) | [freeze](class_rigidbody3d.md) | `false` |
| [FreezeMode](class_rigidbody3d.md) | [freeze_mode](class_rigidbody3d.md) | `0` |
| [float](class_float.md) | [gravity_scale](class_rigidbody3d.md) | `1.0` |
| [Vector3](class_vector3.md) | [inertia](class_rigidbody3d.md) | `Vector3(0, 0, 0)` |
| [float](class_float.md) | [linear_damp](class_rigidbody3d.md) | `0.0` |
| [DampMode](class_rigidbody3d.md) | [linear_damp_mode](class_rigidbody3d.md) | `0` |
| [Vector3](class_vector3.md) | [linear_velocity](class_rigidbody3d.md) | `Vector3(0, 0, 0)` |
| [bool](class_bool.md) | [lock_rotation](class_rigidbody3d.md) | `false` |
| [float](class_float.md) | [mass](class_rigidbody3d.md) | `1.0` |
| [int](class_int.md) | [max_contacts_reported](class_rigidbody3d.md) | `0` |
| [PhysicsMaterial](class_physicsmaterial.md) | [physics_material_override](class_rigidbody3d.md) |  |
| [bool](class_bool.md) | [sleeping](class_rigidbody3d.md) | `false` |

## Methods

| \|void\| | [_integrate_forces](class_rigidbody3d.md)(state\: [PhysicsDirectBodyState3D](class_physicsdirectbodystate3d.md)) \|virtual\| |
| --- | --- |
| \|void\| | [add_constant_central_force](class_rigidbody3d.md)(force\: [Vector3](class_vector3.md)) |
| \|void\| | [add_constant_force](class_rigidbody3d.md)(force\: [Vector3](class_vector3.md), position\: [Vector3](class_vector3.md) = Vector3(0, 0, 0)) |
| \|void\| | [add_constant_torque](class_rigidbody3d.md)(torque\: [Vector3](class_vector3.md)) |
| \|void\| | [apply_central_force](class_rigidbody3d.md)(force\: [Vector3](class_vector3.md)) |
| \|void\| | [apply_central_impulse](class_rigidbody3d.md)(impulse\: [Vector3](class_vector3.md)) |
| \|void\| | [apply_force](class_rigidbody3d.md)(force\: [Vector3](class_vector3.md), position\: [Vector3](class_vector3.md) = Vector3(0, 0, 0)) |
| \|void\| | [apply_impulse](class_rigidbody3d.md)(impulse\: [Vector3](class_vector3.md), position\: [Vector3](class_vector3.md) = Vector3(0, 0, 0)) |
| \|void\| | [apply_torque](class_rigidbody3d.md)(torque\: [Vector3](class_vector3.md)) |
| \|void\| | [apply_torque_impulse](class_rigidbody3d.md)(impulse\: [Vector3](class_vector3.md)) |
| [Array](class_array.md)\[[Node3D](class_node3d.md)\] | [get_colliding_bodies](class_rigidbody3d.md)() \|const\| |
| [int](class_int.md) | [get_contact_count](class_rigidbody3d.md)() \|const\| |
| [Basis](class_basis.md) | [get_inverse_inertia_tensor](class_rigidbody3d.md)() \|const\| |
| [Vector3](class_vector3.md) | [get_velocity_at_local_position](class_rigidbody3d.md)(local_position\: [Vector3](class_vector3.md)) \|const\| |
| [Vector3](class_vector3.md) | [get_velocity_at_position](class_rigidbody3d.md)(global_point\: [Vector3](class_vector3.md)) \|const\| |
| \|void\| | [set_axis_velocity](class_rigidbody3d.md)(axis_velocity\: [Vector3](class_vector3.md)) |

----

## Signals

**body_entered**(body\: [Node](class_node.md)) [🔗](class_rigidbody3d.md)

Emitted when a collision with another [PhysicsBody3D](class_physicsbody3d.md) or [GridMap](class_gridmap.md) occurs. Requires [contact_monitor](class_rigidbody3d.md) to be set to `true` and [max_contacts_reported](class_rigidbody3d.md) to be set high enough to detect all the collisions. [GridMap](class_gridmap.md)s are detected if the [MeshLibrary](class_meshlibrary.md) has Collision [Shape3D](class_shape3d.md)s.

`body` the [Node](class_node.md), if it exists in the tree, of the other [PhysicsBody3D](class_physicsbody3d.md) or [GridMap](class_gridmap.md).

----

**body_exited**(body\: [Node](class_node.md)) [🔗](class_rigidbody3d.md)

Emitted when the collision with another [PhysicsBody3D](class_physicsbody3d.md) or [GridMap](class_gridmap.md) ends. Requires [contact_monitor](class_rigidbody3d.md) to be set to `true` and [max_contacts_reported](class_rigidbody3d.md) to be set high enough to detect all the collisions. [GridMap](class_gridmap.md)s are detected if the [MeshLibrary](class_meshlibrary.md) has Collision [Shape3D](class_shape3d.md)s.

`body` the [Node](class_node.md), if it exists in the tree, of the other [PhysicsBody3D](class_physicsbody3d.md) or [GridMap](class_gridmap.md).

----

**body_shape_entered**(body_rid\: [RID](class_rid.md), body\: [Node](class_node.md), body_shape_index\: [int](class_int.md), local_shape_index\: [int](class_int.md)) [🔗](class_rigidbody3d.md)

Emitted when one of this RigidBody3D's [Shape3D](class_shape3d.md)s collides with another [PhysicsBody3D](class_physicsbody3d.md) or [GridMap](class_gridmap.md)'s [Shape3D](class_shape3d.md)s. Requires [contact_monitor](class_rigidbody3d.md) to be set to `true` and [max_contacts_reported](class_rigidbody3d.md) to be set high enough to detect all the collisions. [GridMap](class_gridmap.md)s are detected if the [MeshLibrary](class_meshlibrary.md) has Collision [Shape3D](class_shape3d.md)s.

`body_rid` the [RID](class_rid.md) of the other [PhysicsBody3D](class_physicsbody3d.md) or [MeshLibrary](class_meshlibrary.md)'s [CollisionObject3D](class_collisionobject3d.md) used by the [PhysicsServer3D](class_physicsserver3d.md).

`body` the [Node](class_node.md), if it exists in the tree, of the other [PhysicsBody3D](class_physicsbody3d.md) or [GridMap](class_gridmap.md).

`body_shape_index` the index of the [Shape3D](class_shape3d.md) of the other [PhysicsBody3D](class_physicsbody3d.md) or [GridMap](class_gridmap.md) used by the [PhysicsServer3D](class_physicsserver3d.md). Get the [CollisionShape3D](class_collisionshape3d.md) node with `body.shape_owner_get_owner(body.shape_find_owner(body_shape_index))`.

`local_shape_index` the index of the [Shape3D](class_shape3d.md) of this RigidBody3D used by the [PhysicsServer3D](class_physicsserver3d.md). Get the [CollisionShape3D](class_collisionshape3d.md) node with `self.shape_owner_get_owner(self.shape_find_owner(local_shape_index))`.

----

**body_shape_exited**(body_rid\: [RID](class_rid.md), body\: [Node](class_node.md), body_shape_index\: [int](class_int.md), local_shape_index\: [int](class_int.md)) [🔗](class_rigidbody3d.md)

Emitted when the collision between one of this RigidBody3D's [Shape3D](class_shape3d.md)s and another [PhysicsBody3D](class_physicsbody3d.md) or [GridMap](class_gridmap.md)'s [Shape3D](class_shape3d.md)s ends. Requires [contact_monitor](class_rigidbody3d.md) to be set to `true` and [max_contacts_reported](class_rigidbody3d.md) to be set high enough to detect all the collisions. [GridMap](class_gridmap.md)s are detected if the [MeshLibrary](class_meshlibrary.md) has Collision [Shape3D](class_shape3d.md)s.

`body_rid` the [RID](class_rid.md) of the other [PhysicsBody3D](class_physicsbody3d.md) or [MeshLibrary](class_meshlibrary.md)'s [CollisionObject3D](class_collisionobject3d.md) used by the [PhysicsServer3D](class_physicsserver3d.md). [GridMap](class_gridmap.md)s are detected if the Meshes have [Shape3D](class_shape3d.md)s.

`body` the [Node](class_node.md), if it exists in the tree, of the other [PhysicsBody3D](class_physicsbody3d.md) or [GridMap](class_gridmap.md).

`body_shape_index` the index of the [Shape3D](class_shape3d.md) of the other [PhysicsBody3D](class_physicsbody3d.md) or [GridMap](class_gridmap.md) used by the [PhysicsServer3D](class_physicsserver3d.md). Get the [CollisionShape3D](class_collisionshape3d.md) node with `body.shape_owner_get_owner(body.shape_find_owner(body_shape_index))`.

`local_shape_index` the index of the [Shape3D](class_shape3d.md) of this RigidBody3D used by the [PhysicsServer3D](class_physicsserver3d.md). Get the [CollisionShape3D](class_collisionshape3d.md) node with `self.shape_owner_get_owner(self.shape_find_owner(local_shape_index))`.

----

**sleeping_state_changed**() [🔗](class_rigidbody3d.md)

Emitted when the physics engine changes the body's sleeping state.

**Note:** Changing the value [sleeping](class_rigidbody3d.md) will not trigger this signal. It is only emitted if the sleeping state is changed by the physics engine or `emit_signal("sleeping_state_changed")` is used.

----

## Enumerations

enum **FreezeMode**: [🔗](class_rigidbody3d.md)

[FreezeMode](class_rigidbody3d.md) **FREEZE_MODE_STATIC** = `0`

Static body freeze mode (default). The body is not affected by gravity and forces. It can be only moved by user code and doesn't collide with other bodies along its path.

[FreezeMode](class_rigidbody3d.md) **FREEZE_MODE_KINEMATIC** = `1`

Kinematic body freeze mode. Similar to [FREEZE_MODE_STATIC](class_rigidbody3d.md), but collides with other bodies along its path when moved. Useful for a frozen body that needs to be animated.

----

enum **CenterOfMassMode**: [🔗](class_rigidbody3d.md)

[CenterOfMassMode](class_rigidbody3d.md) **CENTER_OF_MASS_MODE_AUTO** = `0`

In this mode, the body's center of mass is calculated automatically based on its shapes. This assumes that the shapes' origins are also their center of mass.

[CenterOfMassMode](class_rigidbody3d.md) **CENTER_OF_MASS_MODE_CUSTOM** = `1`

In this mode, the body's center of mass is set through [center_of_mass](class_rigidbody3d.md). Defaults to the body's origin position.

----

enum **DampMode**: [🔗](class_rigidbody3d.md)

[DampMode](class_rigidbody3d.md) **DAMP_MODE_COMBINE** = `0`

In this mode, the body's damping value is added to any value set in areas or the default value.

[DampMode](class_rigidbody3d.md) **DAMP_MODE_REPLACE** = `1`

In this mode, the body's damping value replaces any value set in areas or the default value.

----

## Property Descriptions

[float](class_float.md) **angular_damp** = `0.0` [🔗](class_rigidbody3d.md)

- |void| **set_angular_damp**(value\: [float](class_float.md))
- [float](class_float.md) **get_angular_damp**()

Damps the body's rotation. By default, the body will use the [ProjectSettings.physics/3d/default_angular_damp](class_projectsettings.md) project setting or any value override set by an [Area3D](class_area3d.md) the body is in. Depending on [angular_damp_mode](class_rigidbody3d.md), you can set [angular_damp](class_rigidbody3d.md) to be added to or to replace the body's damping value.

See [ProjectSettings.physics/3d/default_angular_damp](class_projectsettings.md) for more details about damping.

----

[DampMode](class_rigidbody3d.md) **angular_damp_mode** = `0` [🔗](class_rigidbody3d.md)

- |void| **set_angular_damp_mode**(value\: [DampMode](class_rigidbody3d.md))
- [DampMode](class_rigidbody3d.md) **get_angular_damp_mode**()

Defines how [angular_damp](class_rigidbody3d.md) is applied.

----

[Vector3](class_vector3.md) **angular_velocity** = `Vector3(0, 0, 0)` [🔗](class_rigidbody3d.md)

- |void| **set_angular_velocity**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_angular_velocity**()

The RigidBody3D's rotational velocity in *radians* per second.

----

[bool](class_bool.md) **can_sleep** = `true` [🔗](class_rigidbody3d.md)

- |void| **set_can_sleep**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_able_to_sleep**()

If `true`, the body can enter sleep mode when there is no movement. See [sleeping](class_rigidbody3d.md).

----

[Vector3](class_vector3.md) **center_of_mass** = `Vector3(0, 0, 0)` [🔗](class_rigidbody3d.md)

- |void| **set_center_of_mass**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_center_of_mass**()

The body's custom center of mass, relative to the body's origin position, when [center_of_mass_mode](class_rigidbody3d.md) is set to [CENTER_OF_MASS_MODE_CUSTOM](class_rigidbody3d.md). This is the balanced point of the body, where applied forces only cause linear acceleration. Applying forces outside of the center of mass causes angular acceleration.

When [center_of_mass_mode](class_rigidbody3d.md) is set to [CENTER_OF_MASS_MODE_AUTO](class_rigidbody3d.md) (default value), the center of mass is automatically determined, but this does not update the value of [center_of_mass](class_rigidbody3d.md).

----

[CenterOfMassMode](class_rigidbody3d.md) **center_of_mass_mode** = `0` [🔗](class_rigidbody3d.md)

- |void| **set_center_of_mass_mode**(value\: [CenterOfMassMode](class_rigidbody3d.md))
- [CenterOfMassMode](class_rigidbody3d.md) **get_center_of_mass_mode**()

Defines the way the body's center of mass is set.

----

[Vector3](class_vector3.md) **constant_force** = `Vector3(0, 0, 0)` [🔗](class_rigidbody3d.md)

- |void| **set_constant_force**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_constant_force**()

The body's total constant positional forces applied during each physics update.

See [add_constant_force()](class_rigidbody3d.md) and [add_constant_central_force()](class_rigidbody3d.md).

----

[Vector3](class_vector3.md) **constant_torque** = `Vector3(0, 0, 0)` [🔗](class_rigidbody3d.md)

- |void| **set_constant_torque**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_constant_torque**()

The body's total constant rotational forces applied during each physics update.

See [add_constant_torque()](class_rigidbody3d.md).

----

[bool](class_bool.md) **contact_monitor** = `false` [🔗](class_rigidbody3d.md)

- |void| **set_contact_monitor**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_contact_monitor_enabled**()

If `true`, the RigidBody3D will emit signals when it collides with another body.

**Note:** By default the maximum contacts reported is set to 0, meaning nothing will be recorded, see [max_contacts_reported](class_rigidbody3d.md).

----

[bool](class_bool.md) **continuous_cd** = `false` [🔗](class_rigidbody3d.md)

- |void| **set_use_continuous_collision_detection**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_using_continuous_collision_detection**()

If `true`, continuous collision detection is used.

Continuous collision detection tries to predict where a moving body will collide, instead of moving it and correcting its movement if it collided. Continuous collision detection is more precise, and misses fewer impacts by small, fast-moving objects. Not using continuous collision detection is faster to compute, but can miss small, fast-moving objects.

----

[bool](class_bool.md) **custom_integrator** = `false` [🔗](class_rigidbody3d.md)

- |void| **set_use_custom_integrator**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_using_custom_integrator**()

If `true`, the standard force integration (like gravity or damping) will be disabled for this body. Other than collision response, the body will only move as determined by the [_integrate_forces()](class_rigidbody3d.md) method, if that virtual method is overridden.

Setting this property will call the method [PhysicsServer3D.body_set_omit_force_integration()](class_physicsserver3d.md) internally.

----

[bool](class_bool.md) **freeze** = `false` [🔗](class_rigidbody3d.md)

- |void| **set_freeze_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_freeze_enabled**()

If `true`, the body is frozen. Gravity and forces are not applied anymore.

See [freeze_mode](class_rigidbody3d.md) to set the body's behavior when frozen.

**Note:** For a body that is always frozen, use [StaticBody3D](class_staticbody3d.md) or [AnimatableBody3D](class_animatablebody3d.md) instead.

----

[FreezeMode](class_rigidbody3d.md) **freeze_mode** = `0` [🔗](class_rigidbody3d.md)

- |void| **set_freeze_mode**(value\: [FreezeMode](class_rigidbody3d.md))
- [FreezeMode](class_rigidbody3d.md) **get_freeze_mode**()

The body's freeze mode. Determines the body's behavior when [freeze](class_rigidbody3d.md) is `true`.

**Note:** For a body that is always frozen, use [StaticBody3D](class_staticbody3d.md) or [AnimatableBody3D](class_animatablebody3d.md) instead.

----

[float](class_float.md) **gravity_scale** = `1.0` [🔗](class_rigidbody3d.md)

- |void| **set_gravity_scale**(value\: [float](class_float.md))
- [float](class_float.md) **get_gravity_scale**()

This is multiplied by [ProjectSettings.physics/3d/default_gravity](class_projectsettings.md) to produce this body's gravity. For example, a value of `1.0` will apply normal gravity, `2.0` will apply double the gravity, and `0.5` will apply half the gravity to this body.

----

[Vector3](class_vector3.md) **inertia** = `Vector3(0, 0, 0)` [🔗](class_rigidbody3d.md)

- |void| **set_inertia**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_inertia**()

The body's moment of inertia. This is like mass, but for rotation: it determines how much torque it takes to rotate the body on each axis. The moment of inertia is usually computed automatically from the mass and the shapes, but this property allows you to set a custom value.

If set to [Vector3.ZERO](class_vector3.md), inertia is automatically computed (default value).

**Note:** This value does not change when inertia is automatically computed. Use [PhysicsServer3D](class_physicsserver3d.md) to get the computed inertia.

```gdscript
@onready var ball = $Ball

func get_ball_inertia():
    return PhysicsServer3D.body_get_direct_state(ball.get_rid()).inverse_inertia.inverse()
```

```csharp
private RigidBody3D _ball;

public override void _Ready()
{
    _ball = GetNode<RigidBody3D>("Ball");
}

private Vector3 GetBallInertia()
{
    return PhysicsServer3D.BodyGetDirectState(_ball.GetRid()).InverseInertia.Inverse();
}
```

----

[float](class_float.md) **linear_damp** = `0.0` [🔗](class_rigidbody3d.md)

- |void| **set_linear_damp**(value\: [float](class_float.md))
- [float](class_float.md) **get_linear_damp**()

Damps the body's movement. By default, the body will use the [ProjectSettings.physics/3d/default_linear_damp](class_projectsettings.md) project setting or any value override set by an [Area3D](class_area3d.md) the body is in. Depending on [linear_damp_mode](class_rigidbody3d.md), you can set [linear_damp](class_rigidbody3d.md) to be added to or to replace the body's damping value.

See [ProjectSettings.physics/3d/default_linear_damp](class_projectsettings.md) for more details about damping.

----

[DampMode](class_rigidbody3d.md) **linear_damp_mode** = `0` [🔗](class_rigidbody3d.md)

- |void| **set_linear_damp_mode**(value\: [DampMode](class_rigidbody3d.md))
- [DampMode](class_rigidbody3d.md) **get_linear_damp_mode**()

Defines how [linear_damp](class_rigidbody3d.md) is applied.

----

[Vector3](class_vector3.md) **linear_velocity** = `Vector3(0, 0, 0)` [🔗](class_rigidbody3d.md)

- |void| **set_linear_velocity**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_linear_velocity**()

The body's linear velocity in units per second. Can be used sporadically, but **don't set this every frame**, because physics may run in another thread and runs at a different granularity. Use [_integrate_forces()](class_rigidbody3d.md) as your process loop for precise control of the body state.

----

[bool](class_bool.md) **lock_rotation** = `false` [🔗](class_rigidbody3d.md)

- |void| **set_lock_rotation_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_lock_rotation_enabled**()

If `true`, the body cannot rotate. Gravity and forces only apply linear movement.

----

[float](class_float.md) **mass** = `1.0` [🔗](class_rigidbody3d.md)

- |void| **set_mass**(value\: [float](class_float.md))
- [float](class_float.md) **get_mass**()

The body's mass.

----

[int](class_int.md) **max_contacts_reported** = `0` [🔗](class_rigidbody3d.md)

- |void| **set_max_contacts_reported**(value\: [int](class_int.md))
- [int](class_int.md) **get_max_contacts_reported**()

The maximum number of contacts that will be recorded. Requires a value greater than 0 and [contact_monitor](class_rigidbody3d.md) to be set to `true` to start to register contacts. Use [get_contact_count()](class_rigidbody3d.md) to retrieve the count or [get_colliding_bodies()](class_rigidbody3d.md) to retrieve bodies that have been collided with.

**Note:** The number of contacts is different from the number of collisions. Collisions between parallel edges will result in two contacts (one at each end), and collisions between parallel faces will result in four contacts (one at each corner).

----

[PhysicsMaterial](class_physicsmaterial.md) **physics_material_override** [🔗](class_rigidbody3d.md)

- |void| **set_physics_material_override**(value\: [PhysicsMaterial](class_physicsmaterial.md))
- [PhysicsMaterial](class_physicsmaterial.md) **get_physics_material_override**()

The physics material override for the body.

If a material is assigned to this property, it will be used instead of any other physics material, such as an inherited one.

----

[bool](class_bool.md) **sleeping** = `false` [🔗](class_rigidbody3d.md)

- |void| **set_sleeping**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_sleeping**()

If `true`, the body will not move and will not calculate forces until woken up by another body through, for example, a collision, or by using the [apply_impulse()](class_rigidbody3d.md) or [apply_force()](class_rigidbody3d.md) methods.

----

## Method Descriptions

|void| **_integrate_forces**(state\: [PhysicsDirectBodyState3D](class_physicsdirectbodystate3d.md)) |virtual| [🔗](class_rigidbody3d.md)

Called during physics processing, allowing you to read and safely modify the simulation state for the object. By default, it is called before the standard force integration, but the [custom_integrator](class_rigidbody3d.md) property allows you to disable the standard force integration and do fully custom force integration for a body.

----

|void| **add_constant_central_force**(force\: [Vector3](class_vector3.md)) [🔗](class_rigidbody3d.md)

Adds a constant directional force without affecting rotation that keeps being applied over time until cleared with `constant_force = Vector3(0, 0, 0)`.

This is equivalent to using [add_constant_force()](class_rigidbody3d.md) at the body's center of mass.

----

|void| **add_constant_force**(force\: [Vector3](class_vector3.md), position\: [Vector3](class_vector3.md) = Vector3(0, 0, 0)) [🔗](class_rigidbody3d.md)

Adds a constant positioned force to the body that keeps being applied over time until cleared with `constant_force = Vector3(0, 0, 0)`.

`position` is the offset from the body origin in global coordinates.

----

|void| **add_constant_torque**(torque\: [Vector3](class_vector3.md)) [🔗](class_rigidbody3d.md)

Adds a constant rotational force without affecting position that keeps being applied over time until cleared with `constant_torque = Vector3(0, 0, 0)`.

----

|void| **apply_central_force**(force\: [Vector3](class_vector3.md)) [🔗](class_rigidbody3d.md)

Applies a directional force without affecting rotation. A force is time dependent and meant to be applied every physics update.

This is equivalent to using [apply_force()](class_rigidbody3d.md) at the body's center of mass.

----

|void| **apply_central_impulse**(impulse\: [Vector3](class_vector3.md)) [🔗](class_rigidbody3d.md)

Applies a directional impulse without affecting rotation.

An impulse is time-independent! Applying an impulse every frame would result in a framerate-dependent force. For this reason, it should only be used when simulating one-time impacts (use the "_force" functions otherwise).

This is equivalent to using [apply_impulse()](class_rigidbody3d.md) at the body's center of mass.

----

|void| **apply_force**(force\: [Vector3](class_vector3.md), position\: [Vector3](class_vector3.md) = Vector3(0, 0, 0)) [🔗](class_rigidbody3d.md)

Applies a positioned force to the body. A force is time dependent and meant to be applied every physics update.

`position` is the offset from the body origin in global coordinates.

----

|void| **apply_impulse**(impulse\: [Vector3](class_vector3.md), position\: [Vector3](class_vector3.md) = Vector3(0, 0, 0)) [🔗](class_rigidbody3d.md)

Applies a positioned impulse to the body.

An impulse is time-independent! Applying an impulse every frame would result in a framerate-dependent force. For this reason, it should only be used when simulating one-time impacts (use the "_force" functions otherwise).

`position` is the offset from the body origin in global coordinates.

----

|void| **apply_torque**(torque\: [Vector3](class_vector3.md)) [🔗](class_rigidbody3d.md)

Applies a rotational force without affecting position. A force is time dependent and meant to be applied every physics update.

**Note:** [inertia](class_rigidbody3d.md) is required for this to work. To have [inertia](class_rigidbody3d.md), an active [CollisionShape3D](class_collisionshape3d.md) must be a child of the node, or you can manually set [inertia](class_rigidbody3d.md).

----

|void| **apply_torque_impulse**(impulse\: [Vector3](class_vector3.md)) [🔗](class_rigidbody3d.md)

Applies a rotational impulse to the body without affecting the position.

An impulse is time-independent! Applying an impulse every frame would result in a framerate-dependent force. For this reason, it should only be used when simulating one-time impacts (use the "_force" functions otherwise).

**Note:** [inertia](class_rigidbody3d.md) is required for this to work. To have [inertia](class_rigidbody3d.md), an active [CollisionShape3D](class_collisionshape3d.md) must be a child of the node, or you can manually set [inertia](class_rigidbody3d.md).

----

[Array](class_array.md)\[[Node3D](class_node3d.md)\] **get_colliding_bodies**() |const| [🔗](class_rigidbody3d.md)

Returns a list of the bodies colliding with this one. Requires [contact_monitor](class_rigidbody3d.md) to be set to `true` and [max_contacts_reported](class_rigidbody3d.md) to be set high enough to detect all the collisions.

**Note:** The result of this test is not immediate after moving objects. For performance, list of collisions is updated once per frame and before the physics step. Consider using signals instead.

----

[int](class_int.md) **get_contact_count**() |const| [🔗](class_rigidbody3d.md)

Returns the number of contacts this body has with other bodies. By default, this returns 0 unless bodies are configured to monitor contacts (see [contact_monitor](class_rigidbody3d.md)).

**Note:** To retrieve the colliding bodies, use [get_colliding_bodies()](class_rigidbody3d.md).

----

[Basis](class_basis.md) **get_inverse_inertia_tensor**() |const| [🔗](class_rigidbody3d.md)

Returns the inverse inertia tensor basis. This is used to calculate the angular acceleration resulting from a torque applied to the **RigidBody3D**.

----

[Vector3](class_vector3.md) **get_velocity_at_local_position**(local_position\: [Vector3](class_vector3.md)) |const| [🔗](class_rigidbody3d.md)

Returns the body's velocity at the given relative position.

`local_position` is the offset from the body origin in global coordinates.

See also [get_velocity_at_position()](class_rigidbody3d.md).

----

[Vector3](class_vector3.md) **get_velocity_at_position**(global_point\: [Vector3](class_vector3.md)) |const| [🔗](class_rigidbody3d.md)

Returns the body's velocity at the given global position.

This is equivalent to `get_velocity_at_local_position(global_point - global_position)`.

See also [get_velocity_at_local_position()](class_rigidbody3d.md).

----

|void| **set_axis_velocity**(axis_velocity\: [Vector3](class_vector3.md)) [🔗](class_rigidbody3d.md)

Sets an axis velocity. The velocity in the given vector axis will be set as the given vector length. This is useful for jumping behavior.
