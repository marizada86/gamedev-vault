---
title: "Path3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_path3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_path3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_path3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9decc056e1466bc233f4f254a7d5d6a77f0a234d8cf4dc704e4b496aa6670e5d
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Path3D

**Inherits:** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Contains a [Curve3D](class_curve3d.md) path for [PathFollow3D](class_pathfollow3d.md) nodes to follow.

## Description

Can have [PathFollow3D](class_pathfollow3d.md) child nodes moving along the [Curve3D](class_curve3d.md). See [PathFollow3D](class_pathfollow3d.md) for more information on the usage.

Note that the path is considered as relative to the moved nodes (children of [PathFollow3D](class_pathfollow3d.md)). As such, the curve should usually start with a zero vector `(0, 0, 0)`.

## Properties

| [Curve3D](class_curve3d.md) | [curve](class_path3d.md) |  |
| --- | --- | --- |
| [Color](class_color.md) | [debug_custom_color](class_path3d.md) | `Color(0, 0, 0, 1)` |

----

## Signals

**curve_changed**() [🔗](class_path3d.md)

Emitted when the [curve](class_path3d.md) changes.

----

**debug_color_changed**() [🔗](class_path3d.md)

Emitted when the [debug_custom_color](class_path3d.md) changes.

----

## Property Descriptions

[Curve3D](class_curve3d.md) **curve** [🔗](class_path3d.md)

- |void| **set_curve**(value\: [Curve3D](class_curve3d.md))
- [Curve3D](class_curve3d.md) **get_curve**()

A [Curve3D](class_curve3d.md) describing the path.

----

[Color](class_color.md) **debug_custom_color** = `Color(0, 0, 0, 1)` [🔗](class_path3d.md)

- |void| **set_debug_custom_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_debug_custom_color**()

The custom color used to draw the path in the editor. If set to [Color.BLACK](class_color.md) (as by default), the color set in [ProjectSettings.debug/shapes/paths/geometry_color](class_projectsettings.md) is used.
