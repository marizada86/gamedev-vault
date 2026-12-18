---
title: "VisualShaderNodeVectorFunc"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodevectorfunc.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodevectorfunc.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodevectorfunc.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a725ed532d2611d30f0a554c6f972654ff4c47651a9819ad6bf0e796475bdff8
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeVectorFunc

**Inherits:** [VisualShaderNodeVectorBase](class_visualshadernodevectorbase.md) **<** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A vector function to be used within the visual shader graph.

## Description

A visual shader node able to perform different functions using vectors.

## Properties

| [Function](class_visualshadernodevectorfunc.md) | [function](class_visualshadernodevectorfunc.md) | `0` |
| --- | --- | --- |

----

## Enumerations

enum **Function**: [🔗](class_visualshadernodevectorfunc.md)

[Function](class_visualshadernodevectorfunc.md) **FUNC_NORMALIZE** = `0`

Normalizes the vector so that it has a length of `1` but points in the same direction.

[Function](class_visualshadernodevectorfunc.md) **FUNC_SATURATE** = `1`

Clamps the value between `0.0` and `1.0`.

[Function](class_visualshadernodevectorfunc.md) **FUNC_NEGATE** = `2`

Returns the opposite value of the parameter.

[Function](class_visualshadernodevectorfunc.md) **FUNC_RECIPROCAL** = `3`

Returns `1/vector`.

[Function](class_visualshadernodevectorfunc.md) **FUNC_ABS** = `4`

Returns the absolute value of the parameter.

[Function](class_visualshadernodevectorfunc.md) **FUNC_ACOS** = `5`

Returns the arc-cosine of the parameter.

[Function](class_visualshadernodevectorfunc.md) **FUNC_ACOSH** = `6`

Returns the inverse hyperbolic cosine of the parameter.

[Function](class_visualshadernodevectorfunc.md) **FUNC_ASIN** = `7`

Returns the arc-sine of the parameter.

[Function](class_visualshadernodevectorfunc.md) **FUNC_ASINH** = `8`

Returns the inverse hyperbolic sine of the parameter.

[Function](class_visualshadernodevectorfunc.md) **FUNC_ATAN** = `9`

Returns the arc-tangent of the parameter.

[Function](class_visualshadernodevectorfunc.md) **FUNC_ATANH** = `10`

Returns the inverse hyperbolic tangent of the parameter.

[Function](class_visualshadernodevectorfunc.md) **FUNC_CEIL** = `11`

Finds the nearest integer that is greater than or equal to the parameter.

[Function](class_visualshadernodevectorfunc.md) **FUNC_COS** = `12`

Returns the cosine of the parameter.

[Function](class_visualshadernodevectorfunc.md) **FUNC_COSH** = `13`

Returns the hyperbolic cosine of the parameter.

[Function](class_visualshadernodevectorfunc.md) **FUNC_DEGREES** = `14`

Converts a quantity in radians to degrees.

[Function](class_visualshadernodevectorfunc.md) **FUNC_EXP** = `15`

Base-e Exponential.

[Function](class_visualshadernodevectorfunc.md) **FUNC_EXP2** = `16`

Base-2 Exponential.

[Function](class_visualshadernodevectorfunc.md) **FUNC_FLOOR** = `17`

Finds the nearest integer less than or equal to the parameter.

[Function](class_visualshadernodevectorfunc.md) **FUNC_FRACT** = `18`

Computes the fractional part of the argument.

[Function](class_visualshadernodevectorfunc.md) **FUNC_INVERSE_SQRT** = `19`

Returns the inverse of the square root of the parameter.

[Function](class_visualshadernodevectorfunc.md) **FUNC_LOG** = `20`

Natural logarithm.

[Function](class_visualshadernodevectorfunc.md) **FUNC_LOG2** = `21`

Base-2 logarithm.

[Function](class_visualshadernodevectorfunc.md) **FUNC_RADIANS** = `22`

Converts a quantity in degrees to radians.

[Function](class_visualshadernodevectorfunc.md) **FUNC_ROUND** = `23`

Finds the nearest integer to the parameter.

[Function](class_visualshadernodevectorfunc.md) **FUNC_ROUNDEVEN** = `24`

Finds the nearest even integer to the parameter.

[Function](class_visualshadernodevectorfunc.md) **FUNC_SIGN** = `25`

Extracts the sign of the parameter, i.e. returns `-1` if the parameter is negative, `1` if it's positive and `0` otherwise.

[Function](class_visualshadernodevectorfunc.md) **FUNC_SIN** = `26`

Returns the sine of the parameter.

[Function](class_visualshadernodevectorfunc.md) **FUNC_SINH** = `27`

Returns the hyperbolic sine of the parameter.

[Function](class_visualshadernodevectorfunc.md) **FUNC_SQRT** = `28`

Returns the square root of the parameter.

[Function](class_visualshadernodevectorfunc.md) **FUNC_TAN** = `29`

Returns the tangent of the parameter.

[Function](class_visualshadernodevectorfunc.md) **FUNC_TANH** = `30`

Returns the hyperbolic tangent of the parameter.

[Function](class_visualshadernodevectorfunc.md) **FUNC_TRUNC** = `31`

Returns a value equal to the nearest integer to the parameter whose absolute value is not larger than the absolute value of the parameter.

[Function](class_visualshadernodevectorfunc.md) **FUNC_ONEMINUS** = `32`

Returns `1.0 - vector`.

[Function](class_visualshadernodevectorfunc.md) **FUNC_MAX** = `33`

Represents the size of the [Function](class_visualshadernodevectorfunc.md) enum.

----

## Property Descriptions

[Function](class_visualshadernodevectorfunc.md) **function** = `0` [🔗](class_visualshadernodevectorfunc.md)

- |void| **set_function**(value\: [Function](class_visualshadernodevectorfunc.md))
- [Function](class_visualshadernodevectorfunc.md) **get_function**()

The function to be performed.
