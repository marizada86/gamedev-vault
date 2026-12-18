---
title: "IKModifier3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_ikmodifier3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_ikmodifier3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_ikmodifier3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f847445cf1ee2e89447896ab15fad96d52ddfa0173dcedc38657ef12e2f96ae3
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# IKModifier3D

**Inherits:** [SkeletonModifier3D](class_skeletonmodifier3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [ChainIK3D](class_chainik3d.md), [TwoBoneIK3D](class_twoboneik3d.md)

A node for inverse kinematics which may modify more than one bone.

## Description

Base class of [SkeletonModifier3D](class_skeletonmodifier3d.md)s that has some joint lists and applies inverse kinematics. This class has some structs, enums, and helper methods which are useful to solve inverse kinematics.

## Tutorials

- [Inverse Kinematics Returns to Godot 4.6 - IKModifier3D](https://godotengine.org/article/inverse-kinematics-returns-to-godot-4-6/#ikmodifier3d-and-7-child-classes)

## Properties

| [bool](class_bool.md) | [mutable_bone_axes](class_ikmodifier3d.md) | `true` |
| --- | --- | --- |

## Methods

| \|void\| | [clear_settings](class_ikmodifier3d.md)() |
| --- | --- |
| [int](class_int.md) | [get_setting_count](class_ikmodifier3d.md)() \|const\| |
| \|void\| | [reset](class_ikmodifier3d.md)() |
| \|void\| | [set_setting_count](class_ikmodifier3d.md)(count\: [int](class_int.md)) |

----

## Property Descriptions

[bool](class_bool.md) **mutable_bone_axes** = `true` [🔗](class_ikmodifier3d.md)

- |void| **set_mutable_bone_axes**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **are_bone_axes_mutable**()

If `true`, the solver retrieves the bone axis from the bone pose every frame.

If `false`, the solver retrieves the bone axis from the bone rest and caches it, which increases performance slightly, but position changes in the bone pose made before processing this **IKModifier3D** are ignored.

**Note:** The rendered gizmo's forward vector (a line between parent and child joints) will only respect the bone pose when this modifier is active.

----

## Method Descriptions

|void| **clear_settings**() [🔗](class_ikmodifier3d.md)

Clears all settings.

----

[int](class_int.md) **get_setting_count**() |const| [🔗](class_ikmodifier3d.md)

Returns the number of settings.

----

|void| **reset**() [🔗](class_ikmodifier3d.md)

Resets a state with respect to the current bone pose.

----

|void| **set_setting_count**(count\: [int](class_int.md)) [🔗](class_ikmodifier3d.md)

Sets the number of settings.
