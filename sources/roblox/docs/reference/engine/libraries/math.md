---
title: "math"
tags:
  - roblox
  - roblox/api/library
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/libraries/math.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/libraries/math.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/libraries/math
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4787e39135f264d9582f39579d8d206c1c41d1d476a534f731340d716d492b86
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# math

A library of math functions.

- **Kind:** library

## Description

This library is an interface to the standard C math library, providing all of
its functions inside the [`Library.math`](math.md) table.

## Properties

### math.e

The value of Euler's number, e.

The value of Euler's number, e.

- **Type:** `number`
- **Code samples:** math-e

### math.huge

Returns a value larger than or equal to any other numerical value (about
2<sup>1024</sup>).

Returns a value larger than or equal to any other numerical value (about
2<sup>1024</sup>). Dividing a positive number by zero yields this same
value.

- **Type:** `number`
- **Code samples:** math-huge

### math.nan

A NaN value, as defined by the IEEE 754 standard.

A NaN value, as defined by the IEEE 754 standard. Comparing directly to
`math.nan` will always return false; use [`Library.math.isnan()`](math.md) instead.

- **Type:** `number`
- **Code samples:** math-nan

### math.phi

The value of the golden ratio.

The value of the golden ratio.

- **Type:** `number`
- **Code samples:** math-phi

### math.pi

The value of pi.

The value of pi.

- **Type:** `number`
- **Code samples:** math-pi

### math.sqrt2

The value of the square root of 2.

The value of the square root of 2.

- **Type:** `number`
- **Code samples:** math-sqrt2

### math.tau

The value of tau, which is defined as `2 * math.pi`.

The value of tau, which is defined as `2 * math.pi`.

- **Type:** `number`
- **Code samples:** math-tau

## Functions

### math.abs

Returns the absolute value of `x`.

Returns the absolute value of `x`.

- **Code samples:** math-abs

**Parameters**

- `x` (`number`) — The number to return the absolute value of.

**Returns**

- `number` — The absolute value of `x`.

### math.acos

Returns the arc cosine of `x`.

Returns the arc cosine of `x`.

- **Code samples:** math-acos

**Parameters**

- `x` (`number`) — The cosine value, between `-1` and `1`.

**Returns**

- `number` — The angle in radians whose cosine is `x`, in the range `[0, pi]`.

### math.asin

Returns the arc sine of `x`.

Returns the arc sine of `x`.

- **Code samples:** math-asin

**Parameters**

- `x` (`number`) — The sine value, between `-1` and `1`.

**Returns**

- `number` — The angle in radians whose sine is `x`, in the range `[-pi/2, pi/2]`.

### math.atan

Returns the arc tangent of `x` in radians.

Returns the arc tangent of `x` in radians.

- **Code samples:** math-atan

**Parameters**

- `x` (`number`) — The value to compute the arc tangent of.

**Returns**

- `number` — The arc tangent of `x` in radians, in the range `[-pi/2, pi/2]`.

### math.atan2

Returns the arc tangent of `y`/`x` (in radians) while using the signs of
both parameters to find the quadrant of the result.

Returns the arc tangent of `y`/`x` (in radians) while using the signs of
both parameters to find the quadrant of the result. It also handles
correctly the case of `x` being zero.

- **Code samples:** math-atan2

**Parameters**

- `y` (`number`) — The **Y** coordinate.
- `x` (`number`) — The **X** coordinate.

**Returns**

- `number` — The arc tangent of `y`/`x` in radians, in the range `[-pi, pi]`.

### math.ceil

Returns the smallest integer larger than or equal to `x`.

Returns the smallest integer larger than or equal to `x`.

- **Code samples:** math-ceil

**Parameters**

- `x` (`number`) — The number to round up.

**Returns**

- `int` — The smallest integer greater than or equal to `x`.

### math.clamp

Returns a number between `min` and `max`, inclusive.

Returns a number between `min` and `max`, inclusive.

- **Code samples:** math-clamp

**Parameters**

- `x` (`number`) — The number to clamp.
- `min` (`number`) — The minimum value of the range.
- `max` (`number`) — The maximum value of the range; must be greater than or equal to `min`.

**Returns**

- `number` — `x` constrained to the range `[`min`, `max`]`.

### math.cos

Returns the cosine of `x`, assumed to be in radians.

