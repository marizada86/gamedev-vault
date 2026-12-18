---
title: "PhysicsBody3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_physicsbody3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_physicsbody3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_physicsbody3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b1a62379e28c86c634c45b0c2972823c642d30b7b40933d3ba040297b5c6e788
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PhysicsBody3D

**Inherits:** [CollisionObject3D](class_collisionobject3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [CharacterBody3D](class_characterbody3d.md), [PhysicalBone3D](class_physicalbone3d.md), [RigidBody3D](class_rigidbody3d.md), [StaticBody3D](class_staticbody3d.md)

Abstract base class for 3D game objects affected by physics.

## Description

**PhysicsBody3D** is an abstract base class for 3D game objects affected by physics. All 3D physics bodies inherit from it.

**Warning:** With a non-uniform scale, this node will likely not behave as expected. It is advised to keep its scale the same on all axes and adjust its collision shape(s) instead.

## Tutorials

- [Physics introduction](../tutorials/physics/physics_introduction.md)

- [Troubleshooting physics issues](../tutorials/physics/troubleshooting_physics_issues.md)

## Properties

| [bool](class_bool.md) | [axis_lock_angular_x](class_physicsbody3d.md) | `false` |
| --- | --- | --- |
| [bool](class_bool.md) | [axis_lock_angular_y](class_physicsbody3d.md) | `false` |
| [bool](class_bool.md) | [axis_lock_angular_z](class_physicsbody3d.md) | `false` |
| [bool](class_bool.md) | [axis_lock_linear_x](class_physicsbody3d.md) | `false` |
| [bool](class_bool.md) | [axis_lock_linear_y](class_physicsbody3d.md) | `false` |
| [bool](class_bool.md) | [axis_lock_linear_z](class_physicsbody3d.md) | `false` |

## Methods

| \|void\| | [add_collision_exception_with](class_physicsbody3d.md)(body\: [Node](class_node.md)) |
| --- | --- |
| [bool](class_bool.md) | [get_axis_lock](class_physicsbody3d.md)(axis\: [BodyAxis](class_physicsserver3d.md)) \|const\| |
| [Array](class_array.md)\[[PhysicsBody3D](class_physicsbody3d.md)\] | [get_collision_exceptions](class_physicsbody3d.md)() |
| [Vector3](class_vector3.md) | [get_gravity](class_physicsbody3d.md)() \|const\| |
| [KinematicCollision3D](class_kinematiccollision3d.md) | [move_and_collide](class_physicsbody3d.md)(motion\: [Vector3](class_vector3.md), test_only\: [bool](class_bool.md) = false, safe_margin\: [float](class_float.md) = 0.001, recovery_as_collision\: [bool](class_bool.md) = false, max_collisions\: [int](class_int.md) = 1) |
| \|void\| | [remove_collision_exception_with](class_physicsbody3d.md)(body\: [Node](class_node.md)) |
| \|void\| | [set_axis_lock](class_physicsbody3d.md)(axis\: [BodyAxis](class_physicsserver3d.md), lock\: [bool](class_bool.md)) |
| [bool](class_bool.md) | [test_move](class_physicsbody3d.md)(from\: [Transform3D](class_transform3d.md), motion\: [Vector3](class_vector3.md), collision\: [KinematicCollision3D](class_kinematiccollision3d.md) = null, safe_margin\: [float](class_float.md) = 0.001, recovery_as_collision\: [bool](class_bool.md) = false, max_collisions\: [int](class_int.md) = 1) |

----

## Property Descriptions

[bool](class_bool.md) **axis_lock_angular_x** = `false` [🔗](class_physicsbody3d.md)

- |void| **set_axis_lock**(axis\: [BodyAxis](class_physicsserver3d.md), lock\: [bool](class_bool.md))
- [bool](class_bool.md) **get_axis_lock**(axis\: [BodyAxis](class_physicsserver3d.md)) |const|

Lock the body's rotation in the X axis.

----

[bool](class_bool.md) **axis_lock_angular_y** = `false` [🔗](class_physicsbody3d.md)

- |void| **set_axis_lock**(axis\: [BodyAxis](class_physicsserver3d.md), lock\: [bool](class_bool.md))
- [bool](class_bool.md) **get_axis_lock**(axis\: [BodyAxis](class_physicsserver3d.md)) |const|

Lock the body's rotation in the Y axis.

----

[bool](class_bool.md) **axis_lock_angular_z** = `false` [🔗](class_physicsbody3d.md)

- |void| **set_axis_lock**(axis\: [BodyAxis](class_physicsserver3d.md), lock\: [bool](class_bool.md))
- [bool](class_bool.md) **get_axis_lock**(axis\: [BodyAxis](class_physicsserver3d.md)) |const|

Lock the body's rotation in the Z axis.

----

[bool](class_bool.md) **axis_lock_linear_x** = `false` [🔗](class_physicsbody3d.md)

- |void| **set_axis_lock**(axis\: [BodyAxis](class_physicsserver3d.md), lock\: [bool](class_bool.md))
- [bool](class_bool.md) **get_axis_lock**(axis\: [BodyAxis](class_physicsserver3d.md)) |const|

Lock the body's linear movement in the X axis.

----

[bool](class_bool.md) **axis_lock_linear_y** = `false` [🔗](class_physicsbody3d.md)

- |void| **set_axis_lock**(axis\: [BodyAxis](class_physicsserver3d.md), lock\: [bool](class_bool.md))
- [bool](class_bool.md) **get_axis_lock**(axis\: [BodyAxis](class_physicsserver3d.md)) |const|

Lock the body's linear movement in the Y axis.

----

[bool](class_bool.md) **axis_lock_linear_z** = `false` [🔗](class_physicsbody3d.md)

- |void| **set_axis_lock**(axis\: [BodyAxis](class_physicsserver3d.md), lock\: [bool](class_bool.md))
- [bool](class_bool.md) **get_axis_lock**(axis\: [BodyAxis](class_physicsserver3d.md)) |const|

Lock the body's linear movement in the Z axis.

----

## Method Descriptions

|void| **add_collision_exception_with**(body\: [Node](class_node.md)) [🔗](class_physicsbody3d.md)

Adds a body to the list of bodies that this body can't collide with.

----

[bool](class_bool.md) **get_axis_lock**(axis\: [BodyAxis](class_physicsserver3d.md)) |const| [🔗](class_physicsbody3d.md)

Returns `true` if the specified linear or rotational `axis` is locked.

----

[Array](class_array.md)\[[PhysicsBody3D](class_physicsbody3d.md)\] **get_collision_exceptions**() [🔗](class_physicsbody3d.md)

Returns an array of nodes that were added as collision exceptions for this body.

----

[Vector3](class_vector3.md) **get_gravity**() |const| [🔗](class_physicsbody3d.md)

Returns the gravity vector computed from all sources that can affect the body, including all gravity overrides from [Area3D](class_area3d.md) nodes and the global world gravity.

----

[KinematicCollision3D](class_kinematiccollision3d.md) **move_and_collide**(motion\: [Vector3](class_vector3.md), test_only\: [bool](class_bool.md) = false, safe_margin\: [float](class_float.md) = 0.001, recovery_as_collision\: [bool](class_bool.md) = false, max_collisions\: [int](class_int.md) = 1) [🔗](class_physicsbody3d.md)

Moves the body along the vector `motion`. In order to be frame rate independent in [Node._physics_process()](class_node.md) or [Node._process()](class_node.md), `motion` should be computed using `delta`.

The body will stop if it collides. Returns a [KinematicCollision3D](class_kinematiccollision3d.md), which contains information about the collision when stopped, or when touching another body along the motion.

If `test_only` is `true`, the body does not move but the would-be collision information is given.

`safe_margin` is the extra margin used for collision recovery (see [CharacterBody3D.safe_margin](class_characterbody3d.md) for more details).

If `recovery_as_collision` is `true`, any depenetration from the recovery phase is also reported as a collision; this is used e.g. by [CharacterBody3D](class_characterbody3d.md) for improving floor detection during floor snapping.

`max_collisions` allows to retrieve more than one collision result.

----

|void| **remove_collision_exception_with**(body\: [Node](class_node.md)) [🔗](class_physicsbody3d.md)

Removes a body from the list of bodies that this body can't collide with.

----

|void| **set_axis_lock**(axis\: [BodyAxis](class_physicsserver3d.md), lock\: [bool](class_bool.md)) [🔗](class_physicsbody3d.md)

Locks or unlocks the specified linear or rotational `axis` depending on the value of `lock`.

----

[bool](class_bool.md) **test_move**(from\: [Transform3D](class_transform3d.md), motion\: [Vector3](class_vector3.md), collision\: [KinematicCollision3D](class_kinematiccollision3d.md) = null, safe_margin\: [float](class_float.md) = 0.001, recovery_as_collision\: [bool](class_bool.md) = false, max_collisions\: [int](class_int.md) = 1) [🔗](class_physicsbody3d.md)

Checks for collisions without moving the body. In order to be frame rate independent in [Node._physics_process()](class_node.md) or [Node._process()](class_node.md), `motion` should be computed using `delta`.

Virtually sets the node's position, scale and rotation to that of the given [Transform3D](class_transform3d.md), then tries to move the body along the vector `motion`. Returns `true` if a collision would stop the body from moving along the whole path.

`collision` is an optional object of type [KinematicCollision3D](class_kinematiccollision3d.md), which contains additional information about the collision when stopped, or when touching another body along the motion.

`safe_margin` is the extra margin used for collision recovery (see [CharacterBody3D.safe_margin](class_characterbody3d.md) for more details).

If `recovery_as_collision` is `true`, any depenetration from the recovery phase is also reported as a collision; this is useful for checking whether the body would *touch* any other bodies.

`max_collisions` allows to retrieve more than one collision result.
