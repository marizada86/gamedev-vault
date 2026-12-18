---
title: "Vector3int16"
tags:
  - roblox
  - roblox/api/datatype
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/datatypes/Vector3int16.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/datatypes/Vector3int16.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/datatypes/Vector3int16
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5d5d0c167b1f07064147096ea21a29f3481feded3070bdad38d463310301b8bb
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Vector3int16

A Vector3 with signed 16-bit integers for components.

- **Kind:** datatype

## Description

The [`Datatype.Vector3int16`](Vector3int16.md) data type represents a vector in 3D space with a
**signed 16-bit integer** for its components. It is similar to
[`Datatype.Vector3`](Vector3.md) in that it allows for the same arithmetic operations, but
it lacks commonly used vector functions.

[`Datatype.Vector3int16`](Vector3int16.md) should **not** be confused with:

- [`Datatype.Vector3`](Vector3.md), a **more precise** and complete implementation for 3D
  vectors.
- [`Datatype.Vector2int16`](Vector2int16.md), a similar implementation for 2D vectors.

For each component:

- The **lower** bound is -2<sup>15</sup>, or **-32,768**.
- The **upper** bound is 2<sup>15</sup> &minus; 1, or **32,767**.

###### Converting to Vector3

To convert a [`Datatype.Vector3int16`](Vector3int16.md) to a [`Datatype.Vector3`](Vector3.md), construct a
[`Datatype.Vector3`](Vector3.md) by passing each **component** of the
[`Datatype.Vector3int16`](Vector3int16.md) to [`Datatype.Vector3.new()`](Vector3.md):

```lua
local vector3int16 = Vector3int16.new(1, 2, 3)
local vector3 = Vector3.new(vector3int16.X, vector3int16.Y, vector3int16.Z)
print(vector3)  --> 1, 2, 3
```

Do **not** pass an entire [`Datatype.Vector3int16`](Vector3int16.md) to [`Datatype.Vector3.new()`](Vector3.md),
as the constructor interprets a [`Datatype.Vector3int16`](Vector3int16.md) as a `0` within its
parameters **without producing an error**. This can lead to silent logic
errors if you do something like:

```lua
local vector3int16 = Vector3int16.new(1, 2, 3)
local vector3 = Vector3.new(vector3int16)
print(vector3)  --> 0, 0, 0
```

###### Math Operations

The following math operations are valid for the [`Datatype.Vector3int16`](Vector3int16.md) data
type. For all operations, be mindful of the bounds associated with signed
16-bit integers, described earlier.

<table>
  <thead>
    <tr>
      <td>Operation</td>
      <td>Description</td>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>Datatype.Vector3int16</code>&nbsp;<code>+</code>&nbsp;<code>Datatype.Vector3int16</code></td>
      <td>Produces a <code>Datatype.Vector3int16</code> whose components are the sum of the operands' respective components.</td>
    </tr>
    <tr>
      <td><code>Datatype.Vector3int16</code>&nbsp;<code>-</code>&nbsp;<code>Datatype.Vector3int16</code></td>
      <td>Produces a <code>Datatype.Vector3int16</code> whose components are the difference of the operands' respective components.</td>
    </tr>
    <tr>
      <td><code>Datatype.Vector3int16</code>&nbsp;<code>*</code>&nbsp;<code>Datatype.Vector3int16</code></td>
      <td>Produces a <code>Datatype.Vector3int16</code> whose components are the product of the operands' respective components.</td>
    </tr>
    <tr>
      <td><code>Datatype.Vector3int16</code>&nbsp;<code>/</code>&nbsp;<code>Datatype.Vector3int16</code></td>
      <td>Produces a <code>Datatype.Vector3int16</code> whose components are the quotient of the operands' respective components. The results of the
    division are rounded down.</td>
    </tr>
    <tr>
      <td><code>Datatype.Vector3int16</code>&nbsp;<code>*</code>&nbsp;<code>number</code></td>
      <td>Produces a <code>Datatype.Vector3int16</code> whose components are the product of the respective <code>Datatype.Vector3int16</code> components and the number (factor). This operation is commutative.</td>
    </tr>
    <tr>
      <td><code>Datatype.Vector3int16</code>&nbsp;<code>/</code>&nbsp;<code>number</code></td>
      <td>Produces a <code>Datatype.Vector3int16</code> whose components are the quotient of the respective <code>Datatype.Vector3int16</code> components and the number (divisor). The results of the
    division are rounded toward zero.</td>
    </tr>
  </tbody>
</table>

## Constructors

### Vector3int16.new

Returns a new [`Datatype.Vector3int16`](Vector3int16.md) from the given `x`, `y`, and `z`
components.

Returns a new [`Datatype.Vector3int16`](Vector3int16.md) from the given x, y and z
components. Non-integer components are rounded down.

The components must fall within the range [-2<sup>15</sup>,
2<sup>15</sup>). If outside this range, integer overflow may occur. For
example, providing 32,768 (equal to 2<sup>15</sup>) as a component
overflows the 16-bit integer, and so the component will be -32,768 (equal
to -2<sup>15</sup>) instead.

- **Code samples:** datatype-Vector3int16-new

**Parameters**