Returns the cosine of `x`, assumed to be in radians.

- **Code samples:** math-cos

**Parameters**

- `x` (`number`) — The angle in radians.

**Returns**

- `number` — The cosine of `x`.

### math.cosh

Returns the hyperbolic cosine of `x`.

Returns the hyperbolic cosine of `x`.

- **Code samples:** math-cosh

**Parameters**

- `x` (`number`) — The number to compute the hyperbolic cosine of.

**Returns**

- `number` — The hyperbolic cosine of `x`.

### math.deg

Returns the angle `x` (given in radians) in degrees.

Returns the angle `x` (given in radians) in degrees.

- **Code samples:** math-deg

**Parameters**

- `x` (`number`) — The angle in radians to convert.

**Returns**

- `number` — The angle `x` converted to degrees.

### math.exp

Returns the value `e`^`x`.

Returns the value `e`^`x`.

- **Code samples:** math-exp

**Parameters**

- `x` (`number`) — The exponent.

**Returns**

- `number` — The value of `e` raised to the power `x`.

### math.floor

Returns the largest integer smaller than or equal to `x`.

Returns the largest integer smaller than or equal to `x`.

- **Code samples:** math-floor

**Parameters**

- `x` (`number`) — The number to round down.

**Returns**

- `int` — The largest integer less than or equal to `x`.

### math.fmod

Returns the remainder of the division of `x` by `y` that rounds the
quotient towards zero.

Returns the remainder of the division of `x` by `y` that rounds the
quotient towards zero.

- **Code samples:** math-fmod

**Parameters**

- `x` (`number`) — The dividend.
- `y` (`number`) — The divisor.

**Returns**

- `number` — The remainder of the division of `x` by `y`.

### math.frexp

Returns `m` and `e` such that `x` = `m`\*`2`^`e`.

Returns `m` and `e` such that `x` = `m`\*`2`^`e`. `e` is an integer and
the absolute value of `m` is in the range of `0.5` to `1` (inclusive of
`0.5` but exclusive of `1`), or zero when `x` is zero.

- **Code samples:** math-frexp

**Parameters**

- `x` (`number`) — The number to decompose into mantissa and exponent.

**Returns**

- `number` — The mantissa `m`, a value whose absolute value is in `[0.5, 1)` or zero.
- `int` — The exponent `e` such that `x = m * 2^e`.

### math.isfinite

Returns true if `x` is a finite number.

Returns true if `x` is a finite number, meaning it is neither NaN nor
positive or negative infinity (±[`Library.math.huge`](math.md)).

- **Code samples:** math-isfinite

**Parameters**

- `x` (`number`) — The number to test.

**Returns**

- `boolean` — True if `x` is neither NaN nor infinity, false otherwise.

### math.isinf

Returns true if `x` is positive or negative infinity and false otherwise.

Returns true if `x` is positive or negative infinity
(±[`Library.math.huge`](math.md)) and false otherwise.

- **Code samples:** math-isinf

**Parameters**

- `x` (`number`) — The number to test.

**Returns**

- `boolean` — True if `x` is positive or negative infinity, false otherwise.

### math.isnan

Returns true if `x` is not a number (NaN) and false otherwise.

Returns true if `x` is not a number (NaN) and false otherwise.

- **Code samples:** math-isnan

**Parameters**

- `x` (`number`) — The number to test.

**Returns**

- `boolean` — True if `x` is NaN, false otherwise.

### math.ldexp

Returns `x`\*`2`^`e` (`e` should be an integer).

Returns `x`\*`2`^`e` (`e` should be an integer).

- **Code samples:** math-ldexp

**Parameters**

- `x` (`number`) — The mantissa value.
- `e` (`int`) — The integer exponent.

**Returns**

- `number` — The value `x * 2^e`.

### math.lerp

Returns the linear interpolation between `a` and `b`.

Returns the linear interpolation between `a` and `b` based on the factor
`t`.

This function uses the formula `a`+`(b-a)`\*`t`. `t` is typically between
`0` and `1` but values outside this range are acceptable.

- **Code samples:** math-lerp

**Parameters**

- `a` (`number`) — The starting value.
- `b` (`number`) — The ending value.
- `t` (`number`) — The interpolation factor, typically between `0` and `1`.

