---
title: "SkeletonProfile"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_skeletonprofile.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_skeletonprofile.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_skeletonprofile.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 89157d4fcd1b8cd37e615eb93ba84504c2c2c9a945e9c31349154f40d1de5ab7
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# SkeletonProfile

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [SkeletonProfileHumanoid](class_skeletonprofilehumanoid.md)

Base class for a profile of a virtual skeleton used as a target for retargeting.

## Description

This resource is used in [EditorScenePostImport](class_editorscenepostimport.md). Some parameters are referring to bones in [Skeleton3D](class_skeleton3d.md), [Skin](class_skin.md), [Animation](class_animation.md), and some other nodes are rewritten based on the parameters of **SkeletonProfile**.

**Note:** These parameters need to be set only when creating a custom profile. In [SkeletonProfileHumanoid](class_skeletonprofilehumanoid.md), they are defined internally as read-only values.

## Tutorials

- [Retargeting 3D Skeletons](../tutorials/assets_pipeline/retargeting_3d_skeletons.md)

## Properties

| [int](class_int.md) | [bone_size](class_skeletonprofile.md) | `0` |
| --- | --- | --- |
| [int](class_int.md) | [group_size](class_skeletonprofile.md) | `0` |
| [StringName](class_stringname.md) | [root_bone](class_skeletonprofile.md) | `&""` |
| [StringName](class_stringname.md) | [scale_base_bone](class_skeletonprofile.md) | `&""` |

## Methods

| [int](class_int.md) | [find_bone](class_skeletonprofile.md)(bone_name\: [StringName](class_stringname.md)) \|const\| |
| --- | --- |
| [StringName](class_stringname.md) | [get_bone_name](class_skeletonprofile.md)(bone_idx\: [int](class_int.md)) \|const\| |
| [StringName](class_stringname.md) | [get_bone_parent](class_skeletonprofile.md)(bone_idx\: [int](class_int.md)) \|const\| |
| [StringName](class_stringname.md) | [get_bone_tail](class_skeletonprofile.md)(bone_idx\: [int](class_int.md)) \|const\| |
| [StringName](class_stringname.md) | [get_group](class_skeletonprofile.md)(bone_idx\: [int](class_int.md)) \|const\| |
| [StringName](class_stringname.md) | [get_group_name](class_skeletonprofile.md)(group_idx\: [int](class_int.md)) \|const\| |
| [Vector2](class_vector2.md) | [get_handle_offset](class_skeletonprofile.md)(bone_idx\: [int](class_int.md)) \|const\| |
| [Transform3D](class_transform3d.md) | [get_reference_pose](class_skeletonprofile.md)(bone_idx\: [int](class_int.md)) \|const\| |
| [TailDirection](class_skeletonprofile.md) | [get_tail_direction](class_skeletonprofile.md)(bone_idx\: [int](class_int.md)) \|const\| |
| [Texture2D](class_texture2d.md) | [get_texture](class_skeletonprofile.md)(group_idx\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_required](class_skeletonprofile.md)(bone_idx\: [int](class_int.md)) \|const\| |
| \|void\| | [set_bone_name](class_skeletonprofile.md)(bone_idx\: [int](class_int.md), bone_name\: [StringName](class_stringname.md)) |
| \|void\| | [set_bone_parent](class_skeletonprofile.md)(bone_idx\: [int](class_int.md), bone_parent\: [StringName](class_stringname.md)) |
| \|void\| | [set_bone_tail](class_skeletonprofile.md)(bone_idx\: [int](class_int.md), bone_tail\: [StringName](class_stringname.md)) |
| \|void\| | [set_group](class_skeletonprofile.md)(bone_idx\: [int](class_int.md), group\: [StringName](class_stringname.md)) |
| \|void\| | [set_group_name](class_skeletonprofile.md)(group_idx\: [int](class_int.md), group_name\: [StringName](class_stringname.md)) |
| \|void\| | [set_handle_offset](class_skeletonprofile.md)(bone_idx\: [int](class_int.md), handle_offset\: [Vector2](class_vector2.md)) |
| \|void\| | [set_reference_pose](class_skeletonprofile.md)(bone_idx\: [int](class_int.md), bone_name\: [Transform3D](class_transform3d.md)) |
| \|void\| | [set_required](class_skeletonprofile.md)(bone_idx\: [int](class_int.md), required\: [bool](class_bool.md)) |
| \|void\| | [set_tail_direction](class_skeletonprofile.md)(bone_idx\: [int](class_int.md), tail_direction\: [TailDirection](class_skeletonprofile.md)) |
| \|void\| | [set_texture](class_skeletonprofile.md)(group_idx\: [int](class_int.md), texture\: [Texture2D](class_texture2d.md)) |

