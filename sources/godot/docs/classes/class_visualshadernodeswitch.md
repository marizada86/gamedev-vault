---
title: "VisualShaderNodeSwitch"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodeswitch.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodeswitch.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodeswitch.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 209ea1e6676ed18aa6af816ba2d1e266bda157f4b229805f0faff27a4480c521
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeSwitch

**Inherits:** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A selector function for use within the visual shader graph.

## Description

Returns an associated value of the [op_type](class_visualshadernodeswitch.md) type if the provided boolean value is `true` or `false`.

## Properties

| [OpType](class_visualshadernodeswitch.md) | [op_type](class_visualshadernodeswitch.md) | `0` |
| --- | --- | --- |

----

## Enumerations

enum **OpType**: [🔗](class_visualshadernodeswitch.md)

[OpType](class_visualshadernodeswitch.md) **OP_TYPE_FLOAT** = `0`

A floating-point scalar.

[OpType](class_visualshadernodeswitch.md) **OP_TYPE_INT** = `1`

An integer scalar.

[OpType](class_visualshadernodeswitch.md) **OP_TYPE_UINT** = `2`

An unsigned integer scalar.

[OpType](class_visualshadernodeswitch.md) **OP_TYPE_VECTOR_2D** = `3`

A 2D vector type.

[OpType](class_visualshadernodeswitch.md) **OP_TYPE_VECTOR_3D** = `4`

A 3D vector type.

[OpType](class_visualshadernodeswitch.md) **OP_TYPE_VECTOR_4D** = `5`

A 4D vector type.

[OpType](class_visualshadernodeswitch.md) **OP_TYPE_BOOLEAN** = `6`

A boolean type.

[OpType](class_visualshadernodeswitch.md) **OP_TYPE_TRANSFORM** = `7`

A transform type.

[OpType](class_visualshadernodeswitch.md) **OP_TYPE_MAX** = `8`

Represents the size of the [OpType](class_visualshadernodeswitch.md) enum.

----

## Property Descriptions

[OpType](class_visualshadernodeswitch.md) **op_type** = `0` [🔗](class_visualshadernodeswitch.md)

- |void| **set_op_type**(value\: [OpType](class_visualshadernodeswitch.md))
- [OpType](class_visualshadernodeswitch.md) **get_op_type**()

A type of operands and returned value.
