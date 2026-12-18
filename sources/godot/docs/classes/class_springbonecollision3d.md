---
title: "SpringBoneCollision3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_springbonecollision3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_springbonecollision3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_springbonecollision3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d50d46f9497690bde60430bd1b9cec53ec82acb20fd068009380d5008ac0337e
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# SpringBoneCollision3D

**Inherits:** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [SpringBoneCollisionCapsule3D](class_springbonecollisioncapsule3d.md), [SpringBoneCollisionPlane3D](class_springbonecollisionplane3d.md), [SpringBoneCollisionSphere3D](class_springbonecollisionsphere3d.md)

A base class of the collision that interacts with [SpringBoneSimulator3D](class_springbonesimulator3d.md).

## Description

A collision can be a child of [SpringBoneSimulator3D](class_springbonesimulator3d.md). If it is not a child of [SpringBoneSimulator3D](class_springbonesimulator3d.md), it has no effect.

The colliding and sliding are done in the [SpringBoneSimulator3D](class_springbonesimulator3d.md)'s modification process in order of its collision list which is set by [SpringBoneSimulator3D.set_collision_path()](class_springbonesimulator3d.md). If [SpringBoneSimulator3D.are_all_child_collisions_enabled()](class_springbonesimulator3d.md) is `true`, the order matches [SceneTree](class_scenetree.md).

If [bone](class_springbonecollision3d.md) is set, it synchronizes with the bone pose of the ancestor [Skeleton3D](class_skeleton3d.md), which is done in before the [SpringBoneSimulator3D](class_springbonesimulator3d.md)'s modification process as the pre-process.

**Warning:** A scaled **SpringBoneCollision3D** will likely not behave as expected. Make sure that the parent [Skeleton3D](class_skeleton3d.md) and its bones are not scaled.

## Properties

| [int](class_int.md) | [bone](class_springbonecollision3d.md) | `-1` |
| --- | --- | --- |
| [String](class_string.md) | [bone_name](class_springbonecollision3d.md) | `""` |
| [PhysicsInterpolationMode](class_node.md) | physics_interpolation_mode | `2` (overrides [Node](class_node.md)) |
| [Vector3](class_vector3.md) | [position_offset](class_springbonecollision3d.md) |  |
| [Quaternion](class_quaternion.md) | [rotation_offset](class_springbonecollision3d.md) |  |

## Methods

| [Skeleton3D](class_skeleton3d.md) | [get_skeleton](class_springbonecollision3d.md)() \|const\| |
| --- | --- |

----

## Property Descriptions

[int](class_int.md) **bone** = `-1` [🔗](class_springbonecollision3d.md)

- |void| **set_bone**(value\: [int](class_int.md))
- [int](class_int.md) **get_bone**()

The index of the attached bone.

----

[String](class_string.md) **bone_name** = `""` [🔗](class_springbonecollision3d.md)

- |void| **set_bone_name**(value\: [String](class_string.md))
- [String](class_string.md) **get_bone_name**()

The name of the attached bone.

----

[Vector3](class_vector3.md) **position_offset** [🔗](class_springbonecollision3d.md)

- |void| **set_position_offset**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_position_offset**()

The offset of the position from [Skeleton3D](class_skeleton3d.md)'s [bone](class_springbonecollision3d.md) pose position.

----

[Quaternion](class_quaternion.md) **rotation_offset** [🔗](class_springbonecollision3d.md)

- |void| **set_rotation_offset**(value\: [Quaternion](class_quaternion.md))
- [Quaternion](class_quaternion.md) **get_rotation_offset**()

The offset of the rotation from [Skeleton3D](class_skeleton3d.md)'s [bone](class_springbonecollision3d.md) pose rotation.

----

## Method Descriptions

[Skeleton3D](class_skeleton3d.md) **get_skeleton**() |const| [🔗](class_springbonecollision3d.md)

Get parent [Skeleton3D](class_skeleton3d.md) node of the parent [SpringBoneSimulator3D](class_springbonesimulator3d.md) if found.