**Returns**

- `number` — The interpolated value between `a` and `b`.

### math.log

Returns the logarithm of `x` using the given base.

Returns the logarithm of `x` using the given base, or the mathematical
constant `e` if no base is provided (natural logarithm).

- **Code samples:** math-log

**Parameters**

- `x` (`number`) — The number to compute the logarithm of.
- `base` (`number`, default `2.7182818`) — The base of the logarithm, the constant `e` by default.

**Returns**

- `number` — The logarithm of `x` in the given base.

### math.log10

Returns the base-10 logarithm of `x`.

Returns the base-10 logarithm of `x`.

- **Code samples:** math-log10

**Parameters**

- `x` (`number`) — The number to compute the base-10 logarithm of.

**Returns**

- `number` — The base-10 logarithm of `x`.

### math.map

Returns the value of `x` mapped from one range to another.

Returns a value that represents `x` mapped linearly from the input range
(`inmin` to `inmax`) to the output range (`outmin` to `outmax`). This is
achieved by determining the relative position of `x` within the input
range and applying that ratio to the output range.

- **Code samples:** math-map

**Parameters**

- `x` (`number`) — The number to be mapped.
- `inmin` (`number`) — The lower bound of the input range.
- `inmax` (`number`) — The upper bound of the input range.
- `outmin` (`number`) — The lower bound of the output range.
- `outmax` (`number`) — The upper bound of the output range.

**Returns**

- `number` — The value of `x` mapped to the output range.

### math.max

Returns the maximum value among the numbers passed to the function.

Returns the maximum value among the numbers passed to the function.

- **Code samples:** math-max

**Parameters**

- `x` (`number`) — The first number to compare.
- `...` (`number`) — Additional numbers to compare.

**Returns**

- `number` — The largest value among all arguments.

### math.min

Returns the minimum value among the numbers passed to the function.

Returns the minimum value among the numbers passed to the function.

- **Code samples:** math-min

**Parameters**

- `x` (`number`) — The first number to compare.
- `...` (`number`) — Additional numbers to compare.

**Returns**

- `number` — The smallest value among all arguments.

### math.modf

Returns two numbers: the integral part of `x` and the fractional part of
`x`.

Returns two numbers: the integral part of `x` and the fractional part of
`x`.

- **Code samples:** math-modf

**Parameters**

- `x` (`number`) — The number to split into integral and fractional parts.

**Returns**

- `number` — The integral part of `x`.
- `number` — The fractional part of `x`.

### math.noise

Returns a Perlin noise value.

Returns a Perlin noise value. The returned value is most often between the
range of `-1` to `1` (inclusive) but sometimes may be outside that range;
if the interval is critical to you, use `Library.math.clamp(noise, -1, 1)`
on the output.

If you leave arguments out, they will be interpreted as zero, so
[`Library.math.noise(1.158)`](math.md) is equivalent to
`Library.math.noise(1.158, 0, 0)` and `Library.math.noise(1.158, 5.723)`
is equivalent to `Library.math.noise(1.158, 5.723, 0)`.

Note that this function uses a Perlin noise algorithm to assign fixed
values to coordinates. For example, `Library.math.noise(1.158, 5.723)`
will always return `0.48397532105446` (to 14 digits) and
`Library.math.noise(1.158, 6)` will always return `0.15315161645412`.

If `x`, `y`, and `z` are all integers, the return value will be `0`. For
fractional values of `x`, `y`, and `z`, the return value changes smoothly
and in practice stays between about `-0.9` and `0.9`. For coordinates that
are close to each other, the return values will also be close to each
other.

The noise repeats with a period of `256` on each axis, so
`Library.math.noise(x, y, z)` and `Library.math.noise(x + 256, y, z)`
return the same value, apart from a small rounding error.

- **Code samples:** math-noise

**Parameters**

- `x` (`number`) — The **X** coordinate of the sample point.
- `y` (`number`, default `0`) — The **Y** coordinate of the sample point.
- `z` (`number`, default `0`) — The **Z** coordinate of the sample point.

**Returns**

- `number` — A Perlin noise value, typically between `-1` and `1`.

### math.pow

Returns `x`^`y`.

Returns `x`^`y` (you can also use the expression `x`^`y` to compute this
value).

- **Code samples:** math-pow

