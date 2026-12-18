---
title: "VisualShaderNodeUIntOp"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodeuintop.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodeuintop.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodeuintop.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3aa1f9a79e57a8536d07a5b3307e6695e843171bc1f9962da988fc9d459cd196
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeUIntOp

**Inherits:** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

An unsigned integer scalar operator to be used within the visual shader graph.

## Description

Applies [operator](class_visualshadernodeuintop.md) to two unsigned integer inputs: `a` and `b`.

## Properties

| [Operator](class_visualshadernodeuintop.md) | [operator](class_visualshadernodeuintop.md) | `0` |
| --- | --- | --- |

----

## Enumerations

enum **Operator**: [🔗](class_visualshadernodeuintop.md)

[Operator](class_visualshadernodeuintop.md) **OP_ADD** = `0`

Sums two numbers using `a + b`.

[Operator](class_visualshadernodeuintop.md) **OP_SUB** = `1`

Subtracts two numbers using `a - b`.

[Operator](class_visualshadernodeuintop.md) **OP_MUL** = `2`

Multiplies two numbers using `a * b`.

[Operator](class_visualshadernodeuintop.md) **OP_DIV** = `3`

Divides two numbers using `a / b`.

[Operator](class_visualshadernodeuintop.md) **OP_MOD** = `4`

Calculates the remainder of two numbers using `a % b`.

[Operator](class_visualshadernodeuintop.md) **OP_MAX** = `5`

Returns the greater of two numbers. Translates to `max(a, b)` in the Godot Shader Language.

[Operator](class_visualshadernodeuintop.md) **OP_MIN** = `6`

Returns the lesser of two numbers. Translates to `max(a, b)` in the Godot Shader Language.

[Operator](class_visualshadernodeuintop.md) **OP_BITWISE_AND** = `7`

Returns the result of bitwise `AND` operation on the integer. Translates to `a & b` in the Godot Shader Language.

[Operator](class_visualshadernodeuintop.md) **OP_BITWISE_OR** = `8`

Returns the result of bitwise `OR` operation for two integers. Translates to `a | b` in the Godot Shader Language.

[Operator](class_visualshadernodeuintop.md) **OP_BITWISE_XOR** = `9`

Returns the result of bitwise `XOR` operation for two integers. Translates to `a ^ b` in the Godot Shader Language.

[Operator](class_visualshadernodeuintop.md) **OP_BITWISE_LEFT_SHIFT** = `10`

Returns the result of bitwise left shift operation on the integer. Translates to `a << b` in the Godot Shader Language.

[Operator](class_visualshadernodeuintop.md) **OP_BITWISE_RIGHT_SHIFT** = `11`

Returns the result of bitwise right shift operation on the integer. Translates to `a >> b` in the Godot Shader Language.

[Operator](class_visualshadernodeuintop.md) **OP_ENUM_SIZE** = `12`

Represents the size of the [Operator](class_visualshadernodeuintop.md) enum.

----

## Property Descriptions

[Operator](class_visualshadernodeuintop.md) **operator** = `0` [🔗](class_visualshadernodeuintop.md)

- |void| **set_operator**(value\: [Operator](class_visualshadernodeuintop.md))
- [Operator](class_visualshadernodeuintop.md) **get_operator**()

An operator to be applied to the inputs.
