---
title: "Sky"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_sky.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_sky.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_sky.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1eb4568075810d6d9d13e32c1242055a5c3aa4213db366a415527bb4b8ef0553
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Sky

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Defines a 3D environment's background by using a [Material](class_material.md).

## Description

The **Sky** class uses a [Material](class_material.md) to render a 3D environment's background and the light it emits by updating the reflection/radiance cubemaps.

## Properties

| [ProcessMode](class_sky.md) | [process_mode](class_sky.md) | `0` |
| --- | --- | --- |
| [RadianceSize](class_sky.md) | [radiance_size](class_sky.md) | `3` |
| [Material](class_material.md) | [sky_material](class_sky.md) |  |

----

## Enumerations

enum **RadianceSize**: [🔗](class_sky.md)

[RadianceSize](class_sky.md) **RADIANCE_SIZE_32** = `0`

Radiance texture size is 32×32 pixels.

[RadianceSize](class_sky.md) **RADIANCE_SIZE_64** = `1`

Radiance texture size is 64×64 pixels.

[RadianceSize](class_sky.md) **RADIANCE_SIZE_128** = `2`

Radiance texture size is 128×128 pixels.

[RadianceSize](class_sky.md) **RADIANCE_SIZE_256** = `3`

Radiance texture size is 256×256 pixels.

[RadianceSize](class_sky.md) **RADIANCE_SIZE_512** = `4`

Radiance texture size is 512×512 pixels.

[RadianceSize](class_sky.md) **RADIANCE_SIZE_1024** = `5`

Radiance texture size is 1024×1024 pixels.

[RadianceSize](class_sky.md) **RADIANCE_SIZE_2048** = `6`

Radiance texture size is 2048×2048 pixels.

[RadianceSize](class_sky.md) **RADIANCE_SIZE_MAX** = `7`

Represents the size of the [RadianceSize](class_sky.md) enum.

----

enum **ProcessMode**: [🔗](class_sky.md)

[ProcessMode](class_sky.md) **PROCESS_MODE_AUTOMATIC** = `0`

Automatically selects the appropriate process mode based on your sky shader. If your shader uses `TIME` or `POSITION`, this will use [PROCESS_MODE_REALTIME](class_sky.md). If your shader uses any of the `LIGHT_*` variables or any custom uniforms, this uses [PROCESS_MODE_INCREMENTAL](class_sky.md). Otherwise, this defaults to [PROCESS_MODE_QUALITY](class_sky.md).

[ProcessMode](class_sky.md) **PROCESS_MODE_QUALITY** = `1`

Uses high quality importance sampling to process the radiance map. In general, this results in much higher quality than [PROCESS_MODE_REALTIME](class_sky.md) but takes much longer to generate. This should not be used if you plan on changing the sky at runtime. If you are finding that the reflection is not blurry enough and is showing sparkles or fireflies, try increasing [ProjectSettings.rendering/reflections/sky_reflections/ggx_samples](class_projectsettings.md).

[ProcessMode](class_sky.md) **PROCESS_MODE_INCREMENTAL** = `2`

Uses the same high quality importance sampling to process the radiance map as [PROCESS_MODE_QUALITY](class_sky.md), but updates over several frames. The number of frames is determined by [ProjectSettings.rendering/reflections/sky_reflections/roughness_layers](class_projectsettings.md). Use this when you need highest quality radiance maps, but have a sky that updates slowly.

[ProcessMode](class_sky.md) **PROCESS_MODE_REALTIME** = `3`

Uses the fast filtering algorithm to process the radiance map. In general this results in lower quality, but substantially faster run times. If you need better quality, but still need to update the sky every frame, consider turning on [ProjectSettings.rendering/reflections/sky_reflections/fast_filter_high_quality](class_projectsettings.md).

**Note:** The fast filtering algorithm is limited to 256×256 cubemaps, so [radiance_size](class_sky.md) must be set to [RADIANCE_SIZE_256](class_sky.md). Otherwise, a warning is printed and the overridden radiance size is ignored.

----

## Property Descriptions

[ProcessMode](class_sky.md) **process_mode** = `0` [🔗](class_sky.md)

- |void| **set_process_mode**(value\: [ProcessMode](class_sky.md))
- [ProcessMode](class_sky.md) **get_process_mode**()

The method for generating the radiance map from the sky. The radiance map is a cubemap with increasingly blurry versions of the sky corresponding to different levels of roughness. Radiance maps can be expensive to calculate.

----

[RadianceSize](class_sky.md) **radiance_size** = `3` [🔗](class_sky.md)

- |void| **set_radiance_size**(value\: [RadianceSize](class_sky.md))
- [RadianceSize](class_sky.md) **get_radiance_size**()

The **Sky**'s radiance map size. The higher the radiance map size, the more detailed the lighting from the **Sky** will be.

**Note:** Some hardware will have trouble with higher radiance sizes, especially [RADIANCE_SIZE_512](class_sky.md) and above. Only use such high values on high-end hardware.

----

[Material](class_material.md) **sky_material** [🔗](class_sky.md)

- |void| **set_material**(value\: [Material](class_material.md))
- [Material](class_material.md) **get_material**()

[Material](class_material.md) used to draw the background. Can be [PanoramaSkyMaterial](class_panoramaskymaterial.md), [ProceduralSkyMaterial](class_proceduralskymaterial.md), [PhysicalSkyMaterial](class_physicalskymaterial.md), or even a [ShaderMaterial](class_shadermaterial.md) if you want to use your own custom shader.
