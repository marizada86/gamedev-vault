---
title: "VisualShaderNodeDerivativeFunc"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodederivativefunc.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodederivativefunc.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodederivativefunc.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d4c3ca2884b6564cafe4040b9eb38b8f47cc8275f76954b56298ad9242019a40
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeDerivativeFunc

**Inherits:** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Calculates a derivative within the visual shader graph.

## Description

This node is only available in `Fragment` and `Light` visual shaders.

## Properties

| [Function](class_visualshadernodederivativefunc.md) | [function](class_visualshadernodederivativefunc.md) | `0` |
| --- | --- | --- |
| [OpType](class_visualshadernodederivativefunc.md) | [op_type](class_visualshadernodederivativefunc.md) | `0` |
| [Precision](class_visualshadernodederivativefunc.md) | [precision](class_visualshadernodederivativefunc.md) | `0` |

----

## Enumerations

enum **OpType**: [🔗](class_visualshadernodederivativefunc.md)

[OpType](class_visualshadernodederivativefunc.md) **OP_TYPE_SCALAR** = `0`

A floating-point scalar.

[OpType](class_visualshadernodederivativefunc.md) **OP_TYPE_VECTOR_2D** = `1`

A 2D vector type.

[OpType](class_visualshadernodederivativefunc.md) **OP_TYPE_VECTOR_3D** = `2`

A 3D vector type.

[OpType](class_visualshadernodederivativefunc.md) **OP_TYPE_VECTOR_4D** = `3`

A 4D vector type.

[OpType](class_visualshadernodederivativefunc.md) **OP_TYPE_MAX** = `4`

Represents the size of the [OpType](class_visualshadernodederivativefunc.md) enum.

----

enum **Function**: [🔗](class_visualshadernodederivativefunc.md)

[Function](class_visualshadernodederivativefunc.md) **FUNC_SUM** = `0`

Sum of absolute derivative in `x` and `y`.

[Function](class_visualshadernodederivativefunc.md) **FUNC_X** = `1`

Derivative in `x` using local differencing.

[Function](class_visualshadernodederivativefunc.md) **FUNC_Y** = `2`

Derivative in `y` using local differencing.

[Function](class_visualshadernodederivativefunc.md) **FUNC_MAX** = `3`

Represents the size of the [Function](class_visualshadernodederivativefunc.md) enum.

----

enum **Precision**: [🔗](class_visualshadernodederivativefunc.md)

[Precision](class_visualshadernodederivativefunc.md) **PRECISION_NONE** = `0`

No precision is specified, the GPU driver is allowed to use whatever level of precision it chooses. This is the default option and is equivalent to using `dFdx()` or `dFdy()` in text shaders.

[Precision](class_visualshadernodederivativefunc.md) **PRECISION_COARSE** = `1`

The derivative will be calculated using the current fragment's neighbors (which may not include the current fragment). This tends to be faster than using [PRECISION_FINE](class_visualshadernodederivativefunc.md), but may not be suitable when more precision is needed. This is equivalent to using `dFdxCoarse()` or `dFdyCoarse()` in text shaders.

[Precision](class_visualshadernodederivativefunc.md) **PRECISION_FINE** = `2`

The derivative will be calculated using the current fragment and its immediate neighbors. This tends to be slower than using [PRECISION_COARSE](class_visualshadernodederivativefunc.md), but may be necessary when more precision is needed. This is equivalent to using `dFdxFine()` or `dFdyFine()` in text shaders.

[Precision](class_visualshadernodederivativefunc.md) **PRECISION_MAX** = `3`

Represents the size of the [Precision](class_visualshadernodederivativefunc.md) enum.

----

## Property Descriptions

[Function](class_visualshadernodederivativefunc.md) **function** = `0` [🔗](class_visualshadernodederivativefunc.md)

- |void| **set_function**(value\: [Function](class_visualshadernodederivativefunc.md))
- [Function](class_visualshadernodederivativefunc.md) **get_function**()

A derivative function type.

----

[OpType](class_visualshadernodederivativefunc.md) **op_type** = `0` [🔗](class_visualshadernodederivativefunc.md)

- |void| **set_op_type**(value\: [OpType](class_visualshadernodederivativefunc.md))
- [OpType](class_visualshadernodederivativefunc.md) **get_op_type**()

A type of operands and returned value.

----

[Precision](class_visualshadernodederivativefunc.md) **precision** = `0` [🔗](class_visualshadernodederivativefunc.md)

- |void| **set_precision**(value\: [Precision](class_visualshadernodederivativefunc.md))
- [Precision](class_visualshadernodederivativefunc.md) **get_precision**()

Sets the level of precision to use for the derivative function. When using the Compatibility renderer, this setting has no effect.
