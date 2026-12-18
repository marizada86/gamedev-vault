---
title: "GLTFTextureSampler"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_gltftexturesampler.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_gltftexturesampler.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_gltftexturesampler.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 63c6bf080a678e3c9d70f83fcecfedd17913e74de314fadf6d9453354d660664
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# GLTFTextureSampler

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Represents a glTF texture sampler

## Description

Represents a texture sampler as defined by the base glTF spec. Texture samplers in glTF specify how to sample data from the texture's base image, when rendering the texture on an object.

## Tutorials

- [Runtime file loading and saving](../tutorials/io/runtime_file_loading_and_saving.md)

## Properties

| [int](class_int.md) | [mag_filter](class_gltftexturesampler.md) | `9729` |
| --- | --- | --- |
| [int](class_int.md) | [min_filter](class_gltftexturesampler.md) | `9987` |
| [int](class_int.md) | [wrap_s](class_gltftexturesampler.md) | `10497` |
| [int](class_int.md) | [wrap_t](class_gltftexturesampler.md) | `10497` |

----

## Property Descriptions

[int](class_int.md) **mag_filter** = `9729` [🔗](class_gltftexturesampler.md)

- |void| **set_mag_filter**(value\: [int](class_int.md))
- [int](class_int.md) **get_mag_filter**()

Texture's magnification filter, used when texture appears larger on screen than the source image.

----

[int](class_int.md) **min_filter** = `9987` [🔗](class_gltftexturesampler.md)

- |void| **set_min_filter**(value\: [int](class_int.md))
- [int](class_int.md) **get_min_filter**()

Texture's minification filter, used when the texture appears smaller on screen than the source image.

----

[int](class_int.md) **wrap_s** = `10497` [🔗](class_gltftexturesampler.md)

- |void| **set_wrap_s**(value\: [int](class_int.md))
- [int](class_int.md) **get_wrap_s**()

Wrapping mode to use for S-axis (horizontal) texture coordinates.

----

[int](class_int.md) **wrap_t** = `10497` [🔗](class_gltftexturesampler.md)

- |void| **set_wrap_t**(value\: [int](class_int.md))
- [int](class_int.md) **get_wrap_t**()

Wrapping mode to use for T-axis (vertical) texture coordinates.
