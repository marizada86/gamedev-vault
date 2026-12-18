---
title: "XRFaceModifier3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_xrfacemodifier3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_xrfacemodifier3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_xrfacemodifier3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: bc20e3cefe5ff7e928c2e832b1ae6b45b7a7e7057a5616fda4bb3ad2625f75ba
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# XRFaceModifier3D

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A node for driving standard face meshes from [XRFaceTracker](class_xrfacetracker.md) weights.

## Description

This node applies weights from an [XRFaceTracker](class_xrfacetracker.md) to a mesh with supporting face blend shapes.

The [Unified Expressions](https://docs.vrcft.io/docs/tutorial-avatars/tutorial-avatars-extras/unified-blendshapes) blend shapes are supported, as well as ARKit and SRanipal blend shapes.

The node attempts to identify blend shapes based on name matching. Blend shapes should match the names listed in the [Unified Expressions Compatibility](https://docs.vrcft.io/docs/tutorial-avatars/tutorial-avatars-extras/compatibility/overview) chart.

## Tutorials

- [XR documentation index](../tutorials/xr/index.md)

## Properties

| [StringName](class_stringname.md) | [face_tracker](class_xrfacemodifier3d.md) | `&"/user/face_tracker"` |
| --- | --- | --- |
| [NodePath](class_nodepath.md) | [target](class_xrfacemodifier3d.md) | `NodePath("")` |

----

## Property Descriptions

[StringName](class_stringname.md) **face_tracker** = `&"/user/face_tracker"` [🔗](class_xrfacemodifier3d.md)

- |void| **set_face_tracker**(value\: [StringName](class_stringname.md))
- [StringName](class_stringname.md) **get_face_tracker**()

The [XRFaceTracker](class_xrfacetracker.md) path.

----

[NodePath](class_nodepath.md) **target** = `NodePath("")` [🔗](class_xrfacemodifier3d.md)

- |void| **set_target**(value\: [NodePath](class_nodepath.md))
- [NodePath](class_nodepath.md) **get_target**()

The [NodePath](class_nodepath.md) of the face [MeshInstance3D](class_meshinstance3d.md).
