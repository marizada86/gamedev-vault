---
title: "SkeletonModification2DJiggle"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_skeletonmodification2djiggle.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_skeletonmodification2djiggle.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_skeletonmodification2djiggle.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 15b60a992cd04570ed7202a239620c2fcc3ea5c09cb3065c9b64caeb26d2c02f
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# SkeletonModification2DJiggle

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [SkeletonModification2D](class_skeletonmodification2d.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A modification that jiggles [Bone2D](class_bone2d.md) nodes as they move towards a target.

## Description

This modification moves a series of bones, typically called a bone chain, towards a target. What makes this modification special is that it calculates the velocity and acceleration for each bone in the bone chain, and runs a very light physics-like calculation using the inputted values. This allows the bones to overshoot the target and "jiggle" around. It can be configured to act more like a spring, or sway around like cloth might.

This modification is useful for adding additional motion to things like hair, the edges of clothing, and more. It has several settings to that allow control over how the joint moves when the target moves.

**Note:** The Jiggle modifier has `jiggle_joints`, which are the data objects that hold the data for each joint in the Jiggle chain. This is different from than [Bone2D](class_bone2d.md) nodes! Jiggle joints hold the data needed for each [Bone2D](class_bone2d.md) in the bone chain used by the Jiggle modification.

## Properties

| [float](class_float.md) | [damping](class_skeletonmodification2djiggle.md) | `0.75` |
| --- | --- | --- |
| [Vector2](class_vector2.md) | [gravity](class_skeletonmodification2djiggle.md) | `Vector2(0, 6)` |
| [int](class_int.md) | [jiggle_data_chain_length](class_skeletonmodification2djiggle.md) | `0` |
| [float](class_float.md) | [mass](class_skeletonmodification2djiggle.md) | `0.75` |
| [float](class_float.md) | [stiffness](class_skeletonmodification2djiggle.md) | `3.0` |
| [NodePath](class_nodepath.md) | [target_nodepath](class_skeletonmodification2djiggle.md) | `NodePath("")` |
| [bool](class_bool.md) | [use_gravity](class_skeletonmodification2djiggle.md) | `false` |

## Methods

| [int](class_int.md) | [get_collision_mask](class_skeletonmodification2djiggle.md)() \|const\| |
| --- | --- |
| [NodePath](class_nodepath.md) | [get_jiggle_joint_bone2d_node](class_skeletonmodification2djiggle.md)(joint_idx\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_jiggle_joint_bone_index](class_skeletonmodification2djiggle.md)(joint_idx\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_jiggle_joint_damping](class_skeletonmodification2djiggle.md)(joint_idx\: [int](class_int.md)) \|const\| |
| [Vector2](class_vector2.md) | [get_jiggle_joint_gravity](class_skeletonmodification2djiggle.md)(joint_idx\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_jiggle_joint_mass](class_skeletonmodification2djiggle.md)(joint_idx\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [get_jiggle_joint_override](class_skeletonmodification2djiggle.md)(joint_idx\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_jiggle_joint_stiffness](class_skeletonmodification2djiggle.md)(joint_idx\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [get_jiggle_joint_use_gravity](class_skeletonmodification2djiggle.md)(joint_idx\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [get_use_colliders](class_skeletonmodification2djiggle.md)() \|const\| |
| \|void\| | [reset](class_skeletonmodification2djiggle.md)() |
| \|void\| | [set_collision_mask](class_skeletonmodification2djiggle.md)(collision_mask\: [int](class_int.md)) |
| \|void\| | [set_jiggle_joint_bone2d_node](class_skeletonmodification2djiggle.md)(joint_idx\: [int](class_int.md), bone2d_node\: [NodePath](class_nodepath.md)) |
| \|void\| | [set_jiggle_joint_bone_index](class_skeletonmodification2djiggle.md)(joint_idx\: [int](class_int.md), bone_idx\: [int](class_int.md)) |
| \|void\| | [set_jiggle_joint_damping](class_skeletonmodification2djiggle.md)(joint_idx\: [int](class_int.md), damping\: [float](class_float.md)) |
| \|void\| | [set_jiggle_joint_gravity](class_skeletonmodification2djiggle.md)(joint_idx\: [int](class_int.md), gravity\: [Vector2](class_vector2.md)) |
| \|void\| | [set_jiggle_joint_mass](class_skeletonmodification2djiggle.md)(joint_idx\: [int](class_int.md), mass\: [float](class_float.md)) |
| \|void\| | [set_jiggle_joint_override](class_skeletonmodification2djiggle.md)(joint_idx\: [int](class_int.md), override\: [bool](class_bool.md)) |
| \|void\| | [set_jiggle_joint_stiffness](class_skeletonmodification2djiggle.md)(joint_idx\: [int](class_int.md), stiffness\: [float](class_float.md)) |
| \|void\| | [set_jiggle_joint_use_gravity](class_skeletonmodification2djiggle.md)(joint_idx\: [int](class_int.md), use_gravity\: [bool](class_bool.md)) |
| \|void\| | [set_use_colliders](class_skeletonmodification2djiggle.md)(use_colliders\: [bool](class_bool.md)) |

----

## Property Descriptions

[float](class_float.md) **damping** = `0.75` [🔗](class_skeletonmodification2djiggle.md)

- |void| **set_damping**(value\: [float](class_float.md))
- [float](class_float.md) **get_damping**()

The default amount of damping applied to the Jiggle joints, if they are not overridden. Higher values lead to more of the calculated velocity being applied.

----

[Vector2](class_vector2.md) **gravity** = `Vector2(0, 6)` [🔗](class_skeletonmodification2djiggle.md)

- |void| **set_gravity**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_gravity**()

The default amount of gravity applied to the Jiggle joints, if they are not overridden.

----

[int](class_int.md) **jiggle_data_chain_length** = `0` [🔗](class_skeletonmodification2djiggle.md)

- |void| **set_jiggle_data_chain_length**(value\: [int](class_int.md))
- [int](class_int.md) **get_jiggle_data_chain_length**()

The amount of Jiggle joints in the Jiggle modification.

----

[float](class_float.md) **mass** = `0.75` [🔗](class_skeletonmodification2djiggle.md)

- |void| **set_mass**(value\: [float](class_float.md))
- [float](class_float.md) **get_mass**()

The default amount of mass assigned to the Jiggle joints, if they are not overridden. Higher values lead to faster movements and more overshooting.

----

[float](class_float.md) **stiffness** = `3.0` [🔗](class_skeletonmodification2djiggle.md)

- |void| **set_stiffness**(value\: [float](class_float.md))
- [float](class_float.md) **get_stiffness**()

The default amount of stiffness assigned to the Jiggle joints, if they are not overridden. Higher values act more like springs, quickly moving into the correct position.

----

[NodePath](class_nodepath.md) **target_nodepath** = `NodePath("")` [🔗](class_skeletonmodification2djiggle.md)

- |void| **set_target_node**(value\: [NodePath](class_nodepath.md))
- [NodePath](class_nodepath.md) **get_target_node**()

The NodePath to the node that is the target for the Jiggle modification. This node is what the Jiggle chain will attempt to rotate the bone chain to.

----

[bool](class_bool.md) **use_gravity** = `false` [🔗](class_skeletonmodification2djiggle.md)

- |void| **set_use_gravity**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_use_gravity**()

Whether the gravity vector, [gravity](class_skeletonmodification2djiggle.md), should be applied to the Jiggle joints, assuming they are not overriding the default settings.

----

## Method Descriptions

[int](class_int.md) **get_collision_mask**() |const| [🔗](class_skeletonmodification2djiggle.md)

Returns the collision mask used by the Jiggle modifier when collisions are enabled.

----

[NodePath](class_nodepath.md) **get_jiggle_joint_bone2d_node**(joint_idx\: [int](class_int.md)) |const| [🔗](class_skeletonmodification2djiggle.md)

Returns the [Bone2D](class_bone2d.md) node assigned to the Jiggle joint at `joint_idx`.

----

[int](class_int.md) **get_jiggle_joint_bone_index**(joint_idx\: [int](class_int.md)) |const| [🔗](class_skeletonmodification2djiggle.md)

Returns the index of the [Bone2D](class_bone2d.md) node assigned to the Jiggle joint at `joint_idx`.

----

[float](class_float.md) **get_jiggle_joint_damping**(joint_idx\: [int](class_int.md)) |const| [🔗](class_skeletonmodification2djiggle.md)

Returns the amount of damping of the Jiggle joint at `joint_idx`.

----

[Vector2](class_vector2.md) **get_jiggle_joint_gravity**(joint_idx\: [int](class_int.md)) |const| [🔗](class_skeletonmodification2djiggle.md)

Returns a [Vector2](class_vector2.md) representing the amount of gravity the Jiggle joint at `joint_idx` is influenced by.

----

[float](class_float.md) **get_jiggle_joint_mass**(joint_idx\: [int](class_int.md)) |const| [🔗](class_skeletonmodification2djiggle.md)

Returns the amount of mass of the jiggle joint at `joint_idx`.

----

[bool](class_bool.md) **get_jiggle_joint_override**(joint_idx\: [int](class_int.md)) |const| [🔗](class_skeletonmodification2djiggle.md)

Returns a boolean that indicates whether the joint at `joint_idx` is overriding the default Jiggle joint data defined in the modification.

----

[float](class_float.md) **get_jiggle_joint_stiffness**(joint_idx\: [int](class_int.md)) |const| [🔗](class_skeletonmodification2djiggle.md)

Returns the stiffness of the Jiggle joint at `joint_idx`.

----

[bool](class_bool.md) **get_jiggle_joint_use_gravity**(joint_idx\: [int](class_int.md)) |const| [🔗](class_skeletonmodification2djiggle.md)

Returns a boolean that indicates whether the joint at `joint_idx` is using gravity or not.

----

[bool](class_bool.md) **get_use_colliders**() |const| [🔗](class_skeletonmodification2djiggle.md)

Returns whether the jiggle modifier is taking physics colliders into account when solving.

----

|void| **reset**() [🔗](class_skeletonmodification2djiggle.md)

Resets the internal jiggle simulation state to the current bone positions, clearing velocity, acceleration, and accumulated forces.

----

|void| **set_collision_mask**(collision_mask\: [int](class_int.md)) [🔗](class_skeletonmodification2djiggle.md)

Sets the collision mask that the Jiggle modifier will use when reacting to colliders, if the Jiggle modifier is set to take colliders into account.

----

|void| **set_jiggle_joint_bone2d_node**(joint_idx\: [int](class_int.md), bone2d_node\: [NodePath](class_nodepath.md)) [🔗](class_skeletonmodification2djiggle.md)

Sets the [Bone2D](class_bone2d.md) node assigned to the Jiggle joint at `joint_idx`.

----

|void| **set_jiggle_joint_bone_index**(joint_idx\: [int](class_int.md), bone_idx\: [int](class_int.md)) [🔗](class_skeletonmodification2djiggle.md)

Sets the bone index, `bone_idx`, of the Jiggle joint at `joint_idx`. When possible, this will also update the `bone2d_node` of the Jiggle joint based on data provided by the linked skeleton.

----

|void| **set_jiggle_joint_damping**(joint_idx\: [int](class_int.md), damping\: [float](class_float.md)) [🔗](class_skeletonmodification2djiggle.md)

Sets the amount of damping of the Jiggle joint at `joint_idx`.

----

|void| **set_jiggle_joint_gravity**(joint_idx\: [int](class_int.md), gravity\: [Vector2](class_vector2.md)) [🔗](class_skeletonmodification2djiggle.md)

Sets the gravity vector of the Jiggle joint at `joint_idx`.

----

|void| **set_jiggle_joint_mass**(joint_idx\: [int](class_int.md), mass\: [float](class_float.md)) [🔗](class_skeletonmodification2djiggle.md)

Sets the of mass of the Jiggle joint at `joint_idx`.

----

|void| **set_jiggle_joint_override**(joint_idx\: [int](class_int.md), override\: [bool](class_bool.md)) [🔗](class_skeletonmodification2djiggle.md)

Sets whether the Jiggle joint at `joint_idx` should override the default Jiggle joint settings. Setting this to `true` will make the joint use its own settings rather than the default ones attached to the modification.

----

|void| **set_jiggle_joint_stiffness**(joint_idx\: [int](class_int.md), stiffness\: [float](class_float.md)) [🔗](class_skeletonmodification2djiggle.md)

Sets the of stiffness of the Jiggle joint at `joint_idx`.

----

|void| **set_jiggle_joint_use_gravity**(joint_idx\: [int](class_int.md), use_gravity\: [bool](class_bool.md)) [🔗](class_skeletonmodification2djiggle.md)

Sets whether the Jiggle joint at `joint_idx` should use gravity.

----

|void| **set_use_colliders**(use_colliders\: [bool](class_bool.md)) [🔗](class_skeletonmodification2djiggle.md)

If `true`, the Jiggle modifier will take colliders into account, keeping them from entering into these collision objects.
