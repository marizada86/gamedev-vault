---
title: "StaticBody2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_staticbody2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_staticbody2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_staticbody2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d8b3d21c66eec68e2c47f926f2132e9fb8c6540fb9dcba0b721a43e256793013
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# StaticBody2D

**Inherits:** [PhysicsBody2D](class_physicsbody2d.md) **<** [CollisionObject2D](class_collisionobject2d.md) **<** [Node2D](class_node2d.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [AnimatableBody2D](class_animatablebody2d.md)

A 2D physics body that can't be moved by external forces. When moved manually, it doesn't affect other bodies in its path.

## Description

A static 2D physics body. It can't be moved by external forces or contacts, but can be moved manually by other means such as code, [AnimationMixer](class_animationmixer.md)s (with [AnimationMixer.callback_mode_process](class_animationmixer.md) set to [AnimationMixer.ANIMATION_CALLBACK_MODE_PROCESS_PHYSICS](class_animationmixer.md)), and [RemoteTransform2D](class_remotetransform2d.md).

When **StaticBody2D** is moved, it is teleported to its new position without affecting other physics bodies in its path. If this is not desired, use [AnimatableBody2D](class_animatablebody2d.md) instead.

**StaticBody2D** is useful for completely static objects like floors and walls, as well as moving surfaces like conveyor belts and circular revolving platforms (by using [constant_linear_velocity](class_staticbody2d.md) and [constant_angular_velocity](class_staticbody2d.md)).

## Tutorials

- [Physics introduction](../tutorials/physics/physics_introduction.md)

- [Troubleshooting physics issues](../tutorials/physics/troubleshooting_physics_issues.md)

## Properties

| [float](class_float.md) | [constant_angular_velocity](class_staticbody2d.md) | `0.0` |
| --- | --- | --- |
| [Vector2](class_vector2.md) | [constant_linear_velocity](class_staticbody2d.md) | `Vector2(0, 0)` |
| [PhysicsMaterial](class_physicsmaterial.md) | [physics_material_override](class_staticbody2d.md) |  |

----

## Property Descriptions

[float](class_float.md) **constant_angular_velocity** = `0.0` [🔗](class_staticbody2d.md)

- |void| **set_constant_angular_velocity**(value\: [float](class_float.md))
- [float](class_float.md) **get_constant_angular_velocity**()

The body's constant angular velocity. This does not rotate the body, but affects touching bodies, as if it were rotating.

----

[Vector2](class_vector2.md) **constant_linear_velocity** = `Vector2(0, 0)` [🔗](class_staticbody2d.md)

- |void| **set_constant_linear_velocity**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_constant_linear_velocity**()

The body's constant linear velocity. This does not move the body, but affects touching bodies, as if it were moving.

----

[PhysicsMaterial](class_physicsmaterial.md) **physics_material_override** [🔗](class_staticbody2d.md)

- |void| **set_physics_material_override**(value\: [PhysicsMaterial](class_physicsmaterial.md))
- [PhysicsMaterial](class_physicsmaterial.md) **get_physics_material_override**()

The physics material override for the body.

If a material is assigned to this property, it will be used instead of any other physics material, such as an inherited one.
