---
title: "VisualShaderNodeUVFunc"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodeuvfunc.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodeuvfunc.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodeuvfunc.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4ad08c79f87d127a2597762c64e5faeb93c6e71c709a8daaa7c18e59f20c2cce
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeUVFunc

**Inherits:** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Contains functions to modify texture coordinates (`uv`) to be used within the visual shader graph.

## Description

UV functions are similar to [Vector2](class_vector2.md) functions, but the input port of this node uses the shader's UV value by default.

## Properties

| [Function](class_visualshadernodeuvfunc.md) | [function](class_visualshadernodeuvfunc.md) | `0` |
| --- | --- | --- |

----

## Enumerations

enum **Function**: [🔗](class_visualshadernodeuvfunc.md)

[Function](class_visualshadernodeuvfunc.md) **FUNC_PANNING** = `0`

Translates `uv` by using `scale` and `offset` values using the following formula: `uv = uv + offset * scale`. `uv` port is connected to `UV` built-in by default.

[Function](class_visualshadernodeuvfunc.md) **FUNC_SCALING** = `1`

Scales `uv` by using `scale` and `pivot` values using the following formula: `uv = (uv - pivot) * scale + pivot`. `uv` port is connected to `UV` built-in by default.

[Function](class_visualshadernodeuvfunc.md) **FUNC_MAX** = `2`

Represents the size of the [Function](class_visualshadernodeuvfunc.md) enum.

----

## Property Descriptions

[Function](class_visualshadernodeuvfunc.md) **function** = `0` [🔗](class_visualshadernodeuvfunc.md)

- |void| **set_function**(value\: [Function](class_visualshadernodeuvfunc.md))
- [Function](class_visualshadernodeuvfunc.md) **get_function**()

A function to be applied to the texture coordinates.
