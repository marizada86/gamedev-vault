---
title: "VisualShaderNodeStep"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodestep.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodestep.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodestep.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f0045cdaf59e0aa2b297eb093ea85f5ec3139c3a9ebf925adc138fc2b53eca92
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeStep

**Inherits:** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Calculates a Step function within the visual shader graph.

## Description

Translates to `step(edge, x)` in the shader language.

Returns `0.0` if `x` is smaller than `edge` and `1.0` otherwise.

## Properties

| [OpType](class_visualshadernodestep.md) | [op_type](class_visualshadernodestep.md) | `0` |
| --- | --- | --- |

----

## Enumerations

enum **OpType**: [🔗](class_visualshadernodestep.md)

[OpType](class_visualshadernodestep.md) **OP_TYPE_SCALAR** = `0`

A floating-point scalar type.

[OpType](class_visualshadernodestep.md) **OP_TYPE_VECTOR_2D** = `1`

A 2D vector type.

[OpType](class_visualshadernodestep.md) **OP_TYPE_VECTOR_2D_SCALAR** = `2`

The `x` port uses a 2D vector type, while the `edge` port uses a floating-point scalar type.

[OpType](class_visualshadernodestep.md) **OP_TYPE_VECTOR_3D** = `3`

A 3D vector type.

[OpType](class_visualshadernodestep.md) **OP_TYPE_VECTOR_3D_SCALAR** = `4`

The `x` port uses a 3D vector type, while the `edge` port uses a floating-point scalar type.

[OpType](class_visualshadernodestep.md) **OP_TYPE_VECTOR_4D** = `5`

A 4D vector type.

[OpType](class_visualshadernodestep.md) **OP_TYPE_VECTOR_4D_SCALAR** = `6`

The `a` and `b` ports use a 4D vector type. The `weight` port uses a scalar type.

[OpType](class_visualshadernodestep.md) **OP_TYPE_MAX** = `7`

Represents the size of the [OpType](class_visualshadernodestep.md) enum.

----

## Property Descriptions

[OpType](class_visualshadernodestep.md) **op_type** = `0` [🔗](class_visualshadernodestep.md)

- |void| **set_op_type**(value\: [OpType](class_visualshadernodestep.md))
- [OpType](class_visualshadernodestep.md) **get_op_type**()

A type of operands and returned value.
