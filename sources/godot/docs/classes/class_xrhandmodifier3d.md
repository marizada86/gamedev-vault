---
title: "XRHandModifier3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_xrhandmodifier3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_xrhandmodifier3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_xrhandmodifier3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 409346771f5c120a8fcc80c4bf9af55d3625a7c95a848950ddf08d2bdc60ad61
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# XRHandModifier3D

**Inherits:** [SkeletonModifier3D](class_skeletonmodifier3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A node for driving hand meshes from [XRHandTracker](class_xrhandtracker.md) data.

## Description

This node uses hand tracking data from an [XRHandTracker](class_xrhandtracker.md) to pose the skeleton of a hand mesh.

Positioning of hands is performed by creating an [XRNode3D](class_xrnode3d.md) ancestor of the hand mesh driven by the same [XRHandTracker](class_xrhandtracker.md).

The hand tracking position-data is scaled by [Skeleton3D.motion_scale](class_skeleton3d.md) when applied to the skeleton, which can be used to adjust the tracked hand to match the scale of the hand model.

## Tutorials

- [XR documentation index](../tutorials/xr/index.md)

## Properties

| [BoneUpdate](class_xrhandmodifier3d.md) | [bone_update](class_xrhandmodifier3d.md) | `0` |
| --- | --- | --- |
| [StringName](class_stringname.md) | [hand_tracker](class_xrhandmodifier3d.md) | `&"/user/hand_tracker/left"` |

----

## Enumerations

enum **BoneUpdate**: [🔗](class_xrhandmodifier3d.md)

[BoneUpdate](class_xrhandmodifier3d.md) **BONE_UPDATE_FULL** = `0`

The skeleton's bones are fully updated (both position and rotation) to match the tracked bones.

[BoneUpdate](class_xrhandmodifier3d.md) **BONE_UPDATE_ROTATION_ONLY** = `1`

The skeleton's bones are only rotated to align with the tracked bones, preserving bone length.

[BoneUpdate](class_xrhandmodifier3d.md) **BONE_UPDATE_MAX** = `2`

Represents the size of the [BoneUpdate](class_xrhandmodifier3d.md) enum.

----

## Property Descriptions

[BoneUpdate](class_xrhandmodifier3d.md) **bone_update** = `0` [🔗](class_xrhandmodifier3d.md)

- |void| **set_bone_update**(value\: [BoneUpdate](class_xrhandmodifier3d.md))
- [BoneUpdate](class_xrhandmodifier3d.md) **get_bone_update**()

Specifies the type of updates to perform on the bones.

----

[StringName](class_stringname.md) **hand_tracker** = `&"/user/hand_tracker/left"` [🔗](class_xrhandmodifier3d.md)

- |void| **set_hand_tracker**(value\: [StringName](class_stringname.md))
- [StringName](class_stringname.md) **get_hand_tracker**()

The name of the [XRHandTracker](class_xrhandtracker.md) registered with [XRServer](class_xrserver.md) to obtain the hand tracking data from.
