---
title: "VisualShaderNodeVec4Parameter"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodevec4parameter.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodevec4parameter.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodevec4parameter.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: afc1d1ef4b102726c2e926db70ce8b85bab29796b3e9af367e586ae65aceff4f
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeVec4Parameter

**Inherits:** [VisualShaderNodeParameter](class_visualshadernodeparameter.md) **<** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A 4D vector parameter to be used within the visual shader graph.

## Description

Translated to `uniform vec4` in the shader language.

## Properties

| [Vector4](class_vector4.md) | [default_value](class_visualshadernodevec4parameter.md) | `Vector4(0, 0, 0, 0)` |
| --- | --- | --- |
| [bool](class_bool.md) | [default_value_enabled](class_visualshadernodevec4parameter.md) | `false` |

----

## Property Descriptions

[Vector4](class_vector4.md) **default_value** = `Vector4(0, 0, 0, 0)` [🔗](class_visualshadernodevec4parameter.md)

- |void| **set_default_value**(value\: [Vector4](class_vector4.md))
- [Vector4](class_vector4.md) **get_default_value**()

A default value to be assigned within the shader.

----

[bool](class_bool.md) **default_value_enabled** = `false` [🔗](class_visualshadernodevec4parameter.md)

- |void| **set_default_value_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_default_value_enabled**()

Enables usage of the [default_value](class_visualshadernodevec4parameter.md).
