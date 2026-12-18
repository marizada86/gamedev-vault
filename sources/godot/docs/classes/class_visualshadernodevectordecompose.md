---
title: "VisualShaderNodeVectorDecompose"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodevectordecompose.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodevectordecompose.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodevectordecompose.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: aa520d70a8189fbffbd053f824f8e408451519534cf87e8d1ef027e6092eb16e
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeVectorDecompose

**Inherits:** [VisualShaderNodeVectorBase](class_visualshadernodevectorbase.md) **<** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Decomposes a [Vector2](class_vector2.md), [Vector3](class_vector3.md) or 4D vector (represented as a [Quaternion](class_quaternion.md)) into scalars within the visual shader graph.

## Description

Takes a `vec2`, `vec3` or `vec4` and decomposes it into scalar values that can be used as separate outputs.
