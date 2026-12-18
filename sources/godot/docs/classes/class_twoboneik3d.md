---
title: "TwoBoneIK3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_twoboneik3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_twoboneik3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_twoboneik3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 779eedcf94d14b04e0bf443466ccff5db1829219deebbda24bed94424eca6b7f
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# TwoBoneIK3D

**Inherits:** [IKModifier3D](class_ikmodifier3d.md) **<** [SkeletonModifier3D](class_skeletonmodifier3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Rotation based intersection of two circles inverse kinematics solver.

## Description

This [IKModifier3D](class_ikmodifier3d.md) requires a pole target. It provides deterministic results by constructing a plane from each joint and pole target and finding the intersection of two circles (disks in 3D).

This IK can handle twist by setting the pole direction. If there are more than one bone between each set bone, their rotations are ignored, and the straight line connecting the root-middle and middle-end joints are treated as virtual bones.

**Note:** All the methods in this class take an `index` parameter. This parameter specifies which setting list entry to return if the IK has multiple entries (e.g. `settings/<index>/root_bone_name`).

## Properties

| [int](class_int.md) | [setting_count](class_twoboneik3d.md) | `0` |
| --- | --- | --- |

## Methods

| [int](class_int.md) | [get_end_bone](class_twoboneik3d.md)(index\: [int](class_int.md)) \|const\| |
| --- | --- |
| [BoneDirection](class_skeletonmodifier3d.md) | [get_end_bone_direction](class_twoboneik3d.md)(index\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_end_bone_length](class_twoboneik3d.md)(index\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_end_bone_name](class_twoboneik3d.md)(index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_middle_bone](class_twoboneik3d.md)(index\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_middle_bone_name](class_twoboneik3d.md)(index\: [int](class_int.md)) \|const\| |
| [SecondaryDirection](class_skeletonmodifier3d.md) | [get_pole_direction](class_twoboneik3d.md)(index\: [int](class_int.md)) \|const\| |
| [Vector3](class_vector3.md) | [get_pole_direction_vector](class_twoboneik3d.md)(index\: [int](class_int.md)) \|const\| |
| [NodePath](class_nodepath.md) | [get_pole_node](class_twoboneik3d.md)(index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_root_bone](class_twoboneik3d.md)(index\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_root_bone_name](class_twoboneik3d.md)(index\: [int](class_int.md)) \|const\| |
| [NodePath](class_nodepath.md) | [get_target_node](class_twoboneik3d.md)(index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_end_bone_extended](class_twoboneik3d.md)(index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_using_virtual_end](class_twoboneik3d.md)(index\: [int](class_int.md)) \|const\| |
| \|void\| | [set_end_bone](class_twoboneik3d.md)(index\: [int](class_int.md), bone\: [int](class_int.md)) |
| \|void\| | [set_end_bone_direction](class_twoboneik3d.md)(index\: [int](class_int.md), bone_direction\: [BoneDirection](class_skeletonmodifier3d.md)) |
| \|void\| | [set_end_bone_length](class_twoboneik3d.md)(index\: [int](class_int.md), length\: [float](class_float.md)) |
| \|void\| | [set_end_bone_name](class_twoboneik3d.md)(index\: [int](class_int.md), bone_name\: [String](class_string.md)) |
| \|void\| | [set_extend_end_bone](class_twoboneik3d.md)(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [set_middle_bone](class_twoboneik3d.md)(index\: [int](class_int.md), bone\: [int](class_int.md)) |
| \|void\| | [set_middle_bone_name](class_twoboneik3d.md)(index\: [int](class_int.md), bone_name\: [String](class_string.md)) |
| \|void\| | [set_pole_direction](class_twoboneik3d.md)(index\: [int](class_int.md), direction\: [SecondaryDirection](class_skeletonmodifier3d.md)) |
| \|void\| | [set_pole_direction_vector](class_twoboneik3d.md)(index\: [int](class_int.md), vector\: [Vector3](class_vector3.md)) |
| \|void\| | [set_pole_node](class_twoboneik3d.md)(index\: [int](class_int.md), pole_node\: [NodePath](class_nodepath.md)) |
| \|void\| | [set_root_bone](class_twoboneik3d.md)(index\: [int](class_int.md), bone\: [int](class_int.md)) |
| \|void\| | [set_root_bone_name](class_twoboneik3d.md)(index\: [int](class_int.md), bone_name\: [String](class_string.md)) |
| \|void\| | [set_target_node](class_twoboneik3d.md)(index\: [int](class_int.md), target_node\: [NodePath](class_nodepath.md)) |
| \|void\| | [set_use_virtual_end](class_twoboneik3d.md)(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) |

----

## Property Descriptions

[int](class_int.md) **setting_count** = `0` [🔗](class_twoboneik3d.md)

- |void| **set_setting_count**(value\: [int](class_int.md))
- [int](class_int.md) **get_setting_count**()

The number of settings.

----

## Method Descriptions

[int](class_int.md) **get_end_bone**(index\: [int](class_int.md)) |const| [🔗](class_twoboneik3d.md)

Returns the end bone index.

----

[BoneDirection](class_skeletonmodifier3d.md) **get_end_bone_direction**(index\: [int](class_int.md)) |const| [🔗](class_twoboneik3d.md)

Returns the end bone's tail direction when [is_end_bone_extended()](class_twoboneik3d.md) is `true`.

----

[float](class_float.md) **get_end_bone_length**(index\: [int](class_int.md)) |const| [🔗](class_twoboneik3d.md)

Returns the end bone tail length of the bone chain when [is_end_bone_extended()](class_twoboneik3d.md) is `true`.

----

[String](class_string.md) **get_end_bone_name**(index\: [int](class_int.md)) |const| [🔗](class_twoboneik3d.md)

Returns the end bone name.

----

[int](class_int.md) **get_middle_bone**(index\: [int](class_int.md)) |const| [🔗](class_twoboneik3d.md)

Returns the middle bone index.

----

[String](class_string.md) **get_middle_bone_name**(index\: [int](class_int.md)) |const| [🔗](class_twoboneik3d.md)

Returns the middle bone name.

----

[SecondaryDirection](class_skeletonmodifier3d.md) **get_pole_direction**(index\: [int](class_int.md)) |const| [🔗](class_twoboneik3d.md)

Returns the pole direction.

----

[Vector3](class_vector3.md) **get_pole_direction_vector**(index\: [int](class_int.md)) |const| [🔗](class_twoboneik3d.md)

Returns the pole direction vector.

If [get_pole_direction()](class_twoboneik3d.md) is [SkeletonModifier3D.SECONDARY_DIRECTION_NONE](class_skeletonmodifier3d.md), this method returns `Vector3(0, 0, 0)`.

----

[NodePath](class_nodepath.md) **get_pole_node**(index\: [int](class_int.md)) |const| [🔗](class_twoboneik3d.md)

Returns the pole target node that constructs a plane which the joints are all on and the pole is trying to direct.

----

[int](class_int.md) **get_root_bone**(index\: [int](class_int.md)) |const| [🔗](class_twoboneik3d.md)

Returns the root bone index.

----

[String](class_string.md) **get_root_bone_name**(index\: [int](class_int.md)) |const| [🔗](class_twoboneik3d.md)

Returns the root bone name.

----

[NodePath](class_nodepath.md) **get_target_node**(index\: [int](class_int.md)) |const| [🔗](class_twoboneik3d.md)

Returns the target node that the end bone is trying to reach.

----

[bool](class_bool.md) **is_end_bone_extended**(index\: [int](class_int.md)) |const| [🔗](class_twoboneik3d.md)

Returns `true` if the end bone is extended to have a tail.

----

[bool](class_bool.md) **is_using_virtual_end**(index\: [int](class_int.md)) |const| [🔗](class_twoboneik3d.md)

Returns `true` if the end bone is extended from the middle bone as a virtual bone.

----

|void| **set_end_bone**(index\: [int](class_int.md), bone\: [int](class_int.md)) [🔗](class_twoboneik3d.md)

Sets the end bone index.

----

|void| **set_end_bone_direction**(index\: [int](class_int.md), bone_direction\: [BoneDirection](class_skeletonmodifier3d.md)) [🔗](class_twoboneik3d.md)

Sets the end bone tail direction when [is_end_bone_extended()](class_twoboneik3d.md) is `true`.

----

|void| **set_end_bone_length**(index\: [int](class_int.md), length\: [float](class_float.md)) [🔗](class_twoboneik3d.md)

Sets the end bone tail length when [is_end_bone_extended()](class_twoboneik3d.md) is `true`.

----

|void| **set_end_bone_name**(index\: [int](class_int.md), bone_name\: [String](class_string.md)) [🔗](class_twoboneik3d.md)

Sets the end bone name.

**Note:** The end bone must be a child of the middle bone.

----

|void| **set_extend_end_bone**(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) [🔗](class_twoboneik3d.md)

If `enabled` is `true`, the end bone is extended to have a tail.

----

|void| **set_middle_bone**(index\: [int](class_int.md), bone\: [int](class_int.md)) [🔗](class_twoboneik3d.md)

Sets the middle bone index.

----

|void| **set_middle_bone_name**(index\: [int](class_int.md), bone_name\: [String](class_string.md)) [🔗](class_twoboneik3d.md)

Sets the middle bone name.

**Note:** The middle bone must be a child of the root bone.

----

|void| **set_pole_direction**(index\: [int](class_int.md), direction\: [SecondaryDirection](class_skeletonmodifier3d.md)) [🔗](class_twoboneik3d.md)

Sets the pole direction.

The pole is on the middle bone and will direct to the pole target.

The rotation axis is a vector that is orthogonal to this and the forward vector.

**Note:** The pole direction and the forward vector shouldn't be colinear to avoid unintended rotation.

----

|void| **set_pole_direction_vector**(index\: [int](class_int.md), vector\: [Vector3](class_vector3.md)) [🔗](class_twoboneik3d.md)

Sets the pole direction vector.

This vector is normalized by an internal process.

If the vector length is `0`, it is considered synonymous with [SkeletonModifier3D.SECONDARY_DIRECTION_NONE](class_skeletonmodifier3d.md).

----

|void| **set_pole_node**(index\: [int](class_int.md), pole_node\: [NodePath](class_nodepath.md)) [🔗](class_twoboneik3d.md)

Sets the pole target node that constructs a plane which the joints are all on and the pole is trying to direct.

----

|void| **set_root_bone**(index\: [int](class_int.md), bone\: [int](class_int.md)) [🔗](class_twoboneik3d.md)

Sets the root bone index.

----

|void| **set_root_bone_name**(index\: [int](class_int.md), bone_name\: [String](class_string.md)) [🔗](class_twoboneik3d.md)

Sets the root bone name.

----

|void| **set_target_node**(index\: [int](class_int.md), target_node\: [NodePath](class_nodepath.md)) [🔗](class_twoboneik3d.md)

Sets the target node that the end bone is trying to reach.

----

|void| **set_use_virtual_end**(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) [🔗](class_twoboneik3d.md)

If `enabled` is `true`, the end bone is extended from the middle bone as a virtual bone.
