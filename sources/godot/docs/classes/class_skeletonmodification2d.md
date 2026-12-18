---
title: "SkeletonModification2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_skeletonmodification2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_skeletonmodification2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_skeletonmodification2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 15f33441ffa6906800c5818291efad5a1cad8ad20697ee16fcc8119e547dc61e
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# SkeletonModification2D

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [SkeletonModification2DCCDIK](class_skeletonmodification2dccdik.md), [SkeletonModification2DFABRIK](class_skeletonmodification2dfabrik.md), [SkeletonModification2DJiggle](class_skeletonmodification2djiggle.md), [SkeletonModification2DLookAt](class_skeletonmodification2dlookat.md), [SkeletonModification2DPhysicalBones](class_skeletonmodification2dphysicalbones.md), [SkeletonModification2DStackHolder](class_skeletonmodification2dstackholder.md), [SkeletonModification2DTwoBoneIK](class_skeletonmodification2dtwoboneik.md)

Base class for resources that operate on [Bone2D](class_bone2d.md)s in a [Skeleton2D](class_skeleton2d.md).

## Description

This resource provides an interface that can be expanded so code that operates on [Bone2D](class_bone2d.md) nodes in a [Skeleton2D](class_skeleton2d.md) can be mixed and matched together to create complex interactions.

This is used to provide Godot with a flexible and powerful Inverse Kinematics solution that can be adapted for many different uses.

## Properties

| [bool](class_bool.md) | [enabled](class_skeletonmodification2d.md) | `true` |
| --- | --- | --- |
| [int](class_int.md) | [execution_mode](class_skeletonmodification2d.md) | `0` |

## Methods

| \|void\| | [_draw_editor_gizmo](class_skeletonmodification2d.md)() \|virtual\| |
| --- | --- |
| \|void\| | [_execute](class_skeletonmodification2d.md)(delta\: [float](class_float.md)) \|virtual\| |
| \|void\| | [_setup_modification](class_skeletonmodification2d.md)(modification_stack\: [SkeletonModificationStack2D](class_skeletonmodificationstack2d.md)) \|virtual\| |
| [float](class_float.md) | [clamp_angle](class_skeletonmodification2d.md)(angle\: [float](class_float.md), min\: [float](class_float.md), max\: [float](class_float.md), invert\: [bool](class_bool.md)) |
| [bool](class_bool.md) | [get_editor_draw_gizmo](class_skeletonmodification2d.md)() \|const\| |
| [bool](class_bool.md) | [get_is_setup](class_skeletonmodification2d.md)() \|const\| |
| [SkeletonModificationStack2D](class_skeletonmodificationstack2d.md) | [get_modification_stack](class_skeletonmodification2d.md)() |
| \|void\| | [set_editor_draw_gizmo](class_skeletonmodification2d.md)(draw_gizmo\: [bool](class_bool.md)) |
| \|void\| | [set_is_setup](class_skeletonmodification2d.md)(is_setup\: [bool](class_bool.md)) |

----

## Property Descriptions

[bool](class_bool.md) **enabled** = `true` [🔗](class_skeletonmodification2d.md)

- |void| **set_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_enabled**()

If `true`, the modification's [_execute()](class_skeletonmodification2d.md) function will be called by the [SkeletonModificationStack2D](class_skeletonmodificationstack2d.md).

----

[int](class_int.md) **execution_mode** = `0` [🔗](class_skeletonmodification2d.md)

- |void| **set_execution_mode**(value\: [int](class_int.md))
- [int](class_int.md) **get_execution_mode**()

The execution mode for the modification. This tells the modification stack when to execute the modification. Some modifications have settings that are only available in certain execution modes.

----

## Method Descriptions

|void| **_draw_editor_gizmo**() |virtual| [🔗](class_skeletonmodification2d.md)

Used for drawing **editor-only** modification gizmos. This function will only be called in the Godot editor and can be overridden to draw custom gizmos.

**Note:** You will need to use the Skeleton2D from [SkeletonModificationStack2D.get_skeleton()](class_skeletonmodificationstack2d.md) and its draw functions, as the **SkeletonModification2D** resource cannot draw on its own.

----

|void| **_execute**(delta\: [float](class_float.md)) |virtual| [🔗](class_skeletonmodification2d.md)

Executes the given modification. This is where the modification performs whatever function it is designed to do.

----

|void| **_setup_modification**(modification_stack\: [SkeletonModificationStack2D](class_skeletonmodificationstack2d.md)) |virtual| [🔗](class_skeletonmodification2d.md)

Called when the modification is setup. This is where the modification performs initialization.

----

[float](class_float.md) **clamp_angle**(angle\: [float](class_float.md), min\: [float](class_float.md), max\: [float](class_float.md), invert\: [bool](class_bool.md)) [🔗](class_skeletonmodification2d.md)

Takes an angle and clamps it so it is within the passed-in `min` and `max` range. `invert` will inversely clamp the angle, clamping it to the range outside of the given bounds.

----

[bool](class_bool.md) **get_editor_draw_gizmo**() |const| [🔗](class_skeletonmodification2d.md)

Returns whether this modification will call [_draw_editor_gizmo()](class_skeletonmodification2d.md) in the Godot editor to draw modification-specific gizmos.

----

[bool](class_bool.md) **get_is_setup**() |const| [🔗](class_skeletonmodification2d.md)

Returns whether this modification has been successfully setup or not.

----

[SkeletonModificationStack2D](class_skeletonmodificationstack2d.md) **get_modification_stack**() [🔗](class_skeletonmodification2d.md)

Returns the [SkeletonModificationStack2D](class_skeletonmodificationstack2d.md) that this modification is bound to. Through the modification stack, you can access the Skeleton2D the modification is operating on.

----

|void| **set_editor_draw_gizmo**(draw_gizmo\: [bool](class_bool.md)) [🔗](class_skeletonmodification2d.md)

Sets whether this modification will call [_draw_editor_gizmo()](class_skeletonmodification2d.md) in the Godot editor to draw modification-specific gizmos.

----

|void| **set_is_setup**(is_setup\: [bool](class_bool.md)) [🔗](class_skeletonmodification2d.md)

Manually allows you to set the setup state of the modification. This function should only rarely be used, as the [SkeletonModificationStack2D](class_skeletonmodificationstack2d.md) the modification is bound to should handle setting the modification up.
