---
title: "VisualShaderNodeFloatOp"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodefloatop.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodefloatop.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodefloatop.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 385a102e992320f250ed9c448ae2b2523edc77cfbeadbc245cc0f552ed2d8e80
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeFloatOp

**Inherits:** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A floating-point scalar operator to be used within the visual shader graph.

## Description

Applies [operator](class_visualshadernodefloatop.md) to two floating-point inputs: `a` and `b`.

## Properties

| [Operator](class_visualshadernodefloatop.md) | [operator](class_visualshadernodefloatop.md) | `0` |
| --- | --- | --- |

----

## Enumerations

enum **Operator**: [🔗](class_visualshadernodefloatop.md)

[Operator](class_visualshadernodefloatop.md) **OP_ADD** = `0`

Sums two numbers using `a + b`.

[Operator](class_visualshadernodefloatop.md) **OP_SUB** = `1`

Subtracts two numbers using `a - b`.

[Operator](class_visualshadernodefloatop.md) **OP_MUL** = `2`

Multiplies two numbers using `a * b`.

[Operator](class_visualshadernodefloatop.md) **OP_DIV** = `3`

Divides two numbers using `a / b`.

[Operator](class_visualshadernodefloatop.md) **OP_MOD** = `4`

Calculates the remainder of two numbers. Translates to `mod(a, b)` in the Godot Shader Language.

[Operator](class_visualshadernodefloatop.md) **OP_POW** = `5`

Raises the `a` to the power of `b`. Translates to `pow(a, b)` in the Godot Shader Language.

[Operator](class_visualshadernodefloatop.md) **OP_MAX** = `6`

Returns the greater of two numbers. Translates to `max(a, b)` in the Godot Shader Language.

[Operator](class_visualshadernodefloatop.md) **OP_MIN** = `7`

Returns the lesser of two numbers. Translates to `min(a, b)` in the Godot Shader Language.

[Operator](class_visualshadernodefloatop.md) **OP_ATAN2** = `8`

Returns the arc-tangent of the parameters. Translates to `atan(a, b)` in the Godot Shader Language.

[Operator](class_visualshadernodefloatop.md) **OP_STEP** = `9`

Generates a step function by comparing `b`(x) to `a`(edge). Returns 0.0 if `x` is smaller than `edge` and otherwise 1.0. Translates to `step(a, b)` in the Godot Shader Language.

[Operator](class_visualshadernodefloatop.md) **OP_ENUM_SIZE** = `10`

Represents the size of the [Operator](class_visualshadernodefloatop.md) enum.

----

## Property Descriptions

[Operator](class_visualshadernodefloatop.md) **operator** = `0` [🔗](class_visualshadernodefloatop.md)

- |void| **set_operator**(value\: [Operator](class_visualshadernodefloatop.md))
- [Operator](class_visualshadernodefloatop.md) **get_operator**()

An operator to be applied to the inputs.
