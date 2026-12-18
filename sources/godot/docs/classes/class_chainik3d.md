---
title: "ChainIK3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_chainik3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_chainik3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_chainik3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 68c7425ac8988f026ba39f985c887121087e757bb926d752cc73624269a724c1
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ChainIK3D

**Inherits:** [IKModifier3D](class_ikmodifier3d.md) **<** [SkeletonModifier3D](class_skeletonmodifier3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [IterateIK3D](class_iterateik3d.md), [SplineIK3D](class_splineik3d.md)

A [SkeletonModifier3D](class_skeletonmodifier3d.md) to apply inverse kinematics to bone chains containing an arbitrary number of bones.

## Description

Base class of [SkeletonModifier3D](class_skeletonmodifier3d.md) that automatically generates a joint list from the bones between the root bone and the end bone.

**Note:** All the methods in this class take an `index` parameter. This parameter specifies which setting list entry to return if the IK has multiple entries (e.g. `settings/<index>/root_bone_name`).

## Methods

| [int](class_int.md) | [get_end_bone](class_chainik3d.md)(index\: [int](class_int.md)) \|const\| |
| --- | --- |
| [BoneDirection](class_skeletonmodifier3d.md) | [get_end_bone_direction](class_chainik3d.md)(index\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_end_bone_length](class_chainik3d.md)(index\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_end_bone_name](class_chainik3d.md)(index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_joint_bone](class_chainik3d.md)(index\: [int](class_int.md), joint\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_joint_bone_name](class_chainik3d.md)(index\: [int](class_int.md), joint\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_joint_count](class_chainik3d.md)(index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_root_bone](class_chainik3d.md)(index\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_root_bone_name](class_chainik3d.md)(index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_end_bone_extended](class_chainik3d.md)(index\: [int](class_int.md)) \|const\| |
| \|void\| | [set_end_bone](class_chainik3d.md)(index\: [int](class_int.md), bone\: [int](class_int.md)) |
| \|void\| | [set_end_bone_direction](class_chainik3d.md)(index\: [int](class_int.md), bone_direction\: [BoneDirection](class_skeletonmodifier3d.md)) |
| \|void\| | [set_end_bone_length](class_chainik3d.md)(index\: [int](class_int.md), length\: [float](class_float.md)) |
| \|void\| | [set_end_bone_name](class_chainik3d.md)(index\: [int](class_int.md), bone_name\: [String](class_string.md)) |
| \|void\| | [set_extend_end_bone](class_chainik3d.md)(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [set_root_bone](class_chainik3d.md)(index\: [int](class_int.md), bone\: [int](class_int.md)) |
| \|void\| | [set_root_bone_name](class_chainik3d.md)(index\: [int](class_int.md), bone_name\: [String](class_string.md)) |

----

## Method Descriptions

[int](class_int.md) **get_end_bone**(index\: [int](class_int.md)) |const| [🔗](class_chainik3d.md)

Returns the end bone index of the bone chain.

----

[BoneDirection](class_skeletonmodifier3d.md) **get_end_bone_direction**(index\: [int](class_int.md)) |const| [🔗](class_chainik3d.md)

Returns the tail direction of the end bone of the bone chain when [is_end_bone_extended()](class_chainik3d.md) is `true`.

----

[float](class_float.md) **get_end_bone_length**(index\: [int](class_int.md)) |const| [🔗](class_chainik3d.md)

Returns the end bone tail length of the bone chain when [is_end_bone_extended()](class_chainik3d.md) is `true`.

----

[String](class_string.md) **get_end_bone_name**(index\: [int](class_int.md)) |const| [🔗](class_chainik3d.md)

Returns the end bone name of the bone chain.

----

[int](class_int.md) **get_joint_bone**(index\: [int](class_int.md), joint\: [int](class_int.md)) |const| [🔗](class_chainik3d.md)

Returns the bone index at `joint` in the bone chain's joint list.

----

[String](class_string.md) **get_joint_bone_name**(index\: [int](class_int.md), joint\: [int](class_int.md)) |const| [🔗](class_chainik3d.md)

Returns the bone name at `joint` in the bone chain's joint list.

----

[int](class_int.md) **get_joint_count**(index\: [int](class_int.md)) |const| [🔗](class_chainik3d.md)

Returns the joint count of the bone chain's joint list.

----

[int](class_int.md) **get_root_bone**(index\: [int](class_int.md)) |const| [🔗](class_chainik3d.md)

Returns the root bone index of the bone chain.

----

[String](class_string.md) **get_root_bone_name**(index\: [int](class_int.md)) |const| [🔗](class_chainik3d.md)

Returns the root bone name of the bone chain.

----

[bool](class_bool.md) **is_end_bone_extended**(index\: [int](class_int.md)) |const| [🔗](class_chainik3d.md)

Returns `true` if the end bone is extended to have a tail.

----

|void| **set_end_bone**(index\: [int](class_int.md), bone\: [int](class_int.md)) [🔗](class_chainik3d.md)

Sets the end bone index of the bone chain.

----

|void| **set_end_bone_direction**(index\: [int](class_int.md), bone_direction\: [BoneDirection](class_skeletonmodifier3d.md)) [🔗](class_chainik3d.md)

Sets the end bone tail direction of the bone chain when [is_end_bone_extended()](class_chainik3d.md) is `true`.

----

|void| **set_end_bone_length**(index\: [int](class_int.md), length\: [float](class_float.md)) [🔗](class_chainik3d.md)

Sets the end bone tail length of the bone chain when [is_end_bone_extended()](class_chainik3d.md) is `true`.

----

|void| **set_end_bone_name**(index\: [int](class_int.md), bone_name\: [String](class_string.md)) [🔗](class_chainik3d.md)

Sets the end bone name of the bone chain.

**Note:** The end bone must be the root bone or a child of the root bone. If they are the same, the tail must be extended by [set_extend_end_bone()](class_chainik3d.md) to modify the bone.

----

|void| **set_extend_end_bone**(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) [🔗](class_chainik3d.md)

If `enabled` is `true`, the end bone is extended to have a tail.

The extended tail config is allocated to the last element in the joint list. In other words, if you set `enabled` to `false`, the config of the last element in the joint list has no effect in the simulated result.

----

|void| **set_root_bone**(index\: [int](class_int.md), bone\: [int](class_int.md)) [🔗](class_chainik3d.md)

Sets the root bone index of the bone chain.

----

|void| **set_root_bone_name**(index\: [int](class_int.md), bone_name\: [String](class_string.md)) [🔗](class_chainik3d.md)

Sets the root bone name of the bone chain.
