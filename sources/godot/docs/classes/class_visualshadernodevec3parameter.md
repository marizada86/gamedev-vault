---
title: "VisualShaderNodeVec3Parameter"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodevec3parameter.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodevec3parameter.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodevec3parameter.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2749ea0e9edb38a49269a89d6135780806fd8b71be7b28cd7fe7cf9103de1e6e
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeVec3Parameter

**Inherits:** [VisualShaderNodeParameter](class_visualshadernodeparameter.md) **<** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A [Vector3](class_vector3.md) parameter to be used within the visual shader graph.

## Description

Translated to `uniform vec3` in the shader language.

## Properties

| [Vector3](class_vector3.md) | [default_value](class_visualshadernodevec3parameter.md) | `Vector3(0, 0, 0)` |
| --- | --- | --- |
| [bool](class_bool.md) | [default_value_enabled](class_visualshadernodevec3parameter.md) | `false` |

----

## Property Descriptions

[Vector3](class_vector3.md) **default_value** = `Vector3(0, 0, 0)` [🔗](class_visualshadernodevec3parameter.md)

- |void| **set_default_value**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_default_value**()

A default value to be assigned within the shader.

----

[bool](class_bool.md) **default_value_enabled** = `false` [🔗](class_visualshadernodevec3parameter.md)

- |void| **set_default_value_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_default_value_enabled**()

Enables usage of the [default_value](class_visualshadernodevec3parameter.md).
