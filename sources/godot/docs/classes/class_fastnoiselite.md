---
title: "FastNoiseLite"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_fastnoiselite.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_fastnoiselite.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_fastnoiselite.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d88d81495676fbaac7c6aad8e997da75c1008ef1c8cc5b5c9ad62175f58fac85
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# FastNoiseLite

**Inherits:** [Noise](class_noise.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Generates noise using the FastNoiseLite library.

## Description

This class generates noise using the FastNoiseLite library, which is a collection of several noise algorithms including Cellular, Perlin, Value, and more.

Most generated noise values are in the range of `[-1, 1]`, but not always. Some of the cellular noise algorithms return results above `1`.

## Properties

| [CellularDistanceFunction](class_fastnoiselite.md) | [cellular_distance_function](class_fastnoiselite.md) | `0` |
| --- | --- | --- |
| [float](class_float.md) | [cellular_jitter](class_fastnoiselite.md) | `1.0` |
| [CellularReturnType](class_fastnoiselite.md) | [cellular_return_type](class_fastnoiselite.md) | `1` |
| [float](class_float.md) | [domain_warp_amplitude](class_fastnoiselite.md) | `30.0` |
| [bool](class_bool.md) | [domain_warp_enabled](class_fastnoiselite.md) | `false` |
| [float](class_float.md) | [domain_warp_fractal_gain](class_fastnoiselite.md) | `0.5` |
| [float](class_float.md) | [domain_warp_fractal_lacunarity](class_fastnoiselite.md) | `6.0` |
| [int](class_int.md) | [domain_warp_fractal_octaves](class_fastnoiselite.md) | `5` |
| [DomainWarpFractalType](class_fastnoiselite.md) | [domain_warp_fractal_type](class_fastnoiselite.md) | `1` |
| [float](class_float.md) | [domain_warp_frequency](class_fastnoiselite.md) | `0.05` |
| [DomainWarpType](class_fastnoiselite.md) | [domain_warp_type](class_fastnoiselite.md) | `0` |
| [float](class_float.md) | [fractal_gain](class_fastnoiselite.md) | `0.5` |
| [float](class_float.md) | [fractal_lacunarity](class_fastnoiselite.md) | `2.0` |
| [int](class_int.md) | [fractal_octaves](class_fastnoiselite.md) | `5` |
| [float](class_float.md) | [fractal_ping_pong_strength](class_fastnoiselite.md) | `2.0` |
| [FractalType](class_fastnoiselite.md) | [fractal_type](class_fastnoiselite.md) | `1` |
| [float](class_float.md) | [fractal_weighted_strength](class_fastnoiselite.md) | `0.0` |
| [float](class_float.md) | [frequency](class_fastnoiselite.md) | `0.01` |
| [NoiseType](class_fastnoiselite.md) | [noise_type](class_fastnoiselite.md) | `1` |
| [Vector3](class_vector3.md) | [offset](class_fastnoiselite.md) | `Vector3(0, 0, 0)` |
| [int](class_int.md) | [seed](class_fastnoiselite.md) | `0` |

----

## Enumerations

enum **NoiseType**: [🔗](class_fastnoiselite.md)

[NoiseType](class_fastnoiselite.md) **TYPE_VALUE** = `5`

A lattice of points are assigned random values then interpolated based on neighboring values.

[NoiseType](class_fastnoiselite.md) **TYPE_VALUE_CUBIC** = `4`

Similar to value noise ([TYPE_VALUE](class_fastnoiselite.md)), but slower. Has more variance in peaks and valleys.

Cubic noise can be used to avoid certain artifacts when using value noise to create a bumpmap. In general, you should always use this mode if the value noise is being used for a heightmap or bumpmap.

[NoiseType](class_fastnoiselite.md) **TYPE_PERLIN** = `3`

A lattice of random gradients. Their dot products are interpolated to obtain values in between the lattices.

[NoiseType](class_fastnoiselite.md) **TYPE_CELLULAR** = `2`

Cellular includes both Worley noise and Voronoi diagrams which creates various regions of the same value.

[NoiseType](class_fastnoiselite.md) **TYPE_SIMPLEX** = `0`

As opposed to [TYPE_PERLIN](class_fastnoiselite.md), gradients exist in a simplex lattice rather than a grid lattice, avoiding directional artifacts. Internally uses FastNoiseLite's OpenSimplex2 noise type.

[NoiseType](class_fastnoiselite.md) **TYPE_SIMPLEX_SMOOTH** = `1`

Modified, higher quality version of [TYPE_SIMPLEX](class_fastnoiselite.md), but slower. Internally uses FastNoiseLite's OpenSimplex2S noise type.

----

enum **FractalType**: [🔗](class_fastnoiselite.md)

[FractalType](class_fastnoiselite.md) **FRACTAL_NONE** = `0`

No fractal noise.

[FractalType](class_fastnoiselite.md) **FRACTAL_FBM** = `1`

Method using Fractional Brownian Motion to combine octaves into a fractal.

[FractalType](class_fastnoiselite.md) **FRACTAL_RIDGED** = `2`

Method of combining octaves into a fractal resulting in a "ridged" look.

[FractalType](class_fastnoiselite.md) **FRACTAL_PING_PONG** = `3`

Method of combining octaves into a fractal with a ping pong effect.

----

enum **CellularDistanceFunction**: [🔗](class_fastnoiselite.md)

[CellularDistanceFunction](class_fastnoiselite.md) **DISTANCE_EUCLIDEAN** = `0`

Euclidean distance to the nearest point.

[CellularDistanceFunction](class_fastnoiselite.md) **DISTANCE_EUCLIDEAN_SQUARED** = `1`

Squared Euclidean distance to the nearest point.

[CellularDistanceFunction](class_fastnoiselite.md) **DISTANCE_MANHATTAN** = `2`

Manhattan distance (taxicab metric) to the nearest point.

[CellularDistanceFunction](class_fastnoiselite.md) **DISTANCE_HYBRID** = `3`

Blend of [DISTANCE_EUCLIDEAN](class_fastnoiselite.md) and [DISTANCE_MANHATTAN](class_fastnoiselite.md) to give curved cell boundaries.

----

enum **CellularReturnType**: [🔗](class_fastnoiselite.md)

[CellularReturnType](class_fastnoiselite.md) **RETURN_CELL_VALUE** = `0`

The cellular distance function will return the same value for all points within a cell.

[CellularReturnType](class_fastnoiselite.md) **RETURN_DISTANCE** = `1`

The cellular distance function will return a value determined by the distance to the nearest point.

[CellularReturnType](class_fastnoiselite.md) **RETURN_DISTANCE2** = `2`

The cellular distance function returns the distance to the second-nearest point.

[CellularReturnType](class_fastnoiselite.md) **RETURN_DISTANCE2_ADD** = `3`

The distance to the nearest point is added to the distance to the second-nearest point.

[CellularReturnType](class_fastnoiselite.md) **RETURN_DISTANCE2_SUB** = `4`

The distance to the nearest point is subtracted from the distance to the second-nearest point.

[CellularReturnType](class_fastnoiselite.md) **RETURN_DISTANCE2_MUL** = `5`

The distance to the nearest point is multiplied with the distance to the second-nearest point.

[CellularReturnType](class_fastnoiselite.md) **RETURN_DISTANCE2_DIV** = `6`

The distance to the nearest point is divided by the distance to the second-nearest point.

----

enum **DomainWarpType**: [🔗](class_fastnoiselite.md)

[DomainWarpType](class_fastnoiselite.md) **DOMAIN_WARP_SIMPLEX** = `0`

The domain is warped using the simplex noise algorithm.

[DomainWarpType](class_fastnoiselite.md) **DOMAIN_WARP_SIMPLEX_REDUCED** = `1`

The domain is warped using a simplified version of the simplex noise algorithm.

[DomainWarpType](class_fastnoiselite.md) **DOMAIN_WARP_BASIC_GRID** = `2`

The domain is warped using a simple noise grid (not as smooth as the other methods, but more performant).

----

enum **DomainWarpFractalType**: [🔗](class_fastnoiselite.md)

[DomainWarpFractalType](class_fastnoiselite.md) **DOMAIN_WARP_FRACTAL_NONE** = `0`

No fractal noise for warping the space.

[DomainWarpFractalType](class_fastnoiselite.md) **DOMAIN_WARP_FRACTAL_PROGRESSIVE** = `1`

Warping the space progressively, octave for octave, resulting in a more "liquified" distortion.

[DomainWarpFractalType](class_fastnoiselite.md) **DOMAIN_WARP_FRACTAL_INDEPENDENT** = `2`

Warping the space independently for each octave, resulting in a more chaotic distortion.

----

## Property Descriptions

[CellularDistanceFunction](class_fastnoiselite.md) **cellular_distance_function** = `0` [🔗](class_fastnoiselite.md)

- |void| **set_cellular_distance_function**(value\: [CellularDistanceFunction](class_fastnoiselite.md))
- [CellularDistanceFunction](class_fastnoiselite.md) **get_cellular_distance_function**()

Determines how the distance to the nearest/second-nearest point is computed.

----

[float](class_float.md) **cellular_jitter** = `1.0` [🔗](class_fastnoiselite.md)

- |void| **set_cellular_jitter**(value\: [float](class_float.md))
- [float](class_float.md) **get_cellular_jitter**()

Maximum distance a point can move off of its grid position. Set to `0` for an even grid.

----

[CellularReturnType](class_fastnoiselite.md) **cellular_return_type** = `1` [🔗](class_fastnoiselite.md)

- |void| **set_cellular_return_type**(value\: [CellularReturnType](class_fastnoiselite.md))
- [CellularReturnType](class_fastnoiselite.md) **get_cellular_return_type**()

Return type from cellular noise calculations.

----

[float](class_float.md) **domain_warp_amplitude** = `30.0` [🔗](class_fastnoiselite.md)

- |void| **set_domain_warp_amplitude**(value\: [float](class_float.md))
- [float](class_float.md) **get_domain_warp_amplitude**()

Sets the maximum warp distance from the origin.

----

[bool](class_bool.md) **domain_warp_enabled** = `false` [🔗](class_fastnoiselite.md)

- |void| **set_domain_warp_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_domain_warp_enabled**()

If enabled, another FastNoiseLite instance is used to warp the space, resulting in a distortion of the noise.

----

[float](class_float.md) **domain_warp_fractal_gain** = `0.5` [🔗](class_fastnoiselite.md)

- |void| **set_domain_warp_fractal_gain**(value\: [float](class_float.md))
- [float](class_float.md) **get_domain_warp_fractal_gain**()

Determines the strength of each subsequent layer of the noise which is used to warp the space.

A low value places more emphasis on the lower frequency base layers, while a high value puts more emphasis on the higher frequency layers.

----

[float](class_float.md) **domain_warp_fractal_lacunarity** = `6.0` [🔗](class_fastnoiselite.md)

- |void| **set_domain_warp_fractal_lacunarity**(value\: [float](class_float.md))
- [float](class_float.md) **get_domain_warp_fractal_lacunarity**()

The change in frequency between octaves, also known as "lacunarity", of the fractal noise which warps the space. Increasing this value results in higher octaves, producing noise with finer details and a rougher appearance.

----

[int](class_int.md) **domain_warp_fractal_octaves** = `5` [🔗](class_fastnoiselite.md)

- |void| **set_domain_warp_fractal_octaves**(value\: [int](class_int.md))
- [int](class_int.md) **get_domain_warp_fractal_octaves**()

The number of noise layers that are sampled to get the final value for the fractal noise which warps the space.

----

[DomainWarpFractalType](class_fastnoiselite.md) **domain_warp_fractal_type** = `1` [🔗](class_fastnoiselite.md)

- |void| **set_domain_warp_fractal_type**(value\: [DomainWarpFractalType](class_fastnoiselite.md))
- [DomainWarpFractalType](class_fastnoiselite.md) **get_domain_warp_fractal_type**()

The method for combining octaves into a fractal which is used to warp the space.

----

[float](class_float.md) **domain_warp_frequency** = `0.05` [🔗](class_fastnoiselite.md)

- |void| **set_domain_warp_frequency**(value\: [float](class_float.md))
- [float](class_float.md) **get_domain_warp_frequency**()

Frequency of the noise which warps the space. Low frequency results in smooth noise while high frequency results in rougher, more granular noise.

----

[DomainWarpType](class_fastnoiselite.md) **domain_warp_type** = `0` [🔗](class_fastnoiselite.md)

- |void| **set_domain_warp_type**(value\: [DomainWarpType](class_fastnoiselite.md))
- [DomainWarpType](class_fastnoiselite.md) **get_domain_warp_type**()

The warp algorithm.

----

[float](class_float.md) **fractal_gain** = `0.5` [🔗](class_fastnoiselite.md)

- |void| **set_fractal_gain**(value\: [float](class_float.md))
- [float](class_float.md) **get_fractal_gain**()

Determines the strength of each subsequent layer of noise in fractal noise.

A low value places more emphasis on the lower frequency base layers, while a high value puts more emphasis on the higher frequency layers.

----

[float](class_float.md) **fractal_lacunarity** = `2.0` [🔗](class_fastnoiselite.md)

- |void| **set_fractal_lacunarity**(value\: [float](class_float.md))
- [float](class_float.md) **get_fractal_lacunarity**()

Frequency multiplier between subsequent octaves. Increasing this value results in higher octaves producing noise with finer details and a rougher appearance.

----

[int](class_int.md) **fractal_octaves** = `5` [🔗](class_fastnoiselite.md)

- |void| **set_fractal_octaves**(value\: [int](class_int.md))
- [int](class_int.md) **get_fractal_octaves**()

The number of noise layers that are sampled to get the final value for fractal noise types.

----

[float](class_float.md) **fractal_ping_pong_strength** = `2.0` [🔗](class_fastnoiselite.md)

- |void| **set_fractal_ping_pong_strength**(value\: [float](class_float.md))
- [float](class_float.md) **get_fractal_ping_pong_strength**()

Sets the strength of the fractal ping pong type.

----

[FractalType](class_fastnoiselite.md) **fractal_type** = `1` [🔗](class_fastnoiselite.md)

- |void| **set_fractal_type**(value\: [FractalType](class_fastnoiselite.md))
- [FractalType](class_fastnoiselite.md) **get_fractal_type**()

The method for combining octaves into a fractal.

----

[float](class_float.md) **fractal_weighted_strength** = `0.0` [🔗](class_fastnoiselite.md)

- |void| **set_fractal_weighted_strength**(value\: [float](class_float.md))
- [float](class_float.md) **get_fractal_weighted_strength**()

Higher weighting means higher octaves have less impact if lower octaves have a large impact.

----

[float](class_float.md) **frequency** = `0.01` [🔗](class_fastnoiselite.md)

- |void| **set_frequency**(value\: [float](class_float.md))
- [float](class_float.md) **get_frequency**()

The frequency for all noise types. Low frequency results in smooth noise while high frequency results in rougher, more granular noise.

----

[NoiseType](class_fastnoiselite.md) **noise_type** = `1` [🔗](class_fastnoiselite.md)

- |void| **set_noise_type**(value\: [NoiseType](class_fastnoiselite.md))
- [NoiseType](class_fastnoiselite.md) **get_noise_type**()

The noise algorithm used.

----

[Vector3](class_vector3.md) **offset** = `Vector3(0, 0, 0)` [🔗](class_fastnoiselite.md)

- |void| **set_offset**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_offset**()

Translate the noise input coordinates by the given [Vector3](class_vector3.md).

----

[int](class_int.md) **seed** = `0` [🔗](class_fastnoiselite.md)

- |void| **set_seed**(value\: [int](class_int.md))
- [int](class_int.md) **get_seed**()

The random number seed for all noise types.
