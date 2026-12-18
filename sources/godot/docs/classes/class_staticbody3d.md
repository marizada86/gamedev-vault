---
title: "StaticBody3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_staticbody3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_staticbody3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_staticbody3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8ed2c56522f5cf10cf37e277ed42717f99f2113154e1074468f4d243898e48c5
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# StaticBody3D

**Inherits:** [PhysicsBody3D](class_physicsbody3d.md) **<** [CollisionObject3D](class_collisionobject3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [AnimatableBody3D](class_animatablebody3d.md)

A 3D physics body that can't be moved by external forces. When moved manually, it doesn't affect other bodies in its path.

## Description

A static 3D physics body. It can't be moved by external forces or contacts, but can be moved manually by other means such as code, [AnimationMixer](class_animationmixer.md)s (with [AnimationMixer.callback_mode_process](class_animationmixer.md) set to [AnimationMixer.ANIMATION_CALLBACK_MODE_PROCESS_PHYSICS](class_animationmixer.md)), and [RemoteTransform3D](class_remotetransform3d.md).

When **StaticBody3D** is moved, it is teleported to its new position without affecting other physics bodies in its path. If this is not desired, use [AnimatableBody3D](class_animatablebody3d.md) instead.

**StaticBody3D** is useful for completely static objects like floors and walls, as well as moving surfaces like conveyor belts and circular revolving platforms (by using [constant_linear_velocity](class_staticbody3d.md) and [constant_angular_velocity](class_staticbody3d.md)).

## Tutorials

- [Physics introduction](../tutorials/physics/physics_introduction.md)

- [Troubleshooting physics issues](../tutorials/physics/troubleshooting_physics_issues.md)

- [3D Physics Tests Demo](https://store.godotengine.org/asset/godot-foundation/physics-tests-3d-demo/)

- [Third Person Shooter (TPS) Demo](https://store.godotengine.org/asset/godot-foundation/third-person-shooter-demo/)

- [Voxel Game Demo](https://store.godotengine.org/asset/godot-foundation/voxel-game-demo/)

## Properties

| [Vector3](class_vector3.md) | [constant_angular_velocity](class_staticbody3d.md) | `Vector3(0, 0, 0)` |
| --- | --- | --- |
| [Vector3](class_vector3.md) | [constant_linear_velocity](class_staticbody3d.md) | `Vector3(0, 0, 0)` |
| [PhysicsMaterial](class_physicsmaterial.md) | [physics_material_override](class_staticbody3d.md) |  |

----

## Property Descriptions

[Vector3](class_vector3.md) **constant_angular_velocity** = `Vector3(0, 0, 0)` [🔗](class_staticbody3d.md)

- |void| **set_constant_angular_velocity**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_constant_angular_velocity**()

The body's constant angular velocity. This does not rotate the body, but affects touching bodies, as if it were rotating.

----

[Vector3](class_vector3.md) **constant_linear_velocity** = `Vector3(0, 0, 0)` [🔗](class_staticbody3d.md)

- |void| **set_constant_linear_velocity**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_constant_linear_velocity**()

The body's constant linear velocity. This does not move the body, but affects touching bodies, as if it were moving.

----

[PhysicsMaterial](class_physicsmaterial.md) **physics_material_override** [🔗](class_staticbody3d.md)

- |void| **set_physics_material_override**(value\: [PhysicsMaterial](class_physicsmaterial.md))
- [PhysicsMaterial](class_physicsmaterial.md) **get_physics_material_override**()

The physics material override for the body.

If a material is assigned to this property, it will be used instead of any other physics material, such as an inherited one.
