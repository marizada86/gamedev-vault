---
title: "VisualShaderNodeMultiplyAdd"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodemultiplyadd.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodemultiplyadd.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodemultiplyadd.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 409c4d605ce3a03b04e6cf1b24256e20369ebffdc33fd083c6cbd2659236ed76
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeMultiplyAdd

**Inherits:** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Performs a fused multiply-add operation within the visual shader graph.

## Description

Uses three operands to compute `(a * b + c)` expression.

## Properties

| [OpType](class_visualshadernodemultiplyadd.md) | [op_type](class_visualshadernodemultiplyadd.md) | `0` |
| --- | --- | --- |

----

## Enumerations

enum **OpType**: [🔗](class_visualshadernodemultiplyadd.md)

[OpType](class_visualshadernodemultiplyadd.md) **OP_TYPE_SCALAR** = `0`

A floating-point scalar type.

[OpType](class_visualshadernodemultiplyadd.md) **OP_TYPE_VECTOR_2D** = `1`

A 2D vector type.

[OpType](class_visualshadernodemultiplyadd.md) **OP_TYPE_VECTOR_3D** = `2`

A 3D vector type.

[OpType](class_visualshadernodemultiplyadd.md) **OP_TYPE_VECTOR_4D** = `3`

A 4D vector type.

[OpType](class_visualshadernodemultiplyadd.md) **OP_TYPE_MAX** = `4`

Represents the size of the [OpType](class_visualshadernodemultiplyadd.md) enum.

----

## Property Descriptions

[OpType](class_visualshadernodemultiplyadd.md) **op_type** = `0` [🔗](class_visualshadernodemultiplyadd.md)

- |void| **set_op_type**(value\: [OpType](class_visualshadernodemultiplyadd.md))
- [OpType](class_visualshadernodemultiplyadd.md) **get_op_type**()

A type of operands and returned value.
