---
title: "VisualShaderNodeVectorCompose"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodevectorcompose.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodevectorcompose.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodevectorcompose.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e562c7075eca72011556bd70c70c0bb8aa09ee747d8115f1ee2a2fa4bd513054
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeVectorCompose

**Inherits:** [VisualShaderNodeVectorBase](class_visualshadernodevectorbase.md) **<** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Composes a [Vector2](class_vector2.md), [Vector3](class_vector3.md) or 4D vector (represented as a [Quaternion](class_quaternion.md)) from scalars within the visual shader graph.

## Description

Creates a `vec2`, `vec3` or `vec4` using scalar values that can be provided from separate inputs.
