---
title: "VisualShaderNodeTransformParameter"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodetransformparameter.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodetransformparameter.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodetransformparameter.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 39c8e050c6fb86a74a5fb4a04165cf625aafa2ef68bd16258bbfd9376e6cdd88
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeTransformParameter

**Inherits:** [VisualShaderNodeParameter](class_visualshadernodeparameter.md) **<** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A [Transform3D](class_transform3d.md) parameter for use within the visual shader graph.

## Description

Translated to `uniform mat4` in the shader language.

## Properties

| [Transform3D](class_transform3d.md) | [default_value](class_visualshadernodetransformparameter.md) | `Transform3D(1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0)` |
| --- | --- | --- |
| [bool](class_bool.md) | [default_value_enabled](class_visualshadernodetransformparameter.md) | `false` |

----

## Property Descriptions

[Transform3D](class_transform3d.md) **default_value** = `Transform3D(1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0)` [🔗](class_visualshadernodetransformparameter.md)

- |void| **set_default_value**(value\: [Transform3D](class_transform3d.md))
- [Transform3D](class_transform3d.md) **get_default_value**()

A default value to be assigned within the shader.

----

[bool](class_bool.md) **default_value_enabled** = `false` [🔗](class_visualshadernodetransformparameter.md)

- |void| **set_default_value_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_default_value_enabled**()

Enables usage of the [default_value](class_visualshadernodetransformparameter.md).
