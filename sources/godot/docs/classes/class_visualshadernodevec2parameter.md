---
title: "VisualShaderNodeVec2Parameter"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodevec2parameter.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodevec2parameter.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodevec2parameter.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3245cd75cbac2efdd5afc874a35180e2ded622218075923199cf052713d03cdd
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeVec2Parameter

**Inherits:** [VisualShaderNodeParameter](class_visualshadernodeparameter.md) **<** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A [Vector2](class_vector2.md) parameter to be used within the visual shader graph.

## Description

Translated to `uniform vec2` in the shader language.

## Properties

| [Vector2](class_vector2.md) | [default_value](class_visualshadernodevec2parameter.md) | `Vector2(0, 0)` |
| --- | --- | --- |
| [bool](class_bool.md) | [default_value_enabled](class_visualshadernodevec2parameter.md) | `false` |

----

## Property Descriptions

[Vector2](class_vector2.md) **default_value** = `Vector2(0, 0)` [🔗](class_visualshadernodevec2parameter.md)

- |void| **set_default_value**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_default_value**()

A default value to be assigned within the shader.

----

[bool](class_bool.md) **default_value_enabled** = `false` [🔗](class_visualshadernodevec2parameter.md)

- |void| **set_default_value_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_default_value_enabled**()

Enables usage of the [default_value](class_visualshadernodevec2parameter.md).
