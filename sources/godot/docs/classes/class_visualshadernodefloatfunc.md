---
title: "VisualShaderNodeFloatFunc"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodefloatfunc.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodefloatfunc.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodefloatfunc.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b549c1ac20cdb68f064301c7a78057bb59bdd9e66ab715deab03bf1d4171c3b8
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeFloatFunc

**Inherits:** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A scalar floating-point function to be used within the visual shader graph.

## Description

Accept a floating-point scalar (`x`) to the input port and transform it according to [function](class_visualshadernodefloatfunc.md).

## Properties

| [Function](class_visualshadernodefloatfunc.md) | [function](class_visualshadernodefloatfunc.md) | `13` |
| --- | --- | --- |

----

## Enumerations

enum **Function**: [🔗](class_visualshadernodefloatfunc.md)

[Function](class_visualshadernodefloatfunc.md) **FUNC_SIN** = `0`

Returns the sine of the parameter. Translates to `sin(x)` in the Godot Shader Language.

[Function](class_visualshadernodefloatfunc.md) **FUNC_COS** = `1`

Returns the cosine of the parameter. Translates to `cos(x)` in the Godot Shader Language.

[Function](class_visualshadernodefloatfunc.md) **FUNC_TAN** = `2`

Returns the tangent of the parameter. Translates to `tan(x)` in the Godot Shader Language.

[Function](class_visualshadernodefloatfunc.md) **FUNC_ASIN** = `3`

Returns the arc-sine of the parameter. Translates to `asin(x)` in the Godot Shader Language.

[Function](class_visualshadernodefloatfunc.md) **FUNC_ACOS** = `4`

Returns the arc-cosine of the parameter. Translates to `acos(x)` in the Godot Shader Language.

[Function](class_visualshadernodefloatfunc.md) **FUNC_ATAN** = `5`

Returns the arc-tangent of the parameter. Translates to `atan(x)` in the Godot Shader Language.

[Function](class_visualshadernodefloatfunc.md) **FUNC_SINH** = `6`

Returns the hyperbolic sine of the parameter. Translates to `sinh(x)` in the Godot Shader Language.

[Function](class_visualshadernodefloatfunc.md) **FUNC_COSH** = `7`

Returns the hyperbolic cosine of the parameter. Translates to `cosh(x)` in the Godot Shader Language.

[Function](class_visualshadernodefloatfunc.md) **FUNC_TANH** = `8`

Returns the hyperbolic tangent of the parameter. Translates to `tanh(x)` in the Godot Shader Language.

[Function](class_visualshadernodefloatfunc.md) **FUNC_LOG** = `9`

Returns the natural logarithm of the parameter. Translates to `log(x)` in the Godot Shader Language.

[Function](class_visualshadernodefloatfunc.md) **FUNC_EXP** = `10`

Returns the natural exponentiation of the parameter. Translates to `exp(x)` in the Godot Shader Language.

[Function](class_visualshadernodefloatfunc.md) **FUNC_SQRT** = `11`

Returns the square root of the parameter. Translates to `sqrt(x)` in the Godot Shader Language.

[Function](class_visualshadernodefloatfunc.md) **FUNC_ABS** = `12`

Returns the absolute value of the parameter. Translates to `abs(x)` in the Godot Shader Language.

[Function](class_visualshadernodefloatfunc.md) **FUNC_SIGN** = `13`

Extracts the sign of the parameter. Translates to `sign(x)` in the Godot Shader Language.

[Function](class_visualshadernodefloatfunc.md) **FUNC_FLOOR** = `14`

Finds the nearest integer less than or equal to the parameter. Translates to `floor(x)` in the Godot Shader Language.

[Function](class_visualshadernodefloatfunc.md) **FUNC_ROUND** = `15`

Finds the nearest integer to the parameter. Translates to `round(x)` in the Godot Shader Language.

[Function](class_visualshadernodefloatfunc.md) **FUNC_CEIL** = `16`

Finds the nearest integer that is greater than or equal to the parameter. Translates to `ceil(x)` in the Godot Shader Language.

[Function](class_visualshadernodefloatfunc.md) **FUNC_FRACT** = `17`

Computes the fractional part of the argument. Translates to `fract(x)` in the Godot Shader Language.

[Function](class_visualshadernodefloatfunc.md) **FUNC_SATURATE** = `18`

Clamps the value between `0.0` and `1.0` using `min(max(x, 0.0), 1.0)`.

[Function](class_visualshadernodefloatfunc.md) **FUNC_NEGATE** = `19`

Negates the `x` using `-(x)`.

[Function](class_visualshadernodefloatfunc.md) **FUNC_ACOSH** = `20`

Returns the arc-hyperbolic-cosine of the parameter. Translates to `acosh(x)` in the Godot Shader Language.

[Function](class_visualshadernodefloatfunc.md) **FUNC_ASINH** = `21`

Returns the arc-hyperbolic-sine of the parameter. Translates to `asinh(x)` in the Godot Shader Language.

[Function](class_visualshadernodefloatfunc.md) **FUNC_ATANH** = `22`

Returns the arc-hyperbolic-tangent of the parameter. Translates to `atanh(x)` in the Godot Shader Language.

[Function](class_visualshadernodefloatfunc.md) **FUNC_DEGREES** = `23`

Convert a quantity in radians to degrees. Translates to `degrees(x)` in the Godot Shader Language.

[Function](class_visualshadernodefloatfunc.md) **FUNC_EXP2** = `24`

Returns 2 raised by the power of the parameter. Translates to `exp2(x)` in the Godot Shader Language.

[Function](class_visualshadernodefloatfunc.md) **FUNC_INVERSE_SQRT** = `25`

Returns the inverse of the square root of the parameter. Translates to `inversesqrt(x)` in the Godot Shader Language.

[Function](class_visualshadernodefloatfunc.md) **FUNC_LOG2** = `26`

Returns the base 2 logarithm of the parameter. Translates to `log2(x)` in the Godot Shader Language.

[Function](class_visualshadernodefloatfunc.md) **FUNC_RADIANS** = `27`

Convert a quantity in degrees to radians. Translates to `radians(x)` in the Godot Shader Language.

[Function](class_visualshadernodefloatfunc.md) **FUNC_RECIPROCAL** = `28`

Finds reciprocal value of dividing 1 by `x` (i.e. `1 / x`).

[Function](class_visualshadernodefloatfunc.md) **FUNC_ROUNDEVEN** = `29`

Finds the nearest even integer to the parameter. Translates to `roundEven(x)` in the Godot Shader Language.

[Function](class_visualshadernodefloatfunc.md) **FUNC_TRUNC** = `30`

Returns a value equal to the nearest integer to `x` whose absolute value is not larger than the absolute value of `x`. Translates to `trunc(x)` in the Godot Shader Language.

[Function](class_visualshadernodefloatfunc.md) **FUNC_ONEMINUS** = `31`

Subtracts scalar `x` from 1 (i.e. `1 - x`).

[Function](class_visualshadernodefloatfunc.md) **FUNC_MAX** = `32`

Represents the size of the [Function](class_visualshadernodefloatfunc.md) enum.

----

## Property Descriptions

[Function](class_visualshadernodefloatfunc.md) **function** = `13` [🔗](class_visualshadernodefloatfunc.md)

- |void| **set_function**(value\: [Function](class_visualshadernodefloatfunc.md))
- [Function](class_visualshadernodefloatfunc.md) **get_function**()

A function to be applied to the scalar.
