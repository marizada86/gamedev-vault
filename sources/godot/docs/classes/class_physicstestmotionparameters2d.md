---
title: "PhysicsTestMotionParameters2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_physicstestmotionparameters2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_physicstestmotionparameters2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_physicstestmotionparameters2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b29ed5a9af5c997e53e6f89f4c7dcdb6c8aa5456d47d188042f6a00a26db1049
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PhysicsTestMotionParameters2D

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Provides parameters for [PhysicsServer2D.body_test_motion()](class_physicsserver2d.md).

## Description

By changing various properties of this object, such as the motion, you can configure the parameters for [PhysicsServer2D.body_test_motion()](class_physicsserver2d.md).

**Note:** For optimal performance results, it is recommended to create this object in advance, store it, and reuse it for every subsequent query.

## Properties

| [bool](class_bool.md) | [collide_separation_ray](class_physicstestmotionparameters2d.md) | `false` |
| --- | --- | --- |
| [Array](class_array.md)\[[RID](class_rid.md)\] | [exclude_bodies](class_physicstestmotionparameters2d.md) | `[]` |
| [Array](class_array.md)\[[int](class_int.md)\] | [exclude_objects](class_physicstestmotionparameters2d.md) | `[]` |
| [Transform2D](class_transform2d.md) | [from](class_physicstestmotionparameters2d.md) | `Transform2D(1, 0, 0, 1, 0, 0)` |
| [float](class_float.md) | [margin](class_physicstestmotionparameters2d.md) | `0.08` |
| [Vector2](class_vector2.md) | [motion](class_physicstestmotionparameters2d.md) | `Vector2(0, 0)` |
| [bool](class_bool.md) | [recovery_as_collision](class_physicstestmotionparameters2d.md) | `false` |

----

## Property Descriptions

[bool](class_bool.md) **collide_separation_ray** = `false` [🔗](class_physicstestmotionparameters2d.md)

- |void| **set_collide_separation_ray_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_collide_separation_ray_enabled**()

If set to `true`, shapes of type [PhysicsServer2D.SHAPE_SEPARATION_RAY](class_physicsserver2d.md) are used to detect collisions and can stop the motion. Can be useful when snapping to the ground.

If set to `false`, shapes of type [PhysicsServer2D.SHAPE_SEPARATION_RAY](class_physicsserver2d.md) are only used for separation when overlapping with other bodies. That's the main use for separation ray shapes.

----

[Array](class_array.md)\[[RID](class_rid.md)\] **exclude_bodies** = `[]` [🔗](class_physicstestmotionparameters2d.md)

- |void| **set_exclude_bodies**(value\: [Array](class_array.md)\[[RID](class_rid.md)\])
- [Array](class_array.md)\[[RID](class_rid.md)\] **get_exclude_bodies**()

Optional array of body [RID](class_rid.md) to exclude from collision. Use [CollisionObject2D.get_rid()](class_collisionobject2d.md) to get the [RID](class_rid.md) associated with a [CollisionObject2D](class_collisionobject2d.md)-derived node.

----

[Array](class_array.md)\[[int](class_int.md)\] **exclude_objects** = `[]` [🔗](class_physicstestmotionparameters2d.md)

- |void| **set_exclude_objects**(value\: [Array](class_array.md)\[[int](class_int.md)\])
- [Array](class_array.md)\[[int](class_int.md)\] **get_exclude_objects**()

Optional array of object unique instance ID to exclude from collision. See [Object.get_instance_id()](class_object.md).

----

[Transform2D](class_transform2d.md) **from** = `Transform2D(1, 0, 0, 1, 0, 0)` [🔗](class_physicstestmotionparameters2d.md)

- |void| **set_from**(value\: [Transform2D](class_transform2d.md))
- [Transform2D](class_transform2d.md) **get_from**()

Transform in global space where the motion should start. Usually set to [Node2D.global_transform](class_node2d.md) for the current body's transform.

----

[float](class_float.md) **margin** = `0.08` [🔗](class_physicstestmotionparameters2d.md)

- |void| **set_margin**(value\: [float](class_float.md))
- [float](class_float.md) **get_margin**()

Increases the size of the shapes involved in the collision detection.

----

[Vector2](class_vector2.md) **motion** = `Vector2(0, 0)` [🔗](class_physicstestmotionparameters2d.md)

- |void| **set_motion**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_motion**()

Motion vector to define the length and direction of the motion to test.

----

[bool](class_bool.md) **recovery_as_collision** = `false` [🔗](class_physicstestmotionparameters2d.md)

- |void| **set_recovery_as_collision_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_recovery_as_collision_enabled**()

If set to `true`, any depenetration from the recovery phase is reported as a collision; this is used e.g. by [CharacterBody2D](class_characterbody2d.md) for improving floor detection during floor snapping.

If set to `false`, only collisions resulting from the motion are reported, which is generally the desired behavior.
