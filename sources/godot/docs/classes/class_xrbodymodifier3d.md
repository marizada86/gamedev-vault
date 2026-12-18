---
title: "XRBodyModifier3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_xrbodymodifier3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_xrbodymodifier3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_xrbodymodifier3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f5129796fa2ac00817bccdf0963a5bb12e4e5be07f8d9aed66c5954d2a825f3b
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# XRBodyModifier3D

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [SkeletonModifier3D](class_skeletonmodifier3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A node for driving body meshes from [XRBodyTracker](class_xrbodytracker.md) data.

## Description

This node uses body tracking data from an [XRBodyTracker](class_xrbodytracker.md) to pose the skeleton of a body mesh.

Positioning of the body is performed by creating an [XRNode3D](class_xrnode3d.md) ancestor of the body mesh driven by the same [XRBodyTracker](class_xrbodytracker.md).

The body tracking position-data is scaled by [Skeleton3D.motion_scale](class_skeleton3d.md) when applied to the skeleton, which can be used to adjust the tracked body to match the scale of the body model.

## Tutorials

- [XR documentation index](../tutorials/xr/index.md)

## Properties

| [StringName](class_stringname.md) | [body_tracker](class_xrbodymodifier3d.md) | `&"/user/body_tracker"` |
| --- | --- | --- |
| \|bitfield\|\[[BodyUpdate](class_xrbodymodifier3d.md)\] | [body_update](class_xrbodymodifier3d.md) | `7` |
| [BoneUpdate](class_xrbodymodifier3d.md) | [bone_update](class_xrbodymodifier3d.md) | `0` |

----

## Enumerations

flags **BodyUpdate**: [🔗](class_xrbodymodifier3d.md)

[BodyUpdate](class_xrbodymodifier3d.md) **BODY_UPDATE_UPPER_BODY** = `1`

The skeleton's upper body joints are updated.

[BodyUpdate](class_xrbodymodifier3d.md) **BODY_UPDATE_LOWER_BODY** = `2`

The skeleton's lower body joints are updated.

[BodyUpdate](class_xrbodymodifier3d.md) **BODY_UPDATE_HANDS** = `4`

The skeleton's hand joints are updated.

----

enum **BoneUpdate**: [🔗](class_xrbodymodifier3d.md)

[BoneUpdate](class_xrbodymodifier3d.md) **BONE_UPDATE_FULL** = `0`

The skeleton's bones are fully updated (both position and rotation) to match the tracked bones.

[BoneUpdate](class_xrbodymodifier3d.md) **BONE_UPDATE_ROTATION_ONLY** = `1`

The skeleton's bones are only rotated to align with the tracked bones, preserving bone length.

[BoneUpdate](class_xrbodymodifier3d.md) **BONE_UPDATE_MAX** = `2`

Represents the size of the [BoneUpdate](class_xrbodymodifier3d.md) enum.

----

## Property Descriptions

[StringName](class_stringname.md) **body_tracker** = `&"/user/body_tracker"` [🔗](class_xrbodymodifier3d.md)

- |void| **set_body_tracker**(value\: [StringName](class_stringname.md))
- [StringName](class_stringname.md) **get_body_tracker**()

The name of the [XRBodyTracker](class_xrbodytracker.md) registered with [XRServer](class_xrserver.md) to obtain the body tracking data from.

----

|bitfield|\[[BodyUpdate](class_xrbodymodifier3d.md)\] **body_update** = `7` [🔗](class_xrbodymodifier3d.md)

- |void| **set_body_update**(value\: |bitfield|\[[BodyUpdate](class_xrbodymodifier3d.md)\])
- |bitfield|\[[BodyUpdate](class_xrbodymodifier3d.md)\] **get_body_update**()

Specifies the body parts to update.

----

[BoneUpdate](class_xrbodymodifier3d.md) **bone_update** = `0` [🔗](class_xrbodymodifier3d.md)

- |void| **set_bone_update**(value\: [BoneUpdate](class_xrbodymodifier3d.md))
- [BoneUpdate](class_xrbodymodifier3d.md) **get_bone_update**()

Specifies the type of updates to perform on the bones.