----

## Signals

**profile_updated**() [🔗](class_skeletonprofile.md)

This signal is emitted when change the value in profile. This is used to update key name in the [BoneMap](class_bonemap.md) and to redraw the [BoneMap](class_bonemap.md) editor.

**Note:** This signal is not connected directly to editor to simplify the reference, instead it is passed on to editor through the [BoneMap](class_bonemap.md).

----

## Enumerations

enum **TailDirection**: [🔗](class_skeletonprofile.md)

[TailDirection](class_skeletonprofile.md) **TAIL_DIRECTION_AVERAGE_CHILDREN** = `0`

Direction to the average coordinates of bone children.

[TailDirection](class_skeletonprofile.md) **TAIL_DIRECTION_SPECIFIC_CHILD** = `1`

Direction to the coordinates of specified bone child.

[TailDirection](class_skeletonprofile.md) **TAIL_DIRECTION_END** = `2`

Direction is not calculated.

----

## Property Descriptions

[int](class_int.md) **bone_size** = `0` [🔗](class_skeletonprofile.md)

- |void| **set_bone_size**(value\: [int](class_int.md))
- [int](class_int.md) **get_bone_size**()

The amount of bones in retargeting section's [BoneMap](class_bonemap.md) editor. For example, [SkeletonProfileHumanoid](class_skeletonprofilehumanoid.md) has 56 bones.

The size of elements in [BoneMap](class_bonemap.md) updates when changing this property in its assigned **SkeletonProfile**.

----

[int](class_int.md) **group_size** = `0` [🔗](class_skeletonprofile.md)

- |void| **set_group_size**(value\: [int](class_int.md))
- [int](class_int.md) **get_group_size**()

The amount of groups of bones in retargeting section's [BoneMap](class_bonemap.md) editor. For example, [SkeletonProfileHumanoid](class_skeletonprofilehumanoid.md) has 4 groups.

This property exists to separate the bone list into several sections in the editor.

----

[StringName](class_stringname.md) **root_bone** = `&""` [🔗](class_skeletonprofile.md)

- |void| **set_root_bone**(value\: [StringName](class_stringname.md))
- [StringName](class_stringname.md) **get_root_bone**()

A bone name that will be used as the root bone in [AnimationTree](class_animationtree.md). This should be the bone of the parent of hips that exists at the world origin.

----

[StringName](class_stringname.md) **scale_base_bone** = `&""` [🔗](class_skeletonprofile.md)

- |void| **set_scale_base_bone**(value\: [StringName](class_stringname.md))
- [StringName](class_stringname.md) **get_scale_base_bone**()

A bone name which will use model's height as the coefficient for normalization. For example, [SkeletonProfileHumanoid](class_skeletonprofilehumanoid.md) defines it as `Hips`.

----

## Method Descriptions

[int](class_int.md) **find_bone**(bone_name\: [StringName](class_stringname.md)) |const| [🔗](class_skeletonprofile.md)

Returns the bone index that matches `bone_name` as its name.

----

[StringName](class_stringname.md) **get_bone_name**(bone_idx\: [int](class_int.md)) |const| [🔗](class_skeletonprofile.md)

Returns the name of the bone at `bone_idx` that will be the key name in the [BoneMap](class_bonemap.md).

In the retargeting process, the returned bone name is the bone name of the target skeleton.

----

[StringName](class_stringname.md) **get_bone_parent**(bone_idx\: [int](class_int.md)) |const| [🔗](class_skeletonprofile.md)

Returns the name of the bone which is the parent to the bone at `bone_idx`. The result is empty if the bone has no parent.

----

[StringName](class_stringname.md) **get_bone_tail**(bone_idx\: [int](class_int.md)) |const| [🔗](class_skeletonprofile.md)

Returns the name of the bone which is the tail of the bone at `bone_idx`.

----

[StringName](class_stringname.md) **get_group**(bone_idx\: [int](class_int.md)) |const| [🔗](class_skeletonprofile.md)

Returns the group of the bone at `bone_idx`.

----

[StringName](class_stringname.md) **get_group_name**(group_idx\: [int](class_int.md)) |const| [🔗](class_skeletonprofile.md)

