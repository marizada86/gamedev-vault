---
title: "VisualShaderNodeColorParameter"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodecolorparameter.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodecolorparameter.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodecolorparameter.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 149232cd1c6e9fef233ebceea4c6726fd18165c340534231914a49b4f22b8575
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeColorParameter

**Inherits:** [VisualShaderNodeParameter](class_visualshadernodeparameter.md) **<** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A [Color](class_color.md) parameter to be used within the visual shader graph.

## Description

Translated to `uniform vec4` in the shader language.

## Properties

| [Color](class_color.md) | [default_value](class_visualshadernodecolorparameter.md) | `Color(1, 1, 1, 1)` |
| --- | --- | --- |
| [bool](class_bool.md) | [default_value_enabled](class_visualshadernodecolorparameter.md) | `false` |

----

## Property Descriptions

[Color](class_color.md) **default_value** = `Color(1, 1, 1, 1)` [🔗](class_visualshadernodecolorparameter.md)

- |void| **set_default_value**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_default_value**()

A default value to be assigned within the shader.

----

[bool](class_bool.md) **default_value_enabled** = `false` [🔗](class_visualshadernodecolorparameter.md)

- |void| **set_default_value_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_default_value_enabled**()

Enables usage of the [default_value](class_visualshadernodecolorparameter.md).
