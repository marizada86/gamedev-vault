---
title: "BoneConstraint3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_boneconstraint3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_boneconstraint3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_boneconstraint3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ccb46cd81fc1be5f8799ccc7307be1899d11307468022d59ec25fb95ccf4f5f1
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# BoneConstraint3D

**Inherits:** [SkeletonModifier3D](class_skeletonmodifier3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [AimModifier3D](class_aimmodifier3d.md), [ConvertTransformModifier3D](class_converttransformmodifier3d.md), [CopyTransformModifier3D](class_copytransformmodifier3d.md)

A node that may modify Skeleton3D's bone with associating the two bones.

## Description

Base class of [SkeletonModifier3D](class_skeletonmodifier3d.md) that modifies the bone set in [set_apply_bone()](class_boneconstraint3d.md) based on the transform of the bone retrieved by [get_reference_bone()](class_boneconstraint3d.md).

**Note:** Most methods in this class take an `index` parameter. This parameter specifies which setting list entry to return if the IK has multiple entries (e.g. `settings/<index>/amount`).

## Methods

| \|void\| | [clear_setting](class_boneconstraint3d.md)() |
| --- | --- |
| [float](class_float.md) | [get_amount](class_boneconstraint3d.md)(index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_apply_bone](class_boneconstraint3d.md)(index\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_apply_bone_name](class_boneconstraint3d.md)(index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_reference_bone](class_boneconstraint3d.md)(index\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_reference_bone_name](class_boneconstraint3d.md)(index\: [int](class_int.md)) \|const\| |
| [NodePath](class_nodepath.md) | [get_reference_node](class_boneconstraint3d.md)(index\: [int](class_int.md)) \|const\| |
| [ReferenceType](class_boneconstraint3d.md) | [get_reference_type](class_boneconstraint3d.md)(index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_setting_count](class_boneconstraint3d.md)() \|const\| |
| \|void\| | [set_amount](class_boneconstraint3d.md)(index\: [int](class_int.md), amount\: [float](class_float.md)) |
| \|void\| | [set_apply_bone](class_boneconstraint3d.md)(index\: [int](class_int.md), bone\: [int](class_int.md)) |
| \|void\| | [set_apply_bone_name](class_boneconstraint3d.md)(index\: [int](class_int.md), bone_name\: [String](class_string.md)) |
| \|void\| | [set_reference_bone](class_boneconstraint3d.md)(index\: [int](class_int.md), bone\: [int](class_int.md)) |
| \|void\| | [set_reference_bone_name](class_boneconstraint3d.md)(index\: [int](class_int.md), bone_name\: [String](class_string.md)) |
| \|void\| | [set_reference_node](class_boneconstraint3d.md)(index\: [int](class_int.md), node\: [NodePath](class_nodepath.md)) |
| \|void\| | [set_reference_type](class_boneconstraint3d.md)(index\: [int](class_int.md), type\: [ReferenceType](class_boneconstraint3d.md)) |
| \|void\| | [set_setting_count](class_boneconstraint3d.md)(count\: [int](class_int.md)) |

----

## Enumerations

enum **ReferenceType**: [🔗](class_boneconstraint3d.md)

[ReferenceType](class_boneconstraint3d.md) **REFERENCE_TYPE_BONE** = `0`

The reference target is a bone. In this case, the reference target space is local space.

[ReferenceType](class_boneconstraint3d.md) **REFERENCE_TYPE_NODE** = `1`

The reference target is a [Node3D](class_node3d.md). In this case, the reference target space is model space.

In other words, the reference target's coordinates are treated as if it was placed directly under the [Skeleton3D](class_skeleton3d.md) parent of the **BoneConstraint3D**.

----

## Method Descriptions

|void| **clear_setting**() [🔗](class_boneconstraint3d.md)

Clear all settings.

----

[float](class_float.md) **get_amount**(index\: [int](class_int.md)) |const| [🔗](class_boneconstraint3d.md)

Returns the apply amount of the setting at `index`.

----

[int](class_int.md) **get_apply_bone**(index\: [int](class_int.md)) |const| [🔗](class_boneconstraint3d.md)

Returns the apply bone of the setting at `index`. This bone will be modified.

----

[String](class_string.md) **get_apply_bone_name**(index\: [int](class_int.md)) |const| [🔗](class_boneconstraint3d.md)

Returns the apply bone name of the setting at `index`. This bone will be modified.

----

[int](class_int.md) **get_reference_bone**(index\: [int](class_int.md)) |const| [🔗](class_boneconstraint3d.md)

Returns the reference bone of the setting at `index`.

This bone will be only referenced and not modified by this modifier.

----

[String](class_string.md) **get_reference_bone_name**(index\: [int](class_int.md)) |const| [🔗](class_boneconstraint3d.md)

Returns the reference bone name of the setting at `index`.

This bone will be only referenced and not modified by this modifier.

----

[NodePath](class_nodepath.md) **get_reference_node**(index\: [int](class_int.md)) |const| [🔗](class_boneconstraint3d.md)

Returns the reference node path of the setting at `index`.

This node will only be referenced and not modified by this modifier.

----

[ReferenceType](class_boneconstraint3d.md) **get_reference_type**(index\: [int](class_int.md)) |const| [🔗](class_boneconstraint3d.md)

Returns the reference target type of the setting at `index`. See also [ReferenceType](class_boneconstraint3d.md).

----

[int](class_int.md) **get_setting_count**() |const| [🔗](class_boneconstraint3d.md)

Returns the number of settings in the modifier.

----

|void| **set_amount**(index\: [int](class_int.md), amount\: [float](class_float.md)) [🔗](class_boneconstraint3d.md)

Sets the apply amount of the setting at `index` to `amount`.

----

|void| **set_apply_bone**(index\: [int](class_int.md), bone\: [int](class_int.md)) [🔗](class_boneconstraint3d.md)

Sets the apply bone of the setting at `index` to `bone`. This bone will be modified.

----

|void| **set_apply_bone_name**(index\: [int](class_int.md), bone_name\: [String](class_string.md)) [🔗](class_boneconstraint3d.md)

Sets the apply bone of the setting at `index` to `bone_name`. This bone will be modified.

----

|void| **set_reference_bone**(index\: [int](class_int.md), bone\: [int](class_int.md)) [🔗](class_boneconstraint3d.md)

Sets the reference bone of the setting at `index` to `bone`.

This bone will only be referenced and not modified by this modifier.

----

|void| **set_reference_bone_name**(index\: [int](class_int.md), bone_name\: [String](class_string.md)) [🔗](class_boneconstraint3d.md)

Sets the reference bone of the setting at `index` to `bone_name`.

This bone will only be referenced and not modified by this modifier.

----

|void| **set_reference_node**(index\: [int](class_int.md), node\: [NodePath](class_nodepath.md)) [🔗](class_boneconstraint3d.md)

Sets the reference node path of the setting at `index` to `node`.

This node will only be referenced and not modified by this modifier.

----

|void| **set_reference_type**(index\: [int](class_int.md), type\: [ReferenceType](class_boneconstraint3d.md)) [🔗](class_boneconstraint3d.md)

Sets the reference target type of the setting at `index` to `type`. See also [ReferenceType](class_boneconstraint3d.md).

----

|void| **set_setting_count**(count\: [int](class_int.md)) [🔗](class_boneconstraint3d.md)

Sets the number of settings in the modifier.
