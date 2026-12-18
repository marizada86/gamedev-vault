---
title: "GrooveJoint2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_groovejoint2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_groovejoint2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_groovejoint2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 61ed24403039e2a91335e4f01e5f1d5ca04152f4d9f98f686c301784162c1e39
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# GrooveJoint2D

**Inherits:** [Joint2D](class_joint2d.md) **<** [Node2D](class_node2d.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A physics joint that restricts the movement of two 2D physics bodies to a fixed axis.

## Description

A physics joint that restricts the movement of two 2D physics bodies to a fixed axis. For example, a [StaticBody2D](class_staticbody2d.md) representing a piston base can be attached to a [RigidBody2D](class_rigidbody2d.md) representing the piston head, moving up and down.

## Properties

| [float](class_float.md) | [initial_offset](class_groovejoint2d.md) | `25.0` |
| --- | --- | --- |
| [float](class_float.md) | [length](class_groovejoint2d.md) | `50.0` |

----

## Property Descriptions

[float](class_float.md) **initial_offset** = `25.0` [🔗](class_groovejoint2d.md)

- |void| **set_initial_offset**(value\: [float](class_float.md))
- [float](class_float.md) **get_initial_offset**()

The body B's initial anchor position defined by the joint's origin and a local offset [initial_offset](class_groovejoint2d.md) along the joint's Y axis (along the groove).

----

[float](class_float.md) **length** = `50.0` [🔗](class_groovejoint2d.md)

- |void| **set_length**(value\: [float](class_float.md))
- [float](class_float.md) **get_length**()

The groove's length. The groove is from the joint's origin towards [length](class_groovejoint2d.md) along the joint's local Y axis.
