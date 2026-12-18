---
title: "Random"
tags:
  - roblox
  - roblox/api/datatype
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/datatypes/Random.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/datatypes/Random.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/datatypes/Random
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3c7ca5f58870f14737fa1724ca02409ea9907658f7134a38d7562895a4177ae7
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Random

Generates pseudorandom numbers and directions.

- **Kind:** datatype

## Description

The [`Datatype.Random`](Random.md) data type generates pseudorandom numbers and directions.

## Constructors

### Random.new

Returns a new pseudorandom generator using an optional seed.

Returns a new [`Datatype.Random`](Random.md) object. If you don't provide the seed
parameter, [`Datatype.Random`](Random.md) uses a seed from an internal entropy source.

If you provide a seed, it should be within the range [-9007199254740991,
9007199254740991], and [`Datatype.Random`](Random.md) will round it down to the nearest
integer. So seeds of 0, 0.99, and [`Library.math.random()`](../libraries/math.md) all produce
identical generators. If you need to generate a seed and store it for
later retrieval, use [`math.random(max)`](../libraries/math.md).

- **Code samples:** generating-random-seed

**Parameters**

- `seed` (`number`, default `nil`) — An optional number that initializes the pseudorandom number generator's internal state, truncated toward zero to a whole number. Should be within the range `[-9007199254740991, 9007199254740991]`; values outside this range are clamped to `0`.

## Methods

### Random:NextInteger

Returns a pseudorandom integer uniformly distributed over `[min, max]`.

Returns a pseudorandom integer uniformly distributed over `[min, max]`,
inclusive of both endpoints. If `min` is greater than `max`, the two
values are swapped so the call still succeeds. Both arguments are
truncated toward zero to whole numbers before sampling.

**Parameters**

- `min` (`number`) — The minimum integer value of the range (inclusive). Truncated toward zero to a whole number.
- `max` (`number`) — The maximum integer value of the range (inclusive). Truncated toward zero to a whole number.

**Returns**

- `number`

### Random:NextNumber

Returns a pseudorandom number uniformly distributed over `[0, 1]`.

Returns a uniform pseudorandom real number in the range of 0 to 1,
inclusive.

**Returns**

- `number` — A pseudorandom number uniformly distributed over [0, 1].

### Random:NextNumber

Returns a pseudorandom number uniformly distributed over `[min, max]`.

Returns a uniform pseudorandom real number in the range of `min` to `max`,
inclusive.

**Parameters**

- `min` (`number`) — The minimum value of the range (inclusive).
- `max` (`number`) — The maximum value of the range (inclusive).

**Returns**

- `number` — A pseudorandom number uniformly distributed over [min, max].

### Random:Shuffle

Uniformly shuffles a table in-place.

Uniformly shuffles the array part of `tb` in-place using `NextInteger` to
pick indices. If there are any `nil` "holes" in the array part of the
table, `Shuffle` throws an error, since shuffling could change the length.

The hash part of `tb` is ignored. No metamethods of `tb` are invoked.

The shuffle is defined to be a Fisher-Yates shuffle so the number of
`NextInteger` calls is guaranteed to be consistent between engine versions
for a given size of table.

**Parameters**

- `tb` (`table`) — The table whose array part is shuffled in-place.

**Returns**

- `()`

### Random:NextUnitVector

Returns a unit vector with a pseudorandom direction.

Returns a unit vector with a pseudorandom direction. Vectors returned from
this function are uniformly distributed over the unit sphere.

**Returns**

- `Vector3` — A unit vector with a pseudorandom direction.

### Random:Clone

Returns a new Random object with the same state as the original.

Returns a new [`Datatype.Random`](Random.md) object whose internal state is copied from
the original. After cloning, both the original and the clone produce the
same sequence of pseudorandom values going forward, but they advance
independently — consuming a value from one does not affect the other.

**Returns**

- `Random` — A new Random object with the same internal state as the original.
