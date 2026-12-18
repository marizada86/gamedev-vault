---
title: "VisualShaderNodeSmoothStep"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodesmoothstep.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodesmoothstep.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodesmoothstep.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7f9413a2776bf9ea73a8e3bfb8f60622cf474ee842ada2e7bee61c2be7c18bfe
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeSmoothStep

**Inherits:** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Calculates a SmoothStep function within the visual shader graph.

## Description

Translates to `smoothstep(edge0, edge1, x)` in the shader language.

Returns `0.0` if `x` is smaller than `edge0` and `1.0` if `x` is larger than `edge1`. Otherwise, the return value is interpolated between `0.0` and `1.0` using Hermite polynomials.

## Properties

| [OpType](class_visualshadernodesmoothstep.md) | [op_type](class_visualshadernodesmoothstep.md) | `0` |
| --- | --- | --- |

----

## Enumerations

enum **OpType**: [🔗](class_visualshadernodesmoothstep.md)

[OpType](class_visualshadernodesmoothstep.md) **OP_TYPE_SCALAR** = `0`

A floating-point scalar type.

[OpType](class_visualshadernodesmoothstep.md) **OP_TYPE_VECTOR_2D** = `1`

A 2D vector type.

[OpType](class_visualshadernodesmoothstep.md) **OP_TYPE_VECTOR_2D_SCALAR** = `2`

The `x` port uses a 2D vector type. The first two ports use a floating-point scalar type.

[OpType](class_visualshadernodesmoothstep.md) **OP_TYPE_VECTOR_3D** = `3`

A 3D vector type.

[OpType](class_visualshadernodesmoothstep.md) **OP_TYPE_VECTOR_3D_SCALAR** = `4`

The `x` port uses a 3D vector type. The first two ports use a floating-point scalar type.

[OpType](class_visualshadernodesmoothstep.md) **OP_TYPE_VECTOR_4D** = `5`

A 4D vector type.

[OpType](class_visualshadernodesmoothstep.md) **OP_TYPE_VECTOR_4D_SCALAR** = `6`

The `a` and `b` ports use a 4D vector type. The `weight` port uses a scalar type.

[OpType](class_visualshadernodesmoothstep.md) **OP_TYPE_MAX** = `7`

Represents the size of the [OpType](class_visualshadernodesmoothstep.md) enum.

----

## Property Descriptions

[OpType](class_visualshadernodesmoothstep.md) **op_type** = `0` [🔗](class_visualshadernodesmoothstep.md)

- |void| **set_op_type**(value\: [OpType](class_visualshadernodesmoothstep.md))
- [OpType](class_visualshadernodesmoothstep.md) **get_op_type**()

A type of operands and returned value.