- `x` (`number`, default `0`) — The `x`-coordinate of the vector, rounded down to a signed 16-bit integer.
- `y` (`number`, default `0`) — The `y`-coordinate of the vector, rounded down to a signed 16-bit integer.
- `z` (`number`, default `0`) — The `z`-coordinate of the vector, rounded down to a signed 16-bit integer.

## Properties

### Vector3int16.X

The x-coordinate of the [`Datatype.Vector3int16`](Vector3int16.md).

The x-coordinate of the [`Datatype.Vector3int16`](Vector3int16.md), also accessible in its
lower-case variant.

- **Type:** `number`

### Vector3int16.Y

The y-coordinate of the [`Datatype.Vector3int16`](Vector3int16.md).

The y-coordinate of the [`Datatype.Vector3int16`](Vector3int16.md), also accessible in its
lower-case variant.

- **Type:** `number`

### Vector3int16.Z

The z-coordinate of the [`Datatype.Vector3int16`](Vector3int16.md).

The z-coordinate of the [`Datatype.Vector3int16`](Vector3int16.md), also accessible in its
lower-case variant.

- **Type:** `number`

### Vector3int16.x

The x-coordinate of the [`Datatype.Vector3int16`](Vector3int16.md).

The x-coordinate of the [`Datatype.Vector3int16`](Vector3int16.md).

- **Type:** `number`
- **Deprecated:** This property is functionally equivalent to [`Datatype.Vector3int16.X`](Vector3int16.md).

### Vector3int16.y

The y-coordinate of the [`Datatype.Vector3int16`](Vector3int16.md).

The y-coordinate of the [`Datatype.Vector3int16`](Vector3int16.md).

- **Type:** `number`
- **Deprecated:** This property is functionally equivalent to [`Datatype.Vector3int16.Y`](Vector3int16.md).

### Vector3int16.z

The z-coordinate of the [`Datatype.Vector3int16`](Vector3int16.md).

The z-coordinate of the [`Datatype.Vector3int16`](Vector3int16.md).

- **Type:** `number`
- **Deprecated:** This property is functionally equivalent to [`Datatype.Vector3int16.Z`](Vector3int16.md).

## Math operations

### +

Produces a [`Datatype.Vector3int16`](Vector3int16.md) whose components are the sum of the
operands' respective components.

Produces a [`Datatype.Vector3int16`](Vector3int16.md) whose components are the sum of the
operands' respective components. Be mindful of the bounds associated with
signed 16-bit integers, described earlier.

- **operation:** +
- **type_a:** Vector3int16
- **type_b:** Vector3int16
- **return_type:** Vector3int16

### -

Produces a [`Datatype.Vector3int16`](Vector3int16.md) whose components are the difference of
the operands' respective components.

Produces a [`Datatype.Vector3int16`](Vector3int16.md) whose components are the difference of
the operands' respective components. Be mindful of the bounds associated
with signed 16-bit integers, described earlier.

- **operation:** -
- **type_a:** Vector3int16
- **type_b:** Vector3int16
- **return_type:** Vector3int16

### *

Produces a [`Datatype.Vector3int16`](Vector3int16.md) whose components are the product of the
operands' respective components.

Produces a [`Datatype.Vector3int16`](Vector3int16.md) whose components are the product of the
operands' respective components. Be mindful of the bounds associated with
signed 16-bit integers, described earlier.

- **operation:** *
- **type_a:** Vector3int16
- **type_b:** Vector3int16
- **return_type:** Vector3int16

### /

Produces a [`Datatype.Vector3int16`](Vector3int16.md) whose components are the quotient of
the operands' respective components. The results of the division are
rounded down.

Produces a [`Datatype.Vector3int16`](Vector3int16.md) whose components are the quotient of
the operands' respective components. The results of the division are
rounded down. Be mindful of the bounds associated with signed 16-bit
integers, described earlier.

- **operation:** /
- **type_a:** Vector3int16
- **type_b:** Vector3int16
- **return_type:** Vector3int16

### *

Produces a [`Datatype.Vector3int16`](Vector3int16.md) whose components are the product of the
respective [`Datatype.Vector3int16`](Vector3int16.md) components and the number (factor).
This operation is commutative.

Produces a [`Datatype.Vector3int16`](Vector3int16.md) whose components are the product of the
respective [`Datatype.Vector3int16`](Vector3int16.md) components and the number (factor).
This operation is commutative. Be mindful of the bounds associated with
signed 16-bit integers, described earlier.

- **operation:** *
- **type_a:** Vector3int16
- **type_b:** number
- **return_type:** Vector3int16

### /

Produces a [`Datatype.Vector3int16`](Vector3int16.md) whose components are the quotient of
the respective [`Datatype.Vector3int16`](Vector3int16.md) components and the number
(divisor). The results of the division are rounded toward zero.

Produces a [`Datatype.Vector3int16`](Vector3int16.md) whose components are the quotient of
the respective [`Datatype.Vector3int16`](Vector3int16.md) components and the number
(divisor). The results of the division are rounded toward zero. Be mindful
of the bounds associated with signed 16-bit integers, described earlier.

- **operation:** /
- **type_a:** Vector3int16
- **type_b:** number
- **return_type:** Vector3int16
