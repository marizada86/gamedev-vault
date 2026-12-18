---
title: "PhysicalBone3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_physicalbone3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_physicalbone3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_physicalbone3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1a2c30dd7112b7ab99e088842e6e9beb4b5f5d5ed335ea2c7336fcf5bf3858b1
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PhysicalBone3D

**Inherits:** [PhysicsBody3D](class_physicsbody3d.md) **<** [CollisionObject3D](class_collisionobject3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A physics body used to make bones in a [Skeleton3D](class_skeleton3d.md) react to physics.

## Description

The **PhysicalBone3D** node is a physics body that can be used to make bones in a [Skeleton3D](class_skeleton3d.md) react to physics.

**Note:** In order to detect physical bones with raycasts, the [SkeletonModifier3D.active](class_skeletonmodifier3d.md) property of the parent [PhysicalBoneSimulator3D](class_physicalbonesimulator3d.md) must be `true` and the [Skeleton3D](class_skeleton3d.md)'s bone must be assigned to **PhysicalBone3D** correctly; it means that [get_bone_id()](class_physicalbone3d.md) should return a valid id (`>= 0`).

## Tutorials

- [Ragdoll System](../tutorials/physics/ragdoll_system.md)

## Properties

| [float](class_float.md) | [angular_damp](class_physicalbone3d.md) | `0.0` |
| --- | --- | --- |
| [DampMode](class_physicalbone3d.md) | [angular_damp_mode](class_physicalbone3d.md) | `0` |
| [Vector3](class_vector3.md) | [angular_velocity](class_physicalbone3d.md) | `Vector3(0, 0, 0)` |
| [Transform3D](class_transform3d.md) | [body_offset](class_physicalbone3d.md) | `Transform3D(1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0)` |
| [float](class_float.md) | [bounce](class_physicalbone3d.md) | `0.0` |
| [bool](class_bool.md) | [can_sleep](class_physicalbone3d.md) | `true` |
| [bool](class_bool.md) | [custom_integrator](class_physicalbone3d.md) | `false` |
| [float](class_float.md) | [friction](class_physicalbone3d.md) | `1.0` |
| [float](class_float.md) | [gravity_scale](class_physicalbone3d.md) | `1.0` |
| [Transform3D](class_transform3d.md) | [joint_offset](class_physicalbone3d.md) | `Transform3D(1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0)` |
| [Vector3](class_vector3.md) | [joint_rotation](class_physicalbone3d.md) | `Vector3(0, 0, 0)` |
| [JointType](class_physicalbone3d.md) | [joint_type](class_physicalbone3d.md) | `0` |
| [float](class_float.md) | [linear_damp](class_physicalbone3d.md) | `0.0` |
| [DampMode](class_physicalbone3d.md) | [linear_damp_mode](class_physicalbone3d.md) | `0` |
| [Vector3](class_vector3.md) | [linear_velocity](class_physicalbone3d.md) | `Vector3(0, 0, 0)` |
| [float](class_float.md) | [mass](class_physicalbone3d.md) | `1.0` |

## Methods

| \|void\| | [_integrate_forces](class_physicalbone3d.md)(state\: [PhysicsDirectBodyState3D](class_physicsdirectbodystate3d.md)) \|virtual\| |
| --- | --- |
| \|void\| | [apply_central_impulse](class_physicalbone3d.md)(impulse\: [Vector3](class_vector3.md)) |
| \|void\| | [apply_impulse](class_physicalbone3d.md)(impulse\: [Vector3](class_vector3.md), position\: [Vector3](class_vector3.md) = Vector3(0, 0, 0)) |
| [int](class_int.md) | [get_bone_id](class_physicalbone3d.md)() \|const\| |
| [RID](class_rid.md) | [get_joint_rid](class_physicalbone3d.md)() \|const\| |
| [bool](class_bool.md) | [get_simulate_physics](class_physicalbone3d.md)() |
| [bool](class_bool.md) | [is_simulating_physics](class_physicalbone3d.md)() |

----

## Enumerations

enum **DampMode**: [🔗](class_physicalbone3d.md)

[DampMode](class_physicalbone3d.md) **DAMP_MODE_COMBINE** = `0`

In this mode, the body's damping value is added to any value set in areas or the default value.

[DampMode](class_physicalbone3d.md) **DAMP_MODE_REPLACE** = `1`

In this mode, the body's damping value replaces any value set in areas or the default value.

----

enum **JointType**: [🔗](class_physicalbone3d.md)

[JointType](class_physicalbone3d.md) **JOINT_TYPE_NONE** = `0`

No joint is applied to the PhysicsBone3D.

[JointType](class_physicalbone3d.md) **JOINT_TYPE_PIN** = `1`

A pin joint is applied to the PhysicsBone3D.

[JointType](class_physicalbone3d.md) **JOINT_TYPE_CONE** = `2`

A cone joint is applied to the PhysicsBone3D.

[JointType](class_physicalbone3d.md) **JOINT_TYPE_HINGE** = `3`

A hinge joint is applied to the PhysicsBone3D.

[JointType](class_physicalbone3d.md) **JOINT_TYPE_SLIDER** = `4`

A slider joint is applied to the PhysicsBone3D.

[JointType](class_physicalbone3d.md) **JOINT_TYPE_6DOF** = `5`

A 6 degrees of freedom joint is applied to the PhysicsBone3D.

----

## Property Descriptions

[float](class_float.md) **angular_damp** = `0.0` [🔗](class_physicalbone3d.md)

- |void| **set_angular_damp**(value\: [float](class_float.md))
- [float](class_float.md) **get_angular_damp**()

Damps the body's rotation. By default, the body will use the [ProjectSettings.physics/3d/default_angular_damp](class_projectsettings.md) project setting or any value override set by an [Area3D](class_area3d.md) the body is in. Depending on [angular_damp_mode](class_physicalbone3d.md), you can set [angular_damp](class_physicalbone3d.md) to be added to or to replace the body's damping value.

See [ProjectSettings.physics/3d/default_angular_damp](class_projectsettings.md) for more details about damping.

----

[DampMode](class_physicalbone3d.md) **angular_damp_mode** = `0` [🔗](class_physicalbone3d.md)

- |void| **set_angular_damp_mode**(value\: [DampMode](class_physicalbone3d.md))
- [DampMode](class_physicalbone3d.md) **get_angular_damp_mode**()

Defines how [angular_damp](class_physicalbone3d.md) is applied.

----

[Vector3](class_vector3.md) **angular_velocity** = `Vector3(0, 0, 0)` [🔗](class_physicalbone3d.md)

- |void| **set_angular_velocity**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_angular_velocity**()

The PhysicalBone3D's rotational velocity in *radians* per second.

----

[Transform3D](class_transform3d.md) **body_offset** = `Transform3D(1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0)` [🔗](class_physicalbone3d.md)

- |void| **set_body_offset**(value\: [Transform3D](class_transform3d.md))
- [Transform3D](class_transform3d.md) **get_body_offset**()

Sets the body's transform.

----

[float](class_float.md) **bounce** = `0.0` [🔗](class_physicalbone3d.md)

- |void| **set_bounce**(value\: [float](class_float.md))
- [float](class_float.md) **get_bounce**()

The body's bounciness. Values range from `0` (no bounce) to `1` (full bounciness).

**Note:** Even with [bounce](class_physicalbone3d.md) set to `1.0`, some energy will be lost over time due to linear and angular damping. To have a **PhysicalBone3D** that preserves all its energy over time, set [bounce](class_physicalbone3d.md) to `1.0`, [linear_damp_mode](class_physicalbone3d.md) to [DAMP_MODE_REPLACE](class_physicalbone3d.md), [linear_damp](class_physicalbone3d.md) to `0.0`, [angular_damp_mode](class_physicalbone3d.md) to [DAMP_MODE_REPLACE](class_physicalbone3d.md), and [angular_damp](class_physicalbone3d.md) to `0.0`.

----

[bool](class_bool.md) **can_sleep** = `true` [🔗](class_physicalbone3d.md)

- |void| **set_can_sleep**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_able_to_sleep**()

If `true`, the body is deactivated when there is no movement, so it will not take part in the simulation until it is awakened by an external force.

----

[bool](class_bool.md) **custom_integrator** = `false` [🔗](class_physicalbone3d.md)

- |void| **set_use_custom_integrator**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_using_custom_integrator**()

If `true`, the standard force integration (like gravity or damping) will be disabled for this body. Other than collision response, the body will only move as determined by the [_integrate_forces()](class_physicalbone3d.md) method, if that virtual method is overridden.

Setting this property will call the method [PhysicsServer3D.body_set_omit_force_integration()](class_physicsserver3d.md) internally.

----

[float](class_float.md) **friction** = `1.0` [🔗](class_physicalbone3d.md)

- |void| **set_friction**(value\: [float](class_float.md))
- [float](class_float.md) **get_friction**()

The body's friction, from `0` (frictionless) to `1` (max friction).

----

[float](class_float.md) **gravity_scale** = `1.0` [🔗](class_physicalbone3d.md)

- |void| **set_gravity_scale**(value\: [float](class_float.md))
- [float](class_float.md) **get_gravity_scale**()

This is multiplied by [ProjectSettings.physics/3d/default_gravity](class_projectsettings.md) to produce this body's gravity. For example, a value of `1.0` will apply normal gravity, `2.0` will apply double the gravity, and `0.5` will apply half the gravity to this body.

----

[Transform3D](class_transform3d.md) **joint_offset** = `Transform3D(1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0)` [🔗](class_physicalbone3d.md)

- |void| **set_joint_offset**(value\: [Transform3D](class_transform3d.md))
- [Transform3D](class_transform3d.md) **get_joint_offset**()

Sets the joint's transform.

----

[Vector3](class_vector3.md) **joint_rotation** = `Vector3(0, 0, 0)` [🔗](class_physicalbone3d.md)

- |void| **set_joint_rotation**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_joint_rotation**()

Sets the joint's rotation in radians.

----

[JointType](class_physicalbone3d.md) **joint_type** = `0` [🔗](class_physicalbone3d.md)

- |void| **set_joint_type**(value\: [JointType](class_physicalbone3d.md))
- [JointType](class_physicalbone3d.md) **get_joint_type**()

Sets the joint type.

----

[float](class_float.md) **linear_damp** = `0.0` [🔗](class_physicalbone3d.md)

- |void| **set_linear_damp**(value\: [float](class_float.md))
- [float](class_float.md) **get_linear_damp**()

Damps the body's movement. By default, the body will use [ProjectSettings.physics/3d/default_linear_damp](class_projectsettings.md) or any value override set by an [Area3D](class_area3d.md) the body is in. Depending on [linear_damp_mode](class_physicalbone3d.md), [linear_damp](class_physicalbone3d.md) may be added to or replace the body's damping value.

See [ProjectSettings.physics/3d/default_linear_damp](class_projectsettings.md) for more details about damping.

----

[DampMode](class_physicalbone3d.md) **linear_damp_mode** = `0` [🔗](class_physicalbone3d.md)

- |void| **set_linear_damp_mode**(value\: [DampMode](class_physicalbone3d.md))
- [DampMode](class_physicalbone3d.md) **get_linear_damp_mode**()

Defines how [linear_damp](class_physicalbone3d.md) is applied.

----

[Vector3](class_vector3.md) **linear_velocity** = `Vector3(0, 0, 0)` [🔗](class_physicalbone3d.md)

- |void| **set_linear_velocity**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_linear_velocity**()

The body's linear velocity in units per second. Can be used sporadically, but **don't set this every frame**, because physics may run in another thread and runs at a different granularity. Use [_integrate_forces()](class_physicalbone3d.md) as your process loop for precise control of the body state.

----

[float](class_float.md) **mass** = `1.0` [🔗](class_physicalbone3d.md)

- |void| **set_mass**(value\: [float](class_float.md))
- [float](class_float.md) **get_mass**()

The body's mass.

----

## Method Descriptions

|void| **_integrate_forces**(state\: [PhysicsDirectBodyState3D](class_physicsdirectbodystate3d.md)) |virtual| [🔗](class_physicalbone3d.md)

Called during physics processing, allowing you to read and safely modify the simulation state for the object. By default, it is called before the standard force integration, but the [custom_integrator](class_physicalbone3d.md) property allows you to disable the standard force integration and do fully custom force integration for a body.

----

|void| **apply_central_impulse**(impulse\: [Vector3](class_vector3.md)) [🔗](class_physicalbone3d.md)

Applies a directional impulse without affecting rotation.

An impulse is time-independent! Applying an impulse every frame would result in a framerate-dependent force. For this reason, it should only be used when simulating one-time impacts (use the "_integrate_forces" functions otherwise).

This is equivalent to using [apply_impulse()](class_physicalbone3d.md) at the body's center of mass.

----

|void| **apply_impulse**(impulse\: [Vector3](class_vector3.md), position\: [Vector3](class_vector3.md) = Vector3(0, 0, 0)) [🔗](class_physicalbone3d.md)

Applies a positioned impulse to the PhysicsBone3D.

An impulse is time-independent! Applying an impulse every frame would result in a framerate-dependent force. For this reason, it should only be used when simulating one-time impacts (use the "_integrate_forces" functions otherwise).

`position` is the offset from the PhysicsBone3D origin in global coordinates.

----

[int](class_int.md) **get_bone_id**() |const| [🔗](class_physicalbone3d.md)

Returns the unique identifier of the PhysicsBone3D.

----

[RID](class_rid.md) **get_joint_rid**() |const| [🔗](class_physicalbone3d.md)

Returns the joint's internal [RID](class_rid.md) from the [PhysicsServer3D](class_physicsserver3d.md).

----

[bool](class_bool.md) **get_simulate_physics**() [🔗](class_physicalbone3d.md)

Returns `true` if the PhysicsBone3D is allowed to simulate physics.

----

[bool](class_bool.md) **is_simulating_physics**() [🔗](class_physicalbone3d.md)

Returns `true` if the PhysicsBone3D is currently simulating physics.
