---
title: "Color3"
tags:
  - roblox
  - roblox/api/datatype
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/datatypes/Color3.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/datatypes/Color3.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/datatypes/Color3
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1dce7769264368b3b01b6cc8dd3479fae5855ccfc02c2dca42f5a44c40551eab
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Color3

A color value comprised of red, green, and blue components.

- **Kind:** datatype

## Description

The [`Datatype.Color3`](Color3.md) data type describes a color using red, green, and blue
components in the range of 0 to 1. Unlike the [`Datatype.BrickColor`](BrickColor.md) data type
which describes named colors, [`Datatype.Color3`](Color3.md) is used for precise coloring
of objects on screen through properties like [`Class.BasePart.Color`](../classes/BasePart.md) and
[`Class.GuiObject.BackgroundColor3`](../classes/GuiObject.md).

## Constructors

### Color3.new

Returns a [`Datatype.Color3`](Color3.md) with the given red, green, and blue values.

Returns a [`Datatype.Color3`](Color3.md) with the given red, green, and blue values.
The parameters should be within the range of 0 to 1.

- **Code samples:** datatype-Color3-new

**Parameters**

- `red` (`number`, default `0`) — The red component of the color, from 0 to 1.
- `green` (`number`, default `0`) — The green component of the color, from 0 to 1.
- `blue` (`number`, default `0`) — The blue component of the color, from 0 to 1.

### Color3.fromRGB

Returns a [`Datatype.Color3`](Color3.md) from given components within the range of 0
to 255.

Creates a [`Datatype.Color3`](Color3.md) with the given red, green, and blue
components. Unlike most other [`Datatype.Color3`](Color3.md) functions, the parameters
for this function should be within the range of 0 to 255.

- **Code samples:** datatype-Color3-fromRGB

**Parameters**

- `red` (`number`, default `0`) — The red component of the color, from 0 to 255.
- `green` (`number`, default `0`) — The green component of the color, from 0 to 255.
- `blue` (`number`, default `0`) — The blue component of the color, from 0 to 255.

### Color3.fromHSV

Returns a [`Datatype.Color3`](Color3.md) from the given hue, saturation, and value
components.

Creates a [`Datatype.Color3`](Color3.md) with the given hue, saturation, and value. The
parameters should be within the range of 0 to 1.

- **Code samples:** datatype-Color3-fromHSV

**Parameters**

- `hue` (`number`) — The hue of the color, from 0 to 1.
- `saturation` (`number`) — The saturation of the color, from 0 to 1.
- `value` (`number`) — The value (brightness) of the color, from 0 to 1.

### Color3.fromHex

Returns a [`Datatype.Color3`](Color3.md) from a given hex value.

Returns a new [`Datatype.Color3`](Color3.md) from a six- or three-character hexadecimal
format, case insensitive. A preceding hashtag (`#`) is ignored, if
present. This function interprets the given string as a typical web hex
color in the format `RRGGBB` or `RGB` (shorthand for `RRGGBB`). For
example, `#FFAA00` produces an orange color and is the same as `#FA0`.

- **Code samples:** datatype-Color3-fromHex

**Parameters**

- `hex` (`string`) — A three- or six-character hexadecimal color string, optionally prefixed with `#`.

## Properties

### Color3.R

The red value of the color.

The red value of the color.

- **Type:** `number`
- **Code samples:** datatype-Color3-R

### Color3.G

The green value of the color.

The green value of the color.

- **Type:** `number`
- **Code samples:** datatype-Color3-G

### Color3.B

The blue value of the color.

The blue value of the color.

- **Type:** `number`
- **Code samples:** datatype-Color3-B

### Color3.r

The red value of the color.

The red value of the color.

- **Type:** `number`
- **Deprecated:** This property is functionally equivalent to [`Datatype.Color3.R`](Color3.md).

### Color3.g

The green value of the color.

The green value of the color.

- **Type:** `number`
- **Deprecated:** This property is functionally equivalent to [`Datatype.Color3.G`](Color3.md).

### Color3.b

The blue value of the color.

The blue value of the color.

- **Type:** `number`
- **Deprecated:** This property is functionally equivalent to [`Datatype.Color3.B`](Color3.md).

## Methods

### Color3:Lerp

Returns a [`Datatype.Color3`](Color3.md) interpolated between two colors.

Returns a [`Datatype.Color3`](Color3.md) interpolated between two colors. The `alpha`
value should be within the range of 0 to 1.

- **Code samples:** datatype-Color3-Lerp

**Parameters**

- `color` (`Color3`) — The color to interpolate toward.
- `alpha` (`number`) — An interpolation value between 0 and 1, where 0 returns this color and 1 returns the target color.

**Returns**

