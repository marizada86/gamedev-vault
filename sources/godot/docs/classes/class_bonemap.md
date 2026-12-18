---
title: "BoneMap"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_bonemap.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_bonemap.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_bonemap.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9142d0eb9661e710fc88296920019b1ee07c8ef8072a427a86f602c76e907617
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# BoneMap

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Describes a mapping of bone names for retargeting [Skeleton3D](class_skeleton3d.md) into common names defined by a [SkeletonProfile](class_skeletonprofile.md).

## Description

This class contains a dictionary that uses a list of bone names in [SkeletonProfile](class_skeletonprofile.md) as key names.

By assigning the actual [Skeleton3D](class_skeleton3d.md) bone name as the key value, it maps the [Skeleton3D](class_skeleton3d.md) to the [SkeletonProfile](class_skeletonprofile.md).

## Tutorials

- [Retargeting 3D Skeletons](../tutorials/assets_pipeline/retargeting_3d_skeletons.md)

## Properties

| [SkeletonProfile](class_skeletonprofile.md) | [profile](class_bonemap.md) |
| --- | --- |

## Methods

| [StringName](class_stringname.md) | [find_profile_bone_name](class_bonemap.md)(skeleton_bone_name\: [StringName](class_stringname.md)) \|const\| |
| --- | --- |
| [StringName](class_stringname.md) | [get_skeleton_bone_name](class_bonemap.md)(profile_bone_name\: [StringName](class_stringname.md)) \|const\| |
| \|void\| | [set_skeleton_bone_name](class_bonemap.md)(profile_bone_name\: [StringName](class_stringname.md), skeleton_bone_name\: [StringName](class_stringname.md)) |

----

## Signals

**bone_map_updated**() [🔗](class_bonemap.md)

This signal is emitted when change the key value in the **BoneMap**. This is used to validate mapping and to update **BoneMap** editor.

----

**profile_updated**() [🔗](class_bonemap.md)

This signal is emitted when change the value in profile or change the reference of profile. This is used to update key names in the **BoneMap** and to redraw the **BoneMap** editor.

----

## Property Descriptions

[SkeletonProfile](class_skeletonprofile.md) **profile** [🔗](class_bonemap.md)

- |void| **set_profile**(value\: [SkeletonProfile](class_skeletonprofile.md))
- [SkeletonProfile](class_skeletonprofile.md) **get_profile**()

A [SkeletonProfile](class_skeletonprofile.md) of the mapping target. Key names in the **BoneMap** are synchronized with it.

----

## Method Descriptions

[StringName](class_stringname.md) **find_profile_bone_name**(skeleton_bone_name\: [StringName](class_stringname.md)) |const| [🔗](class_bonemap.md)

Returns a profile bone name having `skeleton_bone_name`. If not found, an empty [StringName](class_stringname.md) will be returned.

In the retargeting process, the returned bone name is the bone name of the target skeleton.

----

[StringName](class_stringname.md) **get_skeleton_bone_name**(profile_bone_name\: [StringName](class_stringname.md)) |const| [🔗](class_bonemap.md)

Returns a skeleton bone name is mapped to `profile_bone_name`.

In the retargeting process, the returned bone name is the bone name of the source skeleton.

----

|void| **set_skeleton_bone_name**(profile_bone_name\: [StringName](class_stringname.md), skeleton_bone_name\: [StringName](class_stringname.md)) [🔗](class_bonemap.md)

Maps a skeleton bone name to `profile_bone_name`.

In the retargeting process, the setting bone name is the bone name of the source skeleton.
