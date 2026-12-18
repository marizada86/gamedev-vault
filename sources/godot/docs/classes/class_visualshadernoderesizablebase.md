---
title: "VisualShaderNodeResizableBase"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernoderesizablebase.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernoderesizablebase.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernoderesizablebase.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b91bc823f7d1cc450cb101a6f3dc201213172120e765180a660bd0af2161f608
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeResizableBase

**Inherits:** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [VisualShaderNodeCurveTexture](class_visualshadernodecurvetexture.md), [VisualShaderNodeCurveXYZTexture](class_visualshadernodecurvexyztexture.md), [VisualShaderNodeFrame](class_visualshadernodeframe.md), [VisualShaderNodeGroupBase](class_visualshadernodegroupbase.md)

Base class for resizable nodes in a visual shader graph.

## Description

Resizable nodes have a handle that allows the user to adjust their size as needed.

## Properties

| [Vector2](class_vector2.md) | [size](class_visualshadernoderesizablebase.md) | `Vector2(0, 0)` |
| --- | --- | --- |

----

## Property Descriptions

[Vector2](class_vector2.md) **size** = `Vector2(0, 0)` [🔗](class_visualshadernoderesizablebase.md)

- |void| **set_size**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_size**()

The size of the node in the visual shader graph.
