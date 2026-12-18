---
title: "Marker2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_marker2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_marker2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_marker2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3e0451b58668d6c63eeffea3c0a69e9077ba0800dedcc5b597e3e2b1a1be804f
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Marker2D

**Inherits:** [Node2D](class_node2d.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Generic 2D position hint for editing.

## Description

Generic 2D position hint for editing. This is like a plain [Node2D](class_node2d.md), but it displays as a cross in the 2D editor.

## Properties

| [float](class_float.md) | [gizmo_extents](class_marker2d.md) | `10.0` |
| --- | --- | --- |

----

## Property Descriptions

[float](class_float.md) **gizmo_extents** = `10.0` [🔗](class_marker2d.md)

- |void| **set_gizmo_extents**(value\: [float](class_float.md))
- [float](class_float.md) **get_gizmo_extents**()

Size of the gizmo cross that appears in the editor.
