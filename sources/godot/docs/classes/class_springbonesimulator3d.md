---
title: "SpringBoneSimulator3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_springbonesimulator3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_springbonesimulator3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_springbonesimulator3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 70a5d4620058da8edaddb01d6415bebcc356f4abb94a3dca167ab5ea5669ae66
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# SpringBoneSimulator3D

**Inherits:** [SkeletonModifier3D](class_skeletonmodifier3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A [SkeletonModifier3D](class_skeletonmodifier3d.md) to apply inertial wavering to bone chains.

## Description

This [SkeletonModifier3D](class_skeletonmodifier3d.md) can be used to wiggle hair, cloth, and tails. This modifier behaves differently from [PhysicalBoneSimulator3D](class_physicalbonesimulator3d.md) as it attempts to return the original pose after modification.

If you setup [set_root_bone()](class_springbonesimulator3d.md) and [set_end_bone()](class_springbonesimulator3d.md), it is treated as one bone chain. Note that it does not support a branched chain like Y-shaped chains.

When a bone chain is created, an array is generated from the bones that exist in between and listed in the joint list.

Several properties can be applied to each joint, such as [set_joint_stiffness()](class_springbonesimulator3d.md), [set_joint_drag()](class_springbonesimulator3d.md), and [set_joint_gravity()](class_springbonesimulator3d.md).

For simplicity, you can set values to all joints at the same time by using a [Curve](class_curve.md). If you want to specify detailed values individually, set [set_individual_config()](class_springbonesimulator3d.md) to `true`.

For physical simulation, **SpringBoneSimulator3D** can have children as self-standing collisions that are not related to [PhysicsServer3D](class_physicsserver3d.md), see also [SpringBoneCollision3D](class_springbonecollision3d.md).

**Warning:** A scaled **SpringBoneSimulator3D** will likely not behave as expected. Make sure that the parent [Skeleton3D](class_skeleton3d.md) and its bones are not scaled.

**Note:** Most methods in this class take an `index` parameter. This parameter specifies which setting list entry to return if the IK has multiple entries (e.g. `settings/<index>/root_bone_name`).

## Properties

| [Vector3](class_vector3.md) | [external_force](class_springbonesimulator3d.md) | `Vector3(0, 0, 0)` |
| --- | --- | --- |
| [bool](class_bool.md) | [mutable_bone_axes](class_springbonesimulator3d.md) | `true` |
| [int](class_int.md) | [setting_count](class_springbonesimulator3d.md) | `0` |

## Methods

| [bool](class_bool.md) | [are_all_child_collisions_enabled](class_springbonesimulator3d.md)(index\: [int](class_int.md)) \|const\| |
| --- | --- |
| \|void\| | [clear_collisions](class_springbonesimulator3d.md)(index\: [int](class_int.md)) |
| \|void\| | [clear_exclude_collisions](class_springbonesimulator3d.md)(index\: [int](class_int.md)) |
| \|void\| | [clear_settings](class_springbonesimulator3d.md)() |
| [int](class_int.md) | [get_center_bone](class_springbonesimulator3d.md)(index\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_center_bone_name](class_springbonesimulator3d.md)(index\: [int](class_int.md)) \|const\| |
| [CenterFrom](class_springbonesimulator3d.md) | [get_center_from](class_springbonesimulator3d.md)(index\: [int](class_int.md)) \|const\| |
| [NodePath](class_nodepath.md) | [get_center_node](class_springbonesimulator3d.md)(index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_collision_count](class_springbonesimulator3d.md)(index\: [int](class_int.md)) \|const\| |
| [NodePath](class_nodepath.md) | [get_collision_path](class_springbonesimulator3d.md)(index\: [int](class_int.md), collision\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_drag](class_springbonesimulator3d.md)(index\: [int](class_int.md)) \|const\| |
| [Curve](class_curve.md) | [get_drag_damping_curve](class_springbonesimulator3d.md)(index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_end_bone](class_springbonesimulator3d.md)(index\: [int](class_int.md)) \|const\| |
| [BoneDirection](class_skeletonmodifier3d.md) | [get_end_bone_direction](class_springbonesimulator3d.md)(index\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_end_bone_length](class_springbonesimulator3d.md)(index\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_end_bone_name](class_springbonesimulator3d.md)(index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_exclude_collision_count](class_springbonesimulator3d.md)(index\: [int](class_int.md)) \|const\| |
| [NodePath](class_nodepath.md) | [get_exclude_collision_path](class_springbonesimulator3d.md)(index\: [int](class_int.md), collision\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_gravity](class_springbonesimulator3d.md)(index\: [int](class_int.md)) \|const\| |
| [Curve](class_curve.md) | [get_gravity_damping_curve](class_springbonesimulator3d.md)(index\: [int](class_int.md)) \|const\| |
| [Vector3](class_vector3.md) | [get_gravity_direction](class_springbonesimulator3d.md)(index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_joint_bone](class_springbonesimulator3d.md)(index\: [int](class_int.md), joint\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_joint_bone_name](class_springbonesimulator3d.md)(index\: [int](class_int.md), joint\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_joint_count](class_springbonesimulator3d.md)(index\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_joint_drag](class_springbonesimulator3d.md)(index\: [int](class_int.md), joint\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_joint_gravity](class_springbonesimulator3d.md)(index\: [int](class_int.md), joint\: [int](class_int.md)) \|const\| |
| [Vector3](class_vector3.md) | [get_joint_gravity_direction](class_springbonesimulator3d.md)(index\: [int](class_int.md), joint\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_joint_radius](class_springbonesimulator3d.md)(index\: [int](class_int.md), joint\: [int](class_int.md)) \|const\| |
| [RotationAxis](class_skeletonmodifier3d.md) | [get_joint_rotation_axis](class_springbonesimulator3d.md)(index\: [int](class_int.md), joint\: [int](class_int.md)) \|const\| |
| [Vector3](class_vector3.md) | [get_joint_rotation_axis_vector](class_springbonesimulator3d.md)(index\: [int](class_int.md), joint\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_joint_stiffness](class_springbonesimulator3d.md)(index\: [int](class_int.md), joint\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_radius](class_springbonesimulator3d.md)(index\: [int](class_int.md)) \|const\| |
| [Curve](class_curve.md) | [get_radius_damping_curve](class_springbonesimulator3d.md)(index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_root_bone](class_springbonesimulator3d.md)(index\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_root_bone_name](class_springbonesimulator3d.md)(index\: [int](class_int.md)) \|const\| |
| [RotationAxis](class_skeletonmodifier3d.md) | [get_rotation_axis](class_springbonesimulator3d.md)(index\: [int](class_int.md)) \|const\| |
| [Vector3](class_vector3.md) | [get_rotation_axis_vector](class_springbonesimulator3d.md)(index\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_stiffness](class_springbonesimulator3d.md)(index\: [int](class_int.md)) \|const\| |
| [Curve](class_curve.md) | [get_stiffness_damping_curve](class_springbonesimulator3d.md)(index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_config_individual](class_springbonesimulator3d.md)(index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_end_bone_extended](class_springbonesimulator3d.md)(index\: [int](class_int.md)) \|const\| |
| \|void\| | [reset](class_springbonesimulator3d.md)() |
| \|void\| | [set_center_bone](class_springbonesimulator3d.md)(index\: [int](class_int.md), bone\: [int](class_int.md)) |
| \|void\| | [set_center_bone_name](class_springbonesimulator3d.md)(index\: [int](class_int.md), bone_name\: [String](class_string.md)) |
| \|void\| | [set_center_from](class_springbonesimulator3d.md)(index\: [int](class_int.md), center_from\: [CenterFrom](class_springbonesimulator3d.md)) |
| \|void\| | [set_center_node](class_springbonesimulator3d.md)(index\: [int](class_int.md), node_path\: [NodePath](class_nodepath.md)) |
| \|void\| | [set_collision_count](class_springbonesimulator3d.md)(index\: [int](class_int.md), count\: [int](class_int.md)) |
| \|void\| | [set_collision_path](class_springbonesimulator3d.md)(index\: [int](class_int.md), collision\: [int](class_int.md), node_path\: [NodePath](class_nodepath.md)) |
| \|void\| | [set_drag](class_springbonesimulator3d.md)(index\: [int](class_int.md), drag\: [float](class_float.md)) |
| \|void\| | [set_drag_damping_curve](class_springbonesimulator3d.md)(index\: [int](class_int.md), curve\: [Curve](class_curve.md)) |
| \|void\| | [set_enable_all_child_collisions](class_springbonesimulator3d.md)(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [set_end_bone](class_springbonesimulator3d.md)(index\: [int](class_int.md), bone\: [int](class_int.md)) |
| \|void\| | [set_end_bone_direction](class_springbonesimulator3d.md)(index\: [int](class_int.md), bone_direction\: [BoneDirection](class_skeletonmodifier3d.md)) |
| \|void\| | [set_end_bone_length](class_springbonesimulator3d.md)(index\: [int](class_int.md), length\: [float](class_float.md)) |
| \|void\| | [set_end_bone_name](class_springbonesimulator3d.md)(index\: [int](class_int.md), bone_name\: [String](class_string.md)) |
| \|void\| | [set_exclude_collision_count](class_springbonesimulator3d.md)(index\: [int](class_int.md), count\: [int](class_int.md)) |
| \|void\| | [set_exclude_collision_path](class_springbonesimulator3d.md)(index\: [int](class_int.md), collision\: [int](class_int.md), node_path\: [NodePath](class_nodepath.md)) |
| \|void\| | [set_extend_end_bone](class_springbonesimulator3d.md)(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [set_gravity](class_springbonesimulator3d.md)(index\: [int](class_int.md), gravity\: [float](class_float.md)) |
| \|void\| | [set_gravity_damping_curve](class_springbonesimulator3d.md)(index\: [int](class_int.md), curve\: [Curve](class_curve.md)) |
| \|void\| | [set_gravity_direction](class_springbonesimulator3d.md)(index\: [int](class_int.md), gravity_direction\: [Vector3](class_vector3.md)) |
| \|void\| | [set_individual_config](class_springbonesimulator3d.md)(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [set_joint_drag](class_springbonesimulator3d.md)(index\: [int](class_int.md), joint\: [int](class_int.md), drag\: [float](class_float.md)) |
| \|void\| | [set_joint_gravity](class_springbonesimulator3d.md)(index\: [int](class_int.md), joint\: [int](class_int.md), gravity\: [float](class_float.md)) |
| \|void\| | [set_joint_gravity_direction](class_springbonesimulator3d.md)(index\: [int](class_int.md), joint\: [int](class_int.md), gravity_direction\: [Vector3](class_vector3.md)) |
| \|void\| | [set_joint_radius](class_springbonesimulator3d.md)(index\: [int](class_int.md), joint\: [int](class_int.md), radius\: [float](class_float.md)) |
| \|void\| | [set_joint_rotation_axis](class_springbonesimulator3d.md)(index\: [int](class_int.md), joint\: [int](class_int.md), axis\: [RotationAxis](class_skeletonmodifier3d.md)) |
| \|void\| | [set_joint_rotation_axis_vector](class_springbonesimulator3d.md)(index\: [int](class_int.md), joint\: [int](class_int.md), vector\: [Vector3](class_vector3.md)) |
| \|void\| | [set_joint_stiffness](class_springbonesimulator3d.md)(index\: [int](class_int.md), joint\: [int](class_int.md), stiffness\: [float](class_float.md)) |
| \|void\| | [set_radius](class_springbonesimulator3d.md)(index\: [int](class_int.md), radius\: [float](class_float.md)) |
| \|void\| | [set_radius_damping_curve](class_springbonesimulator3d.md)(index\: [int](class_int.md), curve\: [Curve](class_curve.md)) |
| \|void\| | [set_root_bone](class_springbonesimulator3d.md)(index\: [int](class_int.md), bone\: [int](class_int.md)) |
| \|void\| | [set_root_bone_name](class_springbonesimulator3d.md)(index\: [int](class_int.md), bone_name\: [String](class_string.md)) |
| \|void\| | [set_rotation_axis](class_springbonesimulator3d.md)(index\: [int](class_int.md), axis\: [RotationAxis](class_skeletonmodifier3d.md)) |
| \|void\| | [set_rotation_axis_vector](class_springbonesimulator3d.md)(index\: [int](class_int.md), vector\: [Vector3](class_vector3.md)) |
| \|void\| | [set_stiffness](class_springbonesimulator3d.md)(index\: [int](class_int.md), stiffness\: [float](class_float.md)) |
| \|void\| | [set_stiffness_damping_curve](class_springbonesimulator3d.md)(index\: [int](class_int.md), curve\: [Curve](class_curve.md)) |

----

## Enumerations

enum **CenterFrom**: [🔗](class_springbonesimulator3d.md)

[CenterFrom](class_springbonesimulator3d.md) **CENTER_FROM_WORLD_ORIGIN** = `0`

The world origin is defined as center.

[CenterFrom](class_springbonesimulator3d.md) **CENTER_FROM_NODE** = `1`

The [Node3D](class_node3d.md) specified by [set_center_node()](class_springbonesimulator3d.md) is defined as center.

If [Node3D](class_node3d.md) is not found, the parent [Skeleton3D](class_skeleton3d.md) is treated as center.

[CenterFrom](class_springbonesimulator3d.md) **CENTER_FROM_BONE** = `2`

The bone pose origin of the parent [Skeleton3D](class_skeleton3d.md) specified by [set_center_bone()](class_springbonesimulator3d.md) is defined as center.

If [Node3D](class_node3d.md) is not found, the parent [Skeleton3D](class_skeleton3d.md) is treated as center.

----

## Property Descriptions

[Vector3](class_vector3.md) **external_force** = `Vector3(0, 0, 0)` [🔗](class_springbonesimulator3d.md)

- |void| **set_external_force**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_external_force**()

The constant force that always affected bones. It is equal to the result when the parent [Skeleton3D](class_skeleton3d.md) moves at this speed in the opposite direction.

This is useful for effects such as wind and anti-gravity.

----

[bool](class_bool.md) **mutable_bone_axes** = `true` [🔗](class_springbonesimulator3d.md)

- |void| **set_mutable_bone_axes**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **are_bone_axes_mutable**()

If `true`, the solver retrieves the bone axis from the bone pose every frame.

If `false`, the solver retrieves the bone axis from the bone rest and caches it, which increases performance slightly, but position changes in the bone pose made before processing this **SpringBoneSimulator3D** are ignored.

----

[int](class_int.md) **setting_count** = `0` [🔗](class_springbonesimulator3d.md)

- |void| **set_setting_count**(value\: [int](class_int.md))
- [int](class_int.md) **get_setting_count**()

The number of settings.

----

## Method Descriptions

[bool](class_bool.md) **are_all_child_collisions_enabled**(index\: [int](class_int.md)) |const| [🔗](class_springbonesimulator3d.md)

Returns `true` if all child [SpringBoneCollision3D](class_springbonecollision3d.md)s are contained in the collision list at `index` in the settings.

----

|void| **clear_collisions**(index\: [int](class_int.md)) [🔗](class_springbonesimulator3d.md)

Clears all collisions from the collision list at `index` in the settings when [are_all_child_collisions_enabled()](class_springbonesimulator3d.md) is `false`.

----

|void| **clear_exclude_collisions**(index\: [int](class_int.md)) [🔗](class_springbonesimulator3d.md)

Clears all exclude collisions from the collision list at `index` in the settings when [are_all_child_collisions_enabled()](class_springbonesimulator3d.md) is `true`.

----

|void| **clear_settings**() [🔗](class_springbonesimulator3d.md)

Clears all settings.

----

[int](class_int.md) **get_center_bone**(index\: [int](class_int.md)) |const| [🔗](class_springbonesimulator3d.md)

Returns the center bone index of the bone chain.

----

[String](class_string.md) **get_center_bone_name**(index\: [int](class_int.md)) |const| [🔗](class_springbonesimulator3d.md)

Returns the center bone name of the bone chain.

----

[CenterFrom](class_springbonesimulator3d.md) **get_center_from**(index\: [int](class_int.md)) |const| [🔗](class_springbonesimulator3d.md)

Returns what the center originates from in the bone chain.

----

[NodePath](class_nodepath.md) **get_center_node**(index\: [int](class_int.md)) |const| [🔗](class_springbonesimulator3d.md)

Returns the center node path of the bone chain.

----

[int](class_int.md) **get_collision_count**(index\: [int](class_int.md)) |const| [🔗](class_springbonesimulator3d.md)

Returns the collision count of the bone chain's collision list when [are_all_child_collisions_enabled()](class_springbonesimulator3d.md) is `false`.

----

[NodePath](class_nodepath.md) **get_collision_path**(index\: [int](class_int.md), collision\: [int](class_int.md)) |const| [🔗](class_springbonesimulator3d.md)

Returns the node path of the [SpringBoneCollision3D](class_springbonecollision3d.md) at `collision` in the bone chain's collision list when [are_all_child_collisions_enabled()](class_springbonesimulator3d.md) is `false`.

----

[float](class_float.md) **get_drag**(index\: [int](class_int.md)) |const| [🔗](class_springbonesimulator3d.md)

Returns the drag force damping curve of the bone chain.

----

[Curve](class_curve.md) **get_drag_damping_curve**(index\: [int](class_int.md)) |const| [🔗](class_springbonesimulator3d.md)

Returns the drag force damping curve of the bone chain.

----

[int](class_int.md) **get_end_bone**(index\: [int](class_int.md)) |const| [🔗](class_springbonesimulator3d.md)

Returns the end bone index of the bone chain.

----

[BoneDirection](class_skeletonmodifier3d.md) **get_end_bone_direction**(index\: [int](class_int.md)) |const| [🔗](class_springbonesimulator3d.md)

Returns the tail direction of the end bone of the bone chain when [is_end_bone_extended()](class_springbonesimulator3d.md) is `true`.

----

[float](class_float.md) **get_end_bone_length**(index\: [int](class_int.md)) |const| [🔗](class_springbonesimulator3d.md)

Returns the end bone tail length of the bone chain when [is_end_bone_extended()](class_springbonesimulator3d.md) is `true`.

----

[String](class_string.md) **get_end_bone_name**(index\: [int](class_int.md)) |const| [🔗](class_springbonesimulator3d.md)

Returns the end bone name of the bone chain.

----

[int](class_int.md) **get_exclude_collision_count**(index\: [int](class_int.md)) |const| [🔗](class_springbonesimulator3d.md)

Returns the exclude collision count of the bone chain's exclude collision list when [are_all_child_collisions_enabled()](class_springbonesimulator3d.md) is `true`.

----

[NodePath](class_nodepath.md) **get_exclude_collision_path**(index\: [int](class_int.md), collision\: [int](class_int.md)) |const| [🔗](class_springbonesimulator3d.md)

Returns the node path of the [SpringBoneCollision3D](class_springbonecollision3d.md) at `collision` in the bone chain's exclude collision list when [are_all_child_collisions_enabled()](class_springbonesimulator3d.md) is `true`.

----

[float](class_float.md) **get_gravity**(index\: [int](class_int.md)) |const| [🔗](class_springbonesimulator3d.md)

Returns the gravity amount of the bone chain.

----

[Curve](class_curve.md) **get_gravity_damping_curve**(index\: [int](class_int.md)) |const| [🔗](class_springbonesimulator3d.md)

Returns the gravity amount damping curve of the bone chain.

----

[Vector3](class_vector3.md) **get_gravity_direction**(index\: [int](class_int.md)) |const| [🔗](class_springbonesimulator3d.md)

Returns the gravity direction of the bone chain.

----

[int](class_int.md) **get_joint_bone**(index\: [int](class_int.md), joint\: [int](class_int.md)) |const| [🔗](class_springbonesimulator3d.md)

Returns the bone index at `joint` in the bone chain's joint list.

----

[String](class_string.md) **get_joint_bone_name**(index\: [int](class_int.md), joint\: [int](class_int.md)) |const| [🔗](class_springbonesimulator3d.md)

Returns the bone name at `joint` in the bone chain's joint list.

----

[int](class_int.md) **get_joint_count**(index\: [int](class_int.md)) |const| [🔗](class_springbonesimulator3d.md)

Returns the joint count of the bone chain's joint list.

----

[float](class_float.md) **get_joint_drag**(index\: [int](class_int.md), joint\: [int](class_int.md)) |const| [🔗](class_springbonesimulator3d.md)

Returns the drag force at `joint` in the bone chain's joint list.

----

[float](class_float.md) **get_joint_gravity**(index\: [int](class_int.md), joint\: [int](class_int.md)) |const| [🔗](class_springbonesimulator3d.md)

Returns the gravity amount at `joint` in the bone chain's joint list.

----

[Vector3](class_vector3.md) **get_joint_gravity_direction**(index\: [int](class_int.md), joint\: [int](class_int.md)) |const| [🔗](class_springbonesimulator3d.md)

Returns the gravity direction at `joint` in the bone chain's joint list.

----

[float](class_float.md) **get_joint_radius**(index\: [int](class_int.md), joint\: [int](class_int.md)) |const| [🔗](class_springbonesimulator3d.md)

Returns the radius at `joint` in the bone chain's joint list.

----

[RotationAxis](class_skeletonmodifier3d.md) **get_joint_rotation_axis**(index\: [int](class_int.md), joint\: [int](class_int.md)) |const| [🔗](class_springbonesimulator3d.md)

Returns the rotation axis at `joint` in the bone chain's joint list.

----

[Vector3](class_vector3.md) **get_joint_rotation_axis_vector**(index\: [int](class_int.md), joint\: [int](class_int.md)) |const| [🔗](class_springbonesimulator3d.md)

Returns the rotation axis vector for the specified joint in the bone chain. This vector represents the axis around which the joint can rotate. It is determined based on the rotation axis set for the joint.

If [get_joint_rotation_axis()](class_springbonesimulator3d.md) is [SkeletonModifier3D.ROTATION_AXIS_ALL](class_skeletonmodifier3d.md), this method returns `Vector3(0, 0, 0)`.

----

[float](class_float.md) **get_joint_stiffness**(index\: [int](class_int.md), joint\: [int](class_int.md)) |const| [🔗](class_springbonesimulator3d.md)

Returns the stiffness force at `joint` in the bone chain's joint list.

----

[float](class_float.md) **get_radius**(index\: [int](class_int.md)) |const| [🔗](class_springbonesimulator3d.md)

Returns the joint radius of the bone chain.

----

[Curve](class_curve.md) **get_radius_damping_curve**(index\: [int](class_int.md)) |const| [🔗](class_springbonesimulator3d.md)

Returns the joint radius damping curve of the bone chain.

----

[int](class_int.md) **get_root_bone**(index\: [int](class_int.md)) |const| [🔗](class_springbonesimulator3d.md)

Returns the root bone index of the bone chain.

----

[String](class_string.md) **get_root_bone_name**(index\: [int](class_int.md)) |const| [🔗](class_springbonesimulator3d.md)

Returns the root bone name of the bone chain.

----

[RotationAxis](class_skeletonmodifier3d.md) **get_rotation_axis**(index\: [int](class_int.md)) |const| [🔗](class_springbonesimulator3d.md)

Returns the rotation axis of the bone chain.

----

[Vector3](class_vector3.md) **get_rotation_axis_vector**(index\: [int](class_int.md)) |const| [🔗](class_springbonesimulator3d.md)

Returns the rotation axis vector of the bone chain. This vector represents the axis around which the bone chain can rotate. It is determined based on the rotation axis set for the bone chain.

If [get_rotation_axis()](class_springbonesimulator3d.md) is [SkeletonModifier3D.ROTATION_AXIS_ALL](class_skeletonmodifier3d.md), this method returns `Vector3(0, 0, 0)`.

----

[float](class_float.md) **get_stiffness**(index\: [int](class_int.md)) |const| [🔗](class_springbonesimulator3d.md)

Returns the stiffness force of the bone chain.

----

[Curve](class_curve.md) **get_stiffness_damping_curve**(index\: [int](class_int.md)) |const| [🔗](class_springbonesimulator3d.md)

Returns the stiffness force damping curve of the bone chain.

----

[bool](class_bool.md) **is_config_individual**(index\: [int](class_int.md)) |const| [🔗](class_springbonesimulator3d.md)

Returns `true` if the config can be edited individually for each joint.

----

[bool](class_bool.md) **is_end_bone_extended**(index\: [int](class_int.md)) |const| [🔗](class_springbonesimulator3d.md)

Returns `true` if the end bone is extended to have a tail.

----

|void| **reset**() [🔗](class_springbonesimulator3d.md)

Resets a simulating state with respect to the current bone pose.

It is useful to prevent the simulation result getting violent. For example, calling this immediately after a call to [AnimationPlayer.play()](class_animationplayer.md) without a fading, or within the previous [SkeletonModifier3D.modification_processed](class_skeletonmodifier3d.md) signal if its condition changes significantly.

----

|void| **set_center_bone**(index\: [int](class_int.md), bone\: [int](class_int.md)) [🔗](class_springbonesimulator3d.md)

Sets the center bone index of the bone chain.

----

|void| **set_center_bone_name**(index\: [int](class_int.md), bone_name\: [String](class_string.md)) [🔗](class_springbonesimulator3d.md)

Sets the center bone name of the bone chain.

----

|void| **set_center_from**(index\: [int](class_int.md), center_from\: [CenterFrom](class_springbonesimulator3d.md)) [🔗](class_springbonesimulator3d.md)

Sets what the center originates from in the bone chain.

Bone movement is calculated based on the difference in relative distance between center and bone in the previous and next frames.

For example, if the parent [Skeleton3D](class_skeleton3d.md) is used as the center, the bones are considered to have not moved if the [Skeleton3D](class_skeleton3d.md) moves in the world.

In this case, only a change in the bone pose is considered to be a bone movement.

----

|void| **set_center_node**(index\: [int](class_int.md), node_path\: [NodePath](class_nodepath.md)) [🔗](class_springbonesimulator3d.md)

Sets the center node path of the bone chain.

----

|void| **set_collision_count**(index\: [int](class_int.md), count\: [int](class_int.md)) [🔗](class_springbonesimulator3d.md)

Sets the number of collisions in the collision list at `index` in the settings when [are_all_child_collisions_enabled()](class_springbonesimulator3d.md) is `false`.

----

|void| **set_collision_path**(index\: [int](class_int.md), collision\: [int](class_int.md), node_path\: [NodePath](class_nodepath.md)) [🔗](class_springbonesimulator3d.md)

Sets the node path of the [SpringBoneCollision3D](class_springbonecollision3d.md) at `collision` in the bone chain's collision list when [are_all_child_collisions_enabled()](class_springbonesimulator3d.md) is `false`.

----

|void| **set_drag**(index\: [int](class_int.md), drag\: [float](class_float.md)) [🔗](class_springbonesimulator3d.md)

Sets the drag force of the bone chain. The greater the value, the more suppressed the wiggling.

The value is scaled by [set_drag_damping_curve()](class_springbonesimulator3d.md) and cached in each joint setting in the joint list.

----

|void| **set_drag_damping_curve**(index\: [int](class_int.md), curve\: [Curve](class_curve.md)) [🔗](class_springbonesimulator3d.md)

Sets the drag force damping curve of the bone chain.

----

|void| **set_enable_all_child_collisions**(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) [🔗](class_springbonesimulator3d.md)

If `enabled` is `true`, all child [SpringBoneCollision3D](class_springbonecollision3d.md)s are colliding and [set_exclude_collision_path()](class_springbonesimulator3d.md) is enabled as an exclusion list at `index` in the settings.

If `enabled` is `false`, you need to manually register all valid collisions with [set_collision_path()](class_springbonesimulator3d.md).

----

|void| **set_end_bone**(index\: [int](class_int.md), bone\: [int](class_int.md)) [🔗](class_springbonesimulator3d.md)

Sets the end bone index of the bone chain.

----

|void| **set_end_bone_direction**(index\: [int](class_int.md), bone_direction\: [BoneDirection](class_skeletonmodifier3d.md)) [🔗](class_springbonesimulator3d.md)

Sets the end bone tail direction of the bone chain when [is_end_bone_extended()](class_springbonesimulator3d.md) is `true`.

----

|void| **set_end_bone_length**(index\: [int](class_int.md), length\: [float](class_float.md)) [🔗](class_springbonesimulator3d.md)

Sets the end bone tail length of the bone chain when [is_end_bone_extended()](class_springbonesimulator3d.md) is `true`.

----

|void| **set_end_bone_name**(index\: [int](class_int.md), bone_name\: [String](class_string.md)) [🔗](class_springbonesimulator3d.md)

Sets the end bone name of the bone chain.

**Note:** End bone must be the root bone or a child of the root bone. If they are the same, the tail must be extended by [set_extend_end_bone()](class_springbonesimulator3d.md) to jiggle the bone.

----

|void| **set_exclude_collision_count**(index\: [int](class_int.md), count\: [int](class_int.md)) [🔗](class_springbonesimulator3d.md)

Sets the number of exclude collisions in the exclude collision list at `index` in the settings when [are_all_child_collisions_enabled()](class_springbonesimulator3d.md) is `true`.

----

|void| **set_exclude_collision_path**(index\: [int](class_int.md), collision\: [int](class_int.md), node_path\: [NodePath](class_nodepath.md)) [🔗](class_springbonesimulator3d.md)

Sets the node path of the [SpringBoneCollision3D](class_springbonecollision3d.md) at `collision` in the bone chain's exclude collision list when [are_all_child_collisions_enabled()](class_springbonesimulator3d.md) is `true`.

----

|void| **set_extend_end_bone**(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) [🔗](class_springbonesimulator3d.md)

If `enabled` is `true`, the end bone is extended to have a tail.

The extended tail config is allocated to the last element in the joint list. In other words, if you set `enabled` to `false`, the config of the last element in the joint list has no effect in the simulated result.

----

|void| **set_gravity**(index\: [int](class_int.md), gravity\: [float](class_float.md)) [🔗](class_springbonesimulator3d.md)

Sets the gravity amount of the bone chain. This value is not an acceleration, but a constant velocity of movement in [set_gravity_direction()](class_springbonesimulator3d.md).

If `gravity` is not `0`, the modified pose will not return to the original pose since it is always affected by gravity.

The value is scaled by [set_gravity_damping_curve()](class_springbonesimulator3d.md) and cached in each joint setting in the joint list.

----

|void| **set_gravity_damping_curve**(index\: [int](class_int.md), curve\: [Curve](class_curve.md)) [🔗](class_springbonesimulator3d.md)

Sets the gravity amount damping curve of the bone chain.

----

|void| **set_gravity_direction**(index\: [int](class_int.md), gravity_direction\: [Vector3](class_vector3.md)) [🔗](class_springbonesimulator3d.md)

Sets the gravity direction of the bone chain. This value is internally normalized and then multiplied by [set_gravity()](class_springbonesimulator3d.md).

The value is cached in each joint setting in the joint list.

----

|void| **set_individual_config**(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) [🔗](class_springbonesimulator3d.md)

If `enabled` is `true`, the config can be edited individually for each joint.

----

|void| **set_joint_drag**(index\: [int](class_int.md), joint\: [int](class_int.md), drag\: [float](class_float.md)) [🔗](class_springbonesimulator3d.md)

Sets the drag force at `joint` in the bone chain's joint list when [is_config_individual()](class_springbonesimulator3d.md) is `true`.

----

|void| **set_joint_gravity**(index\: [int](class_int.md), joint\: [int](class_int.md), gravity\: [float](class_float.md)) [🔗](class_springbonesimulator3d.md)

Sets the gravity amount at `joint` in the bone chain's joint list when [is_config_individual()](class_springbonesimulator3d.md) is `true`.

----

|void| **set_joint_gravity_direction**(index\: [int](class_int.md), joint\: [int](class_int.md), gravity_direction\: [Vector3](class_vector3.md)) [🔗](class_springbonesimulator3d.md)

Sets the gravity direction at `joint` in the bone chain's joint list when [is_config_individual()](class_springbonesimulator3d.md) is `true`.

----

|void| **set_joint_radius**(index\: [int](class_int.md), joint\: [int](class_int.md), radius\: [float](class_float.md)) [🔗](class_springbonesimulator3d.md)

Sets the joint radius at `joint` in the bone chain's joint list when [is_config_individual()](class_springbonesimulator3d.md) is `true`.

----

|void| **set_joint_rotation_axis**(index\: [int](class_int.md), joint\: [int](class_int.md), axis\: [RotationAxis](class_skeletonmodifier3d.md)) [🔗](class_springbonesimulator3d.md)

Sets the rotation axis at `joint` in the bone chain's joint list when [is_config_individual()](class_springbonesimulator3d.md) is `true`.

The axes are based on the reference pose's space, if `axis` is [SkeletonModifier3D.ROTATION_AXIS_CUSTOM](class_skeletonmodifier3d.md), you can specify any axis.

In here, the reference pose is the bone pose immediately before the simulation.

**Note:** The rotation axis and the forward vector shouldn't be colinear to avoid unintended rotation since **SpringBoneSimulator3D** does not factor in twisting forces.

----

|void| **set_joint_rotation_axis_vector**(index\: [int](class_int.md), joint\: [int](class_int.md), vector\: [Vector3](class_vector3.md)) [🔗](class_springbonesimulator3d.md)

Sets the rotation axis vector for the specified joint in the bone chain.

This vector is normalized by an internal process and represents the axis around which the bone chain can rotate.

If the vector length is `0`, it is considered synonymous with [SkeletonModifier3D.ROTATION_AXIS_ALL](class_skeletonmodifier3d.md).

----

|void| **set_joint_stiffness**(index\: [int](class_int.md), joint\: [int](class_int.md), stiffness\: [float](class_float.md)) [🔗](class_springbonesimulator3d.md)

Sets the stiffness force at `joint` in the bone chain's joint list when [is_config_individual()](class_springbonesimulator3d.md) is `true`.

----

|void| **set_radius**(index\: [int](class_int.md), radius\: [float](class_float.md)) [🔗](class_springbonesimulator3d.md)

Sets the joint radius of the bone chain. It is used to move and slide with the [SpringBoneCollision3D](class_springbonecollision3d.md) in the collision list.

The value is scaled by [set_radius_damping_curve()](class_springbonesimulator3d.md) and cached in each joint setting in the joint list.

----

|void| **set_radius_damping_curve**(index\: [int](class_int.md), curve\: [Curve](class_curve.md)) [🔗](class_springbonesimulator3d.md)

Sets the joint radius damping curve of the bone chain.

----

|void| **set_root_bone**(index\: [int](class_int.md), bone\: [int](class_int.md)) [🔗](class_springbonesimulator3d.md)

Sets the root bone index of the bone chain.

----

|void| **set_root_bone_name**(index\: [int](class_int.md), bone_name\: [String](class_string.md)) [🔗](class_springbonesimulator3d.md)

Sets the root bone name of the bone chain.

----

|void| **set_rotation_axis**(index\: [int](class_int.md), axis\: [RotationAxis](class_skeletonmodifier3d.md)) [🔗](class_springbonesimulator3d.md)

Sets the rotation axis of the bone chain. If set to a specific axis, it acts like a hinge joint. The value is cached in each joint setting in the joint list.

The axes are based on the reference pose's space, if `axis` is [SkeletonModifier3D.ROTATION_AXIS_CUSTOM](class_skeletonmodifier3d.md), you can specify any axis.

In here, the reference pose is the bone pose immediately before the simulation.

**Note:** The rotation axis vector and the forward vector shouldn't be colinear to avoid unintended rotation since **SpringBoneSimulator3D** does not factor in twisting forces.

----

|void| **set_rotation_axis_vector**(index\: [int](class_int.md), vector\: [Vector3](class_vector3.md)) [🔗](class_springbonesimulator3d.md)

Sets the rotation axis vector of the bone chain. The value is cached in each joint setting in the joint list.

This vector is normalized by an internal process and represents the axis around which the bone chain can rotate.

If the vector length is `0`, it is considered synonymous with [SkeletonModifier3D.ROTATION_AXIS_ALL](class_skeletonmodifier3d.md).

----

|void| **set_stiffness**(index\: [int](class_int.md), stiffness\: [float](class_float.md)) [🔗](class_springbonesimulator3d.md)

Sets the stiffness force of the bone chain. The greater the value, the faster it recovers to its initial pose.

If `stiffness` is `0`, the modified pose will not return to the original pose.

The value is scaled by [set_stiffness_damping_curve()](class_springbonesimulator3d.md) and cached in each joint setting in the joint list.

----

|void| **set_stiffness_damping_curve**(index\: [int](class_int.md), curve\: [Curve](class_curve.md)) [🔗](class_springbonesimulator3d.md)

Sets the stiffness force damping curve of the bone chain.
