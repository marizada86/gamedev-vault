---
title: "LimitAngularVelocityModifier3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_limitangularvelocitymodifier3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_limitangularvelocitymodifier3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_limitangularvelocitymodifier3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1c39ae02b4fbd6ae2e2897485d251eb00b4388aa88dbe44ee76ad20d548058c1
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# LimitAngularVelocityModifier3D

**Inherits:** [SkeletonModifier3D](class_skeletonmodifier3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Limit bone rotation angular velocity.

## Description

This modifier limits bone rotation angular velocity by comparing poses between previous and current frame.

You can add bone chains by specifying their root and end bones, then add the bones between them to a list. Modifier processes either that list or the bones excluding those in the list depending on the option [exclude](class_limitangularvelocitymodifier3d.md).

**Note:** Most methods in this class take an `index` parameter. This parameter specifies which setting list entry to return if the IK has multiple entries (e.g. `settings/<index>/root_bone_name`).

## Properties

| [int](class_int.md) | [chain_count](class_limitangularvelocitymodifier3d.md) | `0` |
| --- | --- | --- |
| [bool](class_bool.md) | [exclude](class_limitangularvelocitymodifier3d.md) | `false` |
| [int](class_int.md) | [joint_count](class_limitangularvelocitymodifier3d.md) | `0` |
| [float](class_float.md) | [max_angular_velocity](class_limitangularvelocitymodifier3d.md) | `6.2831855` |

## Methods

| \|void\| | [clear_chains](class_limitangularvelocitymodifier3d.md)() |
| --- | --- |
| [int](class_int.md) | [get_end_bone](class_limitangularvelocitymodifier3d.md)(index\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_end_bone_name](class_limitangularvelocitymodifier3d.md)(index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_root_bone](class_limitangularvelocitymodifier3d.md)(index\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_root_bone_name](class_limitangularvelocitymodifier3d.md)(index\: [int](class_int.md)) \|const\| |
| \|void\| | [reset](class_limitangularvelocitymodifier3d.md)() |
| \|void\| | [set_end_bone](class_limitangularvelocitymodifier3d.md)(index\: [int](class_int.md), bone\: [int](class_int.md)) |
| \|void\| | [set_end_bone_name](class_limitangularvelocitymodifier3d.md)(index\: [int](class_int.md), bone_name\: [String](class_string.md)) |
| \|void\| | [set_root_bone](class_limitangularvelocitymodifier3d.md)(index\: [int](class_int.md), bone\: [int](class_int.md)) |
| \|void\| | [set_root_bone_name](class_limitangularvelocitymodifier3d.md)(index\: [int](class_int.md), bone_name\: [String](class_string.md)) |

----

## Property Descriptions

[int](class_int.md) **chain_count** = `0` [🔗](class_limitangularvelocitymodifier3d.md)

- |void| **set_chain_count**(value\: [int](class_int.md))
- [int](class_int.md) **get_chain_count**()

The number of chains.

----

[bool](class_bool.md) **exclude** = `false` [🔗](class_limitangularvelocitymodifier3d.md)

- |void| **set_exclude**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_exclude**()

If `true`, the modifier processes bones not included in the bone list.

If `false`, the bones processed by the modifier are equal to the bone list.

----

[int](class_int.md) **joint_count** = `0` [🔗](class_limitangularvelocitymodifier3d.md)

The number of joints in the list which created by chains dynamically.

----

[float](class_float.md) **max_angular_velocity** = `6.2831855` [🔗](class_limitangularvelocitymodifier3d.md)

- |void| **set_max_angular_velocity**(value\: [float](class_float.md))
- [float](class_float.md) **get_max_angular_velocity**()

The maximum angular velocity per second.

----

## Method Descriptions

|void| **clear_chains**() [🔗](class_limitangularvelocitymodifier3d.md)

Clear all chains.

----

[int](class_int.md) **get_end_bone**(index\: [int](class_int.md)) |const| [🔗](class_limitangularvelocitymodifier3d.md)

Returns the end bone index of the bone chain.

----

[String](class_string.md) **get_end_bone_name**(index\: [int](class_int.md)) |const| [🔗](class_limitangularvelocitymodifier3d.md)

Returns the end bone name of the bone chain.

----

[int](class_int.md) **get_root_bone**(index\: [int](class_int.md)) |const| [🔗](class_limitangularvelocitymodifier3d.md)

Returns the root bone index of the bone chain.

----

[String](class_string.md) **get_root_bone_name**(index\: [int](class_int.md)) |const| [🔗](class_limitangularvelocitymodifier3d.md)

Returns the root bone name of the bone chain.

----

|void| **reset**() [🔗](class_limitangularvelocitymodifier3d.md)

Sets the reference pose for angle comparison to the current pose with the influence of constraints removed. This function is automatically triggered when joints change or upon activation.

----

|void| **set_end_bone**(index\: [int](class_int.md), bone\: [int](class_int.md)) [🔗](class_limitangularvelocitymodifier3d.md)

Sets the end bone index of the bone chain.

----

|void| **set_end_bone_name**(index\: [int](class_int.md), bone_name\: [String](class_string.md)) [🔗](class_limitangularvelocitymodifier3d.md)

Sets the end bone name of the bone chain.

**Note:** End bone must be the root bone or a child of the root bone.

----

|void| **set_root_bone**(index\: [int](class_int.md), bone\: [int](class_int.md)) [🔗](class_limitangularvelocitymodifier3d.md)

Sets the root bone index of the bone chain.

----

|void| **set_root_bone_name**(index\: [int](class_int.md), bone_name\: [String](class_string.md)) [🔗](class_limitangularvelocitymodifier3d.md)

Sets the root bone name of the bone chain.
