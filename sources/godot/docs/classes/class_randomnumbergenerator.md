---
title: "RandomNumberGenerator"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_randomnumbergenerator.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_randomnumbergenerator.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_randomnumbergenerator.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c2165e7e867c650995f87b0c7f42eb52c8e54265220174d8244cb5c4f982d693
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# RandomNumberGenerator

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Provides methods for generating pseudo-random numbers.

## Description

RandomNumberGenerator is a class for generating pseudo-random numbers. It currently uses [PCG32](https://www.pcg-random.org/).

**Note:** The underlying algorithm is an implementation detail and should not be depended upon.

To generate a random float number (within a given range) based on a time-dependent seed:

```
var rng = RandomNumberGenerator.new()
func _ready():
    var my_random_number = rng.randf_range(-10.0, 10.0)
```

## Tutorials

- [Random number generation](../tutorials/math/random_number_generation.md)

## Properties

| [int](class_int.md) | [seed](class_randomnumbergenerator.md) | `0` |
| --- | --- | --- |
| [int](class_int.md) | [state](class_randomnumbergenerator.md) | `0` |

## Methods

| [int](class_int.md) | [rand_weighted](class_randomnumbergenerator.md)(weights\: [PackedFloat32Array](class_packedfloat32array.md)) |
| --- | --- |
| [float](class_float.md) | [randf](class_randomnumbergenerator.md)() |
| [float](class_float.md) | [randf_range](class_randomnumbergenerator.md)(from\: [float](class_float.md), to\: [float](class_float.md)) |
| [float](class_float.md) | [randfn](class_randomnumbergenerator.md)(mean\: [float](class_float.md) = 0.0, deviation\: [float](class_float.md) = 1.0) |
| [int](class_int.md) | [randi](class_randomnumbergenerator.md)() |
| [int](class_int.md) | [randi_range](class_randomnumbergenerator.md)(from\: [int](class_int.md), to\: [int](class_int.md)) |
| \|void\| | [randomize](class_randomnumbergenerator.md)() |

----

## Property Descriptions

[int](class_int.md) **seed** = `0` [🔗](class_randomnumbergenerator.md)

- |void| **set_seed**(value\: [int](class_int.md))
- [int](class_int.md) **get_seed**()

Initializes the random number generator state based on the given seed value. A given seed will give a reproducible sequence of pseudo-random numbers.

**Note:** The RNG does not have an avalanche effect, and can output similar random streams given similar seeds. Consider using a hash function to improve your seed quality if they're sourced externally.

**Note:** The default value of this property is pseudo-random, and changes when calling [randomize()](class_randomnumbergenerator.md). The `0` value documented here is a placeholder, and not the actual default seed.

**Note:** Setting this property produces a side effect of changing the internal [state](class_randomnumbergenerator.md), so make sure to initialize the seed *before* modifying the [state](class_randomnumbergenerator.md):

```
var rng = RandomNumberGenerator.new()
rng.seed = hash("Godot")
rng.state = 100 # Restore to some previously saved state.
```

----

[int](class_int.md) **state** = `0` [🔗](class_randomnumbergenerator.md)

- |void| **set_state**(value\: [int](class_int.md))
- [int](class_int.md) **get_state**()

The current state of the random number generator. Save and restore this property to restore the generator to a previous state:

```
var rng = RandomNumberGenerator.new()
print(rng.randf())
var saved_state = rng.state # Store current state.
print(rng.randf()) # Advance internal state.
rng.state = saved_state # Restore the state.
print(rng.randf()) # Prints the same value as previously.
```

**Note:** Do not set state to arbitrary values, since the random number generator requires the state to have certain qualities to behave properly. It should only be set to values that came from the state property itself. To initialize the random number generator with arbitrary input, use [seed](class_randomnumbergenerator.md) instead.

**Note:** The default value of this property is pseudo-random, and changes when calling [randomize()](class_randomnumbergenerator.md). The `0` value documented here is a placeholder, and not the actual default state.

----

## Method Descriptions

[int](class_int.md) **rand_weighted**(weights\: [PackedFloat32Array](class_packedfloat32array.md)) [🔗](class_randomnumbergenerator.md)

Returns a random integer between `0` and the size of the array that is passed as a parameter. Each value in the array should be a non-negative floating-point number that represents the relative likelihood that it will be returned as an index. A higher value means the value is more likely to be returned as an index, while a value of `0` means it will never be returned as an index.

For example, if `[0.5, 1, 1, 2]` is passed as a parameter, then the method is twice as likely to return `3` (the index of the value `2`) and twice as unlikely to return `0` (the index of the value `0.5`) compared to the indices `1` and `2`.

Prints an error and returns `-1` if the array is empty or contains any negative values.

```gdscript
var rng = RandomNumberGenerator.new()

var my_array = ["one", "two", "three", "four"]
var weights = PackedFloat32Array([0.5, 1, 1, 2])

# Prints one of the four elements in `my_array`.
# It is more likely to print "four", and less likely to print "one".
print(my_array[rng.rand_weighted(weights)])
```

----

[float](class_float.md) **randf**() [🔗](class_randomnumbergenerator.md)

Returns a pseudo-random float between `0.0` and `1.0` (inclusive).

----

[float](class_float.md) **randf_range**(from\: [float](class_float.md), to\: [float](class_float.md)) [🔗](class_randomnumbergenerator.md)

Returns a pseudo-random float between `from` and `to` (inclusive).

----

[float](class_float.md) **randfn**(mean\: [float](class_float.md) = 0.0, deviation\: [float](class_float.md) = 1.0) [🔗](class_randomnumbergenerator.md)

Returns a [normally-distributed](https://en.wikipedia.org/wiki/Normal_distribution), pseudo-random floating-point number from the specified `mean` and a standard `deviation`. This is also known as a Gaussian distribution.

**Note:** This method uses the [Box-Muller transform](https://en.wikipedia.org/wiki/Box%E2%80%93Muller_transform) algorithm.

----

[int](class_int.md) **randi**() [🔗](class_randomnumbergenerator.md)

Returns a pseudo-random 32-bit unsigned integer between `0` and `4294967295` (inclusive).

----

[int](class_int.md) **randi_range**(from\: [int](class_int.md), to\: [int](class_int.md)) [🔗](class_randomnumbergenerator.md)

Returns a pseudo-random 32-bit signed integer between `from` and `to` (inclusive).

----

|void| **randomize**() [🔗](class_randomnumbergenerator.md)

Sets up a time-based seed for this **RandomNumberGenerator** instance. Unlike the [@GlobalScope](class_@globalscope.md) random number generation functions, different **RandomNumberGenerator** instances can use different seeds.
