---
title: "Marker3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_marker3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_marker3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_marker3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3dfb2293f1d8ba390c868d0c315e15afe54dac661b175dd6ac40d464ac2fa87e
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Marker3D

**Inherits:** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Generic 3D position hint for editing.

## Description

Generic 3D position hint for editing. This is like a plain [Node3D](class_node3d.md), but it displays as a cross in the 3D editor.

## Properties

| [float](class_float.md) | [gizmo_extents](class_marker3d.md) | `0.25` |
| --- | --- | --- |

----

## Property Descriptions

[float](class_float.md) **gizmo_extents** = `0.25` [🔗](class_marker3d.md)

- |void| **set_gizmo_extents**(value\: [float](class_float.md))
- [float](class_float.md) **get_gizmo_extents**()

Size of the gizmo cross that appears in the editor.
