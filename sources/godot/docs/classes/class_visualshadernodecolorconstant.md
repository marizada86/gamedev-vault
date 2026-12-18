---
title: "VisualShaderNodeColorConstant"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodecolorconstant.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodecolorconstant.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodecolorconstant.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f4b1a9cd6db235548ee05937622799785192c27601fd09c6c16685ce460cad88
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeColorConstant

**Inherits:** [VisualShaderNodeConstant](class_visualshadernodeconstant.md) **<** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A [Color](class_color.md) constant to be used within the visual shader graph.

## Description

Has two output ports representing RGB and alpha channels of [Color](class_color.md).

Translated to `vec3 rgb` and `float alpha` in the shader language.

## Properties

| [Color](class_color.md) | [constant](class_visualshadernodecolorconstant.md) | `Color(1, 1, 1, 1)` |
| --- | --- | --- |

----

## Property Descriptions

[Color](class_color.md) **constant** = `Color(1, 1, 1, 1)` [🔗](class_visualshadernodecolorconstant.md)

- |void| **set_constant**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_constant**()

A [Color](class_color.md) constant which represents a state of this node.
