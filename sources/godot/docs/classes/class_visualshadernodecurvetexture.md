---
title: "VisualShaderNodeCurveTexture"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodecurvetexture.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodecurvetexture.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodecurvetexture.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: df1a73fbc75e05538098507b747511370ee674fc9776b2c7cbe71e35494ed1d9
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeCurveTexture

**Inherits:** [VisualShaderNodeResizableBase](class_visualshadernoderesizablebase.md) **<** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Performs a [CurveTexture](class_curvetexture.md) lookup within the visual shader graph.

## Description

Comes with a built-in editor for texture's curves.

## Properties

| [CurveTexture](class_curvetexture.md) | [texture](class_visualshadernodecurvetexture.md) |
| --- | --- |

----

## Property Descriptions

[CurveTexture](class_curvetexture.md) **texture** [🔗](class_visualshadernodecurvetexture.md)

- |void| **set_texture**(value\: [CurveTexture](class_curvetexture.md))
- [CurveTexture](class_curvetexture.md) **get_texture**()

The source texture.