- `Color3` — A Color3 interpolated between this color and the target color at the given alpha.

### Color3:ToHSV

Returns the hue, saturation, and value of a [`Datatype.Color3`](Color3.md).

Returns the hue, saturation, and value of a [`Datatype.Color3`](Color3.md). This
function is the inverse operation of the [`Datatype.Color3.fromHSV()`](Color3.md)
constructor.

- **Code samples:** datatype-Color3-ToHSV

**Returns**

- `number` — The hue of the color, in the range of 0 to 1.
- `number` — The saturation of the color, in the range of 0 to 1.
- `number` — The value (brightness) of the color, in the range of 0 to 1.

### Color3:ToHex

Returns the hex code of a [`Datatype.Color3`](Color3.md).

Converts the color to a six-character hexadecimal string representing the
color in the format `RRGGBB`. It is not prefixed with an octothorpe (`#`).

The returned string can be provided to [`Datatype.Color3.fromHex()`](Color3.md) to
produce the original color.

- **Code samples:** datatype-Color3-ToHex

**Returns**

- `string` — A six-character hexadecimal string representing the color in RRGGBB format, without a `#` prefix.

### Color3:GetLuminance

Returns the relative luminance of a [`Datatype.Color3`](Color3.md).

Returns the
[relative luminance](https://www.w3.org/TR/WCAG21/#dfn-relative-luminance)
of the color, following the WCAG 2.1 definition. The color's components
are treated as gamma-encoded sRGB and are clamped to the range of 0 to 1
before the calculation, so out-of-range (HDR) values behave like their
clamped equivalents.

- **Code samples:** datatype-Color3-GetLuminance

**Returns**

- `number` — The relative luminance of the color, in the range of 0 to 1.

### Color3:GetContrastRatio

Returns the WCAG contrast ratio between a [`Datatype.Color3`](Color3.md) and another
color.

Returns the
[WCAG contrast ratio](https://www.w3.org/TR/WCAG21/#dfn-contrast-ratio)
between this color and `other`, based on their
[`Datatype.Color3:GetLuminance()`](Color3.md) values. A ratio of `1` means the colors
are indistinguishable from each other, and a ratio of `21` is the maximum
possible contrast (pure black against pure white). This function is
symmetric: `colorA:GetContrastRatio(colorB)` always equals
`colorB:GetContrastRatio(colorA)`.

- **Code samples:** datatype-Color3-GetContrastRatio

**Parameters**

- `other` (`Color3`) — The color to compare against.

**Returns**

- `number` — The contrast ratio between the two colors, in the range of 1 to 21.

### Color3:GetContrastingColor

Returns whichever candidate color has the highest contrast against a
[`Datatype.Color3`](Color3.md).

Compares this color against each of the given candidate colors using
[`Datatype.Color3:GetContrastRatio()`](Color3.md) and returns whichever candidate has
the highest contrast. If two or more candidates tie, the earliest one is
returned.

Called with no arguments, this is equivalent to calling it with pure black
(`Color3.new(0, 0, 0)`) followed by pure white (`Color3.new(1, 1, 1)`), so
a tie between them resolves to black.

- **Code samples:** datatype-Color3-GetContrastingColor

**Parameters**

- `...` (`Color3`) — The candidate colors to compare against this color. Defaults to pure black and pure white when no candidates are given.

**Returns**

- `Color3` — The candidate with the highest [`Datatype.Color3:GetContrastRatio()`](Color3.md) against this color.

### Color3:lerp

Returns a [`Datatype.Color3`](Color3.md) interpolated between two colors.

Returns a [`Datatype.Color3`](Color3.md) interpolated between two colors.

- **Deprecated:** This method is functionally equivalent to [`Datatype.Color3:Lerp()`](Color3.md).

**Parameters**

- `color` (`Color3`) — The color to interpolate toward.
- `alpha` (`number`) — An interpolation value between 0 and 1, where 0 returns this color and 1 returns the target color.

**Returns**

- `Color3` — A Color3 interpolated between this color and the target color at the given alpha.

## Functions

### Color3.toHSV

Returns the hue, saturation, and value of a [`Datatype.Color3`](Color3.md).

Returns the hue, saturation, and value of a [`Datatype.Color3`](Color3.md). This
function is the inverse operation of the [`Datatype.Color3.fromHSV()`](Color3.md)
constructor.

- **Deprecated:** This function is functionally equivalent to [`Datatype.Color3:ToHSV()`](Color3.md).

**Parameters**

- `color` (`Color3`) — The Color3 to convert to HSV.

**Returns**

- `number` — The hue of the color, in the range of 0 to 1.
- `number` — The saturation of the color, in the range of 0 to 1.
- `number` — The value (brightness) of the color, in the range of 0 to 1.
