---
title: "VisualShaderNodeClamp"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodeclamp.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodeclamp.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodeclamp.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c1f5504ae68eec0d42e9e2d1a2197037225b55e5c43b51192b512f38500f0c78
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeClamp

**Inherits:** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Clamps a value within the visual shader graph.

## Description

Constrains a value to lie between `min` and `max` values.

## Properties

| [OpType](class_visualshadernodeclamp.md) | [op_type](class_visualshadernodeclamp.md) | `0` |
| --- | --- | --- |

----

## Enumerations

enum **OpType**: [🔗](class_visualshadernodeclamp.md)

[OpType](class_visualshadernodeclamp.md) **OP_TYPE_FLOAT** = `0`

A floating-point scalar.

[OpType](class_visualshadernodeclamp.md) **OP_TYPE_INT** = `1`

An integer scalar.

[OpType](class_visualshadernodeclamp.md) **OP_TYPE_UINT** = `2`

An unsigned integer scalar.

[OpType](class_visualshadernodeclamp.md) **OP_TYPE_VECTOR_2D** = `3`

A 2D vector type.

[OpType](class_visualshadernodeclamp.md) **OP_TYPE_VECTOR_3D** = `4`

A 3D vector type.

[OpType](class_visualshadernodeclamp.md) **OP_TYPE_VECTOR_4D** = `5`

A 4D vector type.

[OpType](class_visualshadernodeclamp.md) **OP_TYPE_MAX** = `6`

Represents the size of the [OpType](class_visualshadernodeclamp.md) enum.

----

## Property Descriptions

[OpType](class_visualshadernodeclamp.md) **op_type** = `0` [🔗](class_visualshadernodeclamp.md)

- |void| **set_op_type**(value\: [OpType](class_visualshadernodeclamp.md))
- [OpType](class_visualshadernodeclamp.md) **get_op_type**()

A type of operands and returned value.