**Parameters**

- `x` (`number`) — The base value.
- `y` (`number`) — The exponent value.

**Returns**

- `number` — The value `x` raised to the power `y`.

### math.rad

Returns the angle `x` (given in degrees) in radians.

Returns the angle `x` (given in degrees) in radians.

- **Code samples:** math-rad

**Parameters**

- `x` (`number`) — The angle in degrees to convert.

**Returns**

- `number` — The angle `x` converted to radians.

### math.random

Returns a random number within the range provided.

When called without arguments, returns a uniform pseudo-random real number
in the range of `0` to `1` (inclusive of `0` but exclusive of `1`).

When called with an integer number `m`, returns a uniform pseudo-random
integer in the range of `1` to `m`, inclusive.

When called with two integer numbers `m` and `n`, returns a uniform
pseudo-random integer in the range of `m` to `n`, inclusive.

If the range contains no integers, such as `math.random(0)` or
`math.random(5, 1)`, the function raises an "interval is empty" error.

Internally, this uses a 32-bit PCG (Permuted Congruential Generator) which
achieves excellent statistical performance and makes its output hard to
predict.

- **Code samples:** math-random

**Parameters**

- `m` (`number`) — When used alone, the upper bound of the integer range, which must be at least `1` (the lower bound is `1`). When used with `n`, the lower bound.
- `n` (`number`) — The upper bound of the integer range. Must be at least `m`.

**Returns**

- `number` — A pseudo-random number within the specified range.

### math.randomseed

Sets `x` as the seed for the pseudo-random generator.

Sets `x` as the seed for the pseudo-random generator: equal seeds produce
equal sequences of numbers.

- **Code samples:** math-randomseed

**Parameters**

- `x` (`number`) — The seed value for the pseudo-random number generator.

**Returns**

- `()`

### math.round

Returns the integer with the smallest difference between it and the given
number.

Returns the integer with the smallest difference between it and the given
number. For example, the value `5.8` returns `6`.

For values like `0.5` that are equidistant to two integers, the value with
the greater difference between it and zero is chosen. In other words, the
function "rounds away from zero" such that `0.5` rounds to `1` and `-0.5`
rounds to `-1`.

- **Code samples:** math-round

**Parameters**

- `x` (`number`) — The value to be rounded.

**Returns**

- `number` — The nearest integer to `x`, rounding away from zero for midpoints.

### math.sign

Returns `-1` if `x` is less than `0`, `0` if `x` equals `0`, or `1` if `x`
is greater than `0`.

Returns `-1` if `x` is less than `0`, `0` if `x` equals `0`, or `1` if `x`
is greater than `0`.

- **Code samples:** math-sign

**Parameters**

- `x` (`number`) — The number to determine the sign of.

**Returns**

- `int` — `-1` if `x` is negative, `0` if `x` is zero, or `1` if `x` is positive.

### math.sin

Returns the sine of `x`, assumed to be in radians.

Returns the sine of `x`, assumed to be in radians.

- **Code samples:** math-sin

**Parameters**

- `x` (`number`) — The angle in radians.

**Returns**

- `number` — The sine of `x`.

### math.sinh

Returns the hyperbolic sine of `x`.

Returns the hyperbolic sine of `x`.

- **Code samples:** math-sinh

**Parameters**

- `x` (`number`) — The number to compute the hyperbolic sine of.

**Returns**

- `number` — The hyperbolic sine of `x`.

### math.sqrt

Returns the square root of `x`.

Returns the square root of `x`. You can also use the expression `x`^`0.5`
to compute this value.

- **Code samples:** math-sqrt

**Parameters**

- `x` (`number`) — The number to compute the square root of.

**Returns**

- `number` — The square root of `x`.

### math.tan

Returns the tangent of `x`, assumed to be in radians.

Returns the tangent of `x`, assumed to be in radians.

- **Code samples:** math-tan

**Parameters**

- `x` (`number`) — The angle in radians.

**Returns**

- `number` — The tangent of `x`.

### math.tanh

Returns the hyperbolic tangent of `x`.

Returns the hyperbolic tangent of `x`.

- **Code samples:** math-tanh

**Parameters**

- `x` (`number`) — The number to compute the hyperbolic tangent of.

**Returns**

- `number` — The hyperbolic tangent of `x`.
