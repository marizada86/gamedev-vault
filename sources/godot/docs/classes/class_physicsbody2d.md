---
title: "PhysicsBody2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_physicsbody2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_physicsbody2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_physicsbody2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 88bd134e37d3e686402e903a3f87a6c3678f3a5c26ea2d3f945ed97eadb628bc
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PhysicsBody2D

**Inherits:** [CollisionObject2D](class_collisionobject2d.md) **<** [Node2D](class_node2d.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [CharacterBody2D](class_characterbody2d.md), [RigidBody2D](class_rigidbody2d.md), [StaticBody2D](class_staticbody2d.md)

Abstract base class for 2D game objects affected by physics.

## Description

**PhysicsBody2D** is an abstract base class for 2D game objects affected by physics. All 2D physics bodies inherit from it.

## Tutorials

- [Physics introduction](../tutorials/physics/physics_introduction.md)

- [Troubleshooting physics issues](../tutorials/physics/troubleshooting_physics_issues.md)

## Properties

| [bool](class_bool.md) | input_pickable | `false` (overrides [CollisionObject2D](class_collisionobject2d.md)) |
| --- | --- | --- |

## Methods

| \|void\| | [add_collision_exception_with](class_physicsbody2d.md)(body\: [Node](class_node.md)) |
| --- | --- |
| [Array](class_array.md)\[[PhysicsBody2D](class_physicsbody2d.md)\] | [get_collision_exceptions](class_physicsbody2d.md)() |
| [Vector2](class_vector2.md) | [get_gravity](class_physicsbody2d.md)() \|const\| |
| [KinematicCollision2D](class_kinematiccollision2d.md) | [move_and_collide](class_physicsbody2d.md)(motion\: [Vector2](class_vector2.md), test_only\: [bool](class_bool.md) = false, safe_margin\: [float](class_float.md) = 0.08, recovery_as_collision\: [bool](class_bool.md) = false) |
| \|void\| | [remove_collision_exception_with](class_physicsbody2d.md)(body\: [Node](class_node.md)) |
| [bool](class_bool.md) | [test_move](class_physicsbody2d.md)(from\: [Transform2D](class_transform2d.md), motion\: [Vector2](class_vector2.md), collision\: [KinematicCollision2D](class_kinematiccollision2d.md) = null, safe_margin\: [float](class_float.md) = 0.08, recovery_as_collision\: [bool](class_bool.md) = false) |

----

## Method Descriptions

|void| **add_collision_exception_with**(body\: [Node](class_node.md)) [🔗](class_physicsbody2d.md)

Adds a body to the list of bodies that this body can't collide with.

----

[Array](class_array.md)\[[PhysicsBody2D](class_physicsbody2d.md)\] **get_collision_exceptions**() [🔗](class_physicsbody2d.md)

Returns an array of nodes that were added as collision exceptions for this body.

----

[Vector2](class_vector2.md) **get_gravity**() |const| [🔗](class_physicsbody2d.md)

Returns the gravity vector computed from all sources that can affect the body, including all gravity overrides from [Area2D](class_area2d.md) nodes and the global world gravity.

----

[KinematicCollision2D](class_kinematiccollision2d.md) **move_and_collide**(motion\: [Vector2](class_vector2.md), test_only\: [bool](class_bool.md) = false, safe_margin\: [float](class_float.md) = 0.08, recovery_as_collision\: [bool](class_bool.md) = false) [🔗](class_physicsbody2d.md)

Moves the body along the vector `motion`. In order to be frame rate independent in [Node._physics_process()](class_node.md) or [Node._process()](class_node.md), `motion` should be computed using `delta`.

Returns a [KinematicCollision2D](class_kinematiccollision2d.md), which contains information about the collision when stopped, or when touching another body along the motion.

If `test_only` is `true`, the body does not move but the would-be collision information is given.

`safe_margin` is the extra margin used for collision recovery (see [CharacterBody2D.safe_margin](class_characterbody2d.md) for more details).

If `recovery_as_collision` is `true`, any depenetration from the recovery phase is also reported as a collision; this is used e.g. by [CharacterBody2D](class_characterbody2d.md) for improving floor detection during floor snapping.

----

|void| **remove_collision_exception_with**(body\: [Node](class_node.md)) [🔗](class_physicsbody2d.md)

Removes a body from the list of bodies that this body can't collide with.

----

[bool](class_bool.md) **test_move**(from\: [Transform2D](class_transform2d.md), motion\: [Vector2](class_vector2.md), collision\: [KinematicCollision2D](class_kinematiccollision2d.md) = null, safe_margin\: [float](class_float.md) = 0.08, recovery_as_collision\: [bool](class_bool.md) = false) [🔗](class_physicsbody2d.md)

Checks for collisions without moving the body. In order to be frame rate independent in [Node._physics_process()](class_node.md) or [Node._process()](class_node.md), `motion` should be computed using `delta`.

Virtually sets the node's position, scale and rotation to that of the given [Transform2D](class_transform2d.md), then tries to move the body along the vector `motion`. Returns `true` if a collision would stop the body from moving along the whole path.

`collision` is an optional object of type [KinematicCollision2D](class_kinematiccollision2d.md), which contains additional information about the collision when stopped, or when touching another body along the motion.

`safe_margin` is the extra margin used for collision recovery (see [CharacterBody2D.safe_margin](class_characterbody2d.md) for more details).

If `recovery_as_collision` is `true`, any depenetration from the recovery phase is also reported as a collision; this is useful for checking whether the body would *touch* any other bodies.
