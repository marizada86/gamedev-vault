---
title: "NumberRange"
tags:
  - roblox
  - roblox/api/datatype
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/datatypes/NumberRange.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/datatypes/NumberRange.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/datatypes/NumberRange
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 513c8c2e1d50c70896564ca3888bbd73af858a71fb7b157932e42f04750cffb3
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# NumberRange

Represents a range of numbers.

- **Kind:** datatype

## Description

The [`Datatype.NumberRange`](NumberRange.md) represents a range of numbers.

`NumberRange` stores its [`Datatype.NumberRange.Min`](NumberRange.md) and
[`Datatype.NumberRange.Max`](NumberRange.md) values as 32-bit floating-point numbers. Very large
numbers or numbers requiring high decimal precision may lose accuracy.

## Constructors

### NumberRange.new

Returns a new [`Datatype.NumberRange`](NumberRange.md) with the minimum and maximum set to
the `value`.

Returns a new [`Datatype.NumberRange`](NumberRange.md) with the minimum and maximum set to
the `value`.

- **Code samples:** datatype-NumberRange-new-Single

**Parameters**

- `value` (`number`) — The number that both the minimum and maximum of the range are set to.

### NumberRange.new

Returns a new [`Datatype.NumberRange`](NumberRange.md) with the provided `minimum` and
`maximum`.

Returns a new [`Datatype.NumberRange`](NumberRange.md) with the provided `minimum` and
`maximum`. The `minimum` must be less than or equal to `maximum`.

- **Code samples:** datatype-NumberRange-new-MinMax

**Parameters**

- `minimum` (`number`) — The lower bound of the range.
- `maximum` (`number`) — The upper bound of the range.

## Properties

### NumberRange.Min

The minimum value of the [`Datatype.NumberRange`](NumberRange.md).

The minimum value of the [`Datatype.NumberRange`](NumberRange.md), always less than or equal
to the maximum.

- **Type:** `number`
- **Code samples:** datatype-NumberRange-Min

### NumberRange.Max

The maximum value of the [`Datatype.NumberRange`](NumberRange.md).

The maximum value of the [`Datatype.NumberRange`](NumberRange.md), always greater than or
equal to the minimum.

- **Type:** `number`
- **Code samples:** datatype-NumberRange-Max
