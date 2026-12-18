---
title: "VisualShaderNodeRemap"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernoderemap.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernoderemap.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernoderemap.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 14adb0037339313c501988b31f18acf3092ddd7c6b10ec1b0c97f97768378d52
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeRemap

**Inherits:** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A visual shader node for remap function.

## Description

Remap will transform the input range into output range, e.g. you can change a `0..1` value to `-2..2` etc. See [@GlobalScope.remap()](class_@globalscope.md) for more details.

## Properties

| [OpType](class_visualshadernoderemap.md) | [op_type](class_visualshadernoderemap.md) | `0` |
| --- | --- | --- |

----

## Enumerations

enum **OpType**: [🔗](class_visualshadernoderemap.md)

[OpType](class_visualshadernoderemap.md) **OP_TYPE_SCALAR** = `0`

A floating-point scalar type.

[OpType](class_visualshadernoderemap.md) **OP_TYPE_VECTOR_2D** = `1`

A 2D vector type.

[OpType](class_visualshadernoderemap.md) **OP_TYPE_VECTOR_2D_SCALAR** = `2`

The `value` port uses a 2D vector type, while the `input min`, `input max`, `output min`, and `output max` ports use a floating-point scalar type.

[OpType](class_visualshadernoderemap.md) **OP_TYPE_VECTOR_3D** = `3`

A 3D vector type.

[OpType](class_visualshadernoderemap.md) **OP_TYPE_VECTOR_3D_SCALAR** = `4`

The `value` port uses a 3D vector type, while the `input min`, `input max`, `output min`, and `output max` ports use a floating-point scalar type.

[OpType](class_visualshadernoderemap.md) **OP_TYPE_VECTOR_4D** = `5`

A 4D vector type.

[OpType](class_visualshadernoderemap.md) **OP_TYPE_VECTOR_4D_SCALAR** = `6`

The `value` port uses a 4D vector type, while the `input min`, `input max`, `output min`, and `output max` ports use a floating-point scalar type.

[OpType](class_visualshadernoderemap.md) **OP_TYPE_MAX** = `7`

Represents the size of the [OpType](class_visualshadernoderemap.md) enum.

----

## Property Descriptions

[OpType](class_visualshadernoderemap.md) **op_type** = `0` [🔗](class_visualshadernoderemap.md)

- |void| **set_op_type**(value\: [OpType](class_visualshadernoderemap.md))
- [OpType](class_visualshadernoderemap.md) **get_op_type**()

contribute

There is currently no description for this property. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
