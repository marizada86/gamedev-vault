---
title: "FogMaterial"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_fogmaterial.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_fogmaterial.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_fogmaterial.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 187cdf845c8584b661f1f342ab90f0fdfc48bfded38525025581f557a055ac7b
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# FogMaterial

**Inherits:** [Material](class_material.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A material that controls how volumetric fog is rendered, to be assigned to a [FogVolume](class_fogvolume.md).

## Description

A [Material](class_material.md) resource that can be used by [FogVolume](class_fogvolume.md)s to draw volumetric effects.

If you need more advanced effects, use a custom [fog shader](../tutorials/shaders/shader_reference/fog_shader.md).

## Properties

| [Color](class_color.md) | [albedo](class_fogmaterial.md) | `Color(1, 1, 1, 1)` |
| --- | --- | --- |
| [float](class_float.md) | [density](class_fogmaterial.md) | `1.0` |
| [Texture3D](class_texture3d.md) | [density_texture](class_fogmaterial.md) |  |
| [float](class_float.md) | [edge_fade](class_fogmaterial.md) | `0.1` |
| [Color](class_color.md) | [emission](class_fogmaterial.md) | `Color(0, 0, 0, 1)` |
| [float](class_float.md) | [height_falloff](class_fogmaterial.md) | `0.0` |

----

## Property Descriptions

[Color](class_color.md) **albedo** = `Color(1, 1, 1, 1)` [🔗](class_fogmaterial.md)

- |void| **set_albedo**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_albedo**()

The single-scattering [Color](class_color.md) of the [FogVolume](class_fogvolume.md). Internally, [albedo](class_fogmaterial.md) is converted into single-scattering, which is additively blended with other [FogVolume](class_fogvolume.md)s and the [Environment.volumetric_fog_albedo](class_environment.md).

----

[float](class_float.md) **density** = `1.0` [🔗](class_fogmaterial.md)

- |void| **set_density**(value\: [float](class_float.md))
- [float](class_float.md) **get_density**()

The density of the [FogVolume](class_fogvolume.md). Denser objects are more opaque, but may suffer from under-sampling artifacts that look like stripes. Negative values can be used to subtract fog from other [FogVolume](class_fogvolume.md)s or global volumetric fog.

**Note:** Due to limited precision, [density](class_fogmaterial.md) values between `-0.001` and `0.001` (exclusive) act like `0.0`. This does not apply to [Environment.volumetric_fog_density](class_environment.md).

----

[Texture3D](class_texture3d.md) **density_texture** [🔗](class_fogmaterial.md)

- |void| **set_density_texture**(value\: [Texture3D](class_texture3d.md))
- [Texture3D](class_texture3d.md) **get_density_texture**()

The 3D texture that is used to scale the [density](class_fogmaterial.md) of the [FogVolume](class_fogvolume.md). This can be used to vary fog density within the [FogVolume](class_fogvolume.md) with any kind of static pattern. For animated effects, consider using a custom [fog shader](../tutorials/shaders/shader_reference/fog_shader.md).

----

[float](class_float.md) **edge_fade** = `0.1` [🔗](class_fogmaterial.md)

- |void| **set_edge_fade**(value\: [float](class_float.md))
- [float](class_float.md) **get_edge_fade**()

The hardness of the edges of the [FogVolume](class_fogvolume.md). A higher value will result in softer edges, while a lower value will result in harder edges.

----

[Color](class_color.md) **emission** = `Color(0, 0, 0, 1)` [🔗](class_fogmaterial.md)

- |void| **set_emission**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_emission**()

The [Color](class_color.md) of the light emitted by the [FogVolume](class_fogvolume.md). Emitted light will not cast light or shadows on other objects, but can be useful for modulating the [Color](class_color.md) of the [FogVolume](class_fogvolume.md) independently from light sources.

----

[float](class_float.md) **height_falloff** = `0.0` [🔗](class_fogmaterial.md)

- |void| **set_height_falloff**(value\: [float](class_float.md))
- [float](class_float.md) **get_height_falloff**()

The rate by which the height-based fog decreases in density as height increases in world space. A high falloff will result in a sharp transition, while a low falloff will result in a smoother transition. A value of `0.0` results in uniform-density fog. The height threshold is determined by the height of the associated [FogVolume](class_fogvolume.md).