Returns the name of the group at `group_idx` that will be the drawing group in the [BoneMap](class_bonemap.md) editor.

----

[Vector2](class_vector2.md) **get_handle_offset**(bone_idx\: [int](class_int.md)) |const| [🔗](class_skeletonprofile.md)

Returns the offset of the bone at `bone_idx` that will be the button position in the [BoneMap](class_bonemap.md) editor.

This is the offset with origin at the top left corner of the square.

----

[Transform3D](class_transform3d.md) **get_reference_pose**(bone_idx\: [int](class_int.md)) |const| [🔗](class_skeletonprofile.md)

Returns the reference pose transform for bone `bone_idx`.

----

[TailDirection](class_skeletonprofile.md) **get_tail_direction**(bone_idx\: [int](class_int.md)) |const| [🔗](class_skeletonprofile.md)

Returns the tail direction of the bone at `bone_idx`.

----

[Texture2D](class_texture2d.md) **get_texture**(group_idx\: [int](class_int.md)) |const| [🔗](class_skeletonprofile.md)

Returns the texture of the group at `group_idx` that will be the drawing group background image in the [BoneMap](class_bonemap.md) editor.

----

[bool](class_bool.md) **is_required**(bone_idx\: [int](class_int.md)) |const| [🔗](class_skeletonprofile.md)

Returns whether the bone at `bone_idx` is required for retargeting.

This value is used by the bone map editor. If this method returns `true`, and no bone is assigned, the handle color will be red on the bone map editor.

----

|void| **set_bone_name**(bone_idx\: [int](class_int.md), bone_name\: [StringName](class_stringname.md)) [🔗](class_skeletonprofile.md)

Sets the name of the bone at `bone_idx` that will be the key name in the [BoneMap](class_bonemap.md).

In the retargeting process, the setting bone name is the bone name of the target skeleton.

----

|void| **set_bone_parent**(bone_idx\: [int](class_int.md), bone_parent\: [StringName](class_stringname.md)) [🔗](class_skeletonprofile.md)

Sets the bone with name `bone_parent` as the parent of the bone at `bone_idx`. If an empty string is passed, then the bone has no parent.

----

|void| **set_bone_tail**(bone_idx\: [int](class_int.md), bone_tail\: [StringName](class_stringname.md)) [🔗](class_skeletonprofile.md)

Sets the bone with name `bone_tail` as the tail of the bone at `bone_idx`.

----

|void| **set_group**(bone_idx\: [int](class_int.md), group\: [StringName](class_stringname.md)) [🔗](class_skeletonprofile.md)

Sets the group of the bone at `bone_idx`.

----

|void| **set_group_name**(group_idx\: [int](class_int.md), group_name\: [StringName](class_stringname.md)) [🔗](class_skeletonprofile.md)

Sets the name of the group at `group_idx` that will be the drawing group in the [BoneMap](class_bonemap.md) editor.

----

|void| **set_handle_offset**(bone_idx\: [int](class_int.md), handle_offset\: [Vector2](class_vector2.md)) [🔗](class_skeletonprofile.md)

Sets the offset of the bone at `bone_idx` that will be the button position in the [BoneMap](class_bonemap.md) editor.

This is the offset with origin at the top left corner of the square.

----

|void| **set_reference_pose**(bone_idx\: [int](class_int.md), bone_name\: [Transform3D](class_transform3d.md)) [🔗](class_skeletonprofile.md)

Sets the reference pose transform for bone `bone_idx`.

----

|void| **set_required**(bone_idx\: [int](class_int.md), required\: [bool](class_bool.md)) [🔗](class_skeletonprofile.md)

Sets the required status for bone `bone_idx` to `required`.

----

|void| **set_tail_direction**(bone_idx\: [int](class_int.md), tail_direction\: [TailDirection](class_skeletonprofile.md)) [🔗](class_skeletonprofile.md)

Sets the tail direction of the bone at `bone_idx`.

**Note:** This only specifies the method of calculation. The actual coordinates required should be stored in an external skeleton, so the calculation itself needs to be done externally.

----

|void| **set_texture**(group_idx\: [int](class_int.md), texture\: [Texture2D](class_texture2d.md)) [🔗](class_skeletonprofile.md)

Sets the texture of the group at `group_idx` that will be the drawing group background image in the [BoneMap](class_bonemap.md) editor.
