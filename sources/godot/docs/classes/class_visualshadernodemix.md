---
title: "VisualShaderNodeMix"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodemix.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodemix.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodemix.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c6e763066bfa8938552e0d32f4708456719e52bd495a01ab5d7b3032b8059c79
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeMix

**Inherits:** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Linearly interpolates between two values within the visual shader graph.

## Description

Translates to `mix(a, b, weight)` in the shader language.

## Properties

| [OpType](class_visualshadernodemix.md) | [op_type](class_visualshadernodemix.md) | `0` |
| --- | --- | --- |

----

## Enumerations

enum **OpType**: [🔗](class_visualshadernodemix.md)

[OpType](class_visualshadernodemix.md) **OP_TYPE_SCALAR** = `0`

A floating-point scalar.

[OpType](class_visualshadernodemix.md) **OP_TYPE_VECTOR_2D** = `1`

A 2D vector type.

[OpType](class_visualshadernodemix.md) **OP_TYPE_VECTOR_2D_SCALAR** = `2`

The `a` and `b` ports use a 2D vector type. The `weight` port uses a scalar type.

[OpType](class_visualshadernodemix.md) **OP_TYPE_VECTOR_3D** = `3`

A 3D vector type.

[OpType](class_visualshadernodemix.md) **OP_TYPE_VECTOR_3D_SCALAR** = `4`

The `a` and `b` ports use a 3D vector type. The `weight` port uses a scalar type.

[OpType](class_visualshadernodemix.md) **OP_TYPE_VECTOR_4D** = `5`

A 4D vector type.

[OpType](class_visualshadernodemix.md) **OP_TYPE_VECTOR_4D_SCALAR** = `6`

The `a` and `b` ports use a 4D vector type. The `weight` port uses a scalar type.

[OpType](class_visualshadernodemix.md) **OP_TYPE_MAX** = `7`

Represents the size of the [OpType](class_visualshadernodemix.md) enum.

----

## Property Descriptions

[OpType](class_visualshadernodemix.md) **op_type** = `0` [🔗](class_visualshadernodemix.md)

- |void| **set_op_type**(value\: [OpType](class_visualshadernodemix.md))
- [OpType](class_visualshadernodemix.md) **get_op_type**()

A type of operands and returned value.
