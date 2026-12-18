---
title: "PanoramaSkyMaterial"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_panoramaskymaterial.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_panoramaskymaterial.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_panoramaskymaterial.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3a13faa59dbf1b379cad1654efbb9f683c527da425f371f91d745a4413bcc47c
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PanoramaSkyMaterial

**Inherits:** [Material](class_material.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A material that provides a special texture to a [Sky](class_sky.md), usually an HDR panorama.

## Description

A resource referenced in a [Sky](class_sky.md) that is used to draw a background. **PanoramaSkyMaterial** functions similar to skyboxes in other engines, except it uses an equirectangular sky map instead of a [Cubemap](class_cubemap.md).

Using an HDR panorama is strongly recommended for accurate, high-quality reflections. Godot supports the Radiance HDR (`.hdr`) and OpenEXR (`.exr`) image formats for this purpose.

You can use [this tool](https://danilw.github.io/GLSL-howto/cubemap_to_panorama_js/cubemap_to_panorama.html) to convert a cubemap to an equirectangular sky map.

## Properties

| [float](class_float.md) | [energy_multiplier](class_panoramaskymaterial.md) | `1.0` |
| --- | --- | --- |
| [bool](class_bool.md) | [filter](class_panoramaskymaterial.md) | `true` |
| [Texture2D](class_texture2d.md) | [panorama](class_panoramaskymaterial.md) |  |

----

## Property Descriptions

[float](class_float.md) **energy_multiplier** = `1.0` [🔗](class_panoramaskymaterial.md)

- |void| **set_energy_multiplier**(value\: [float](class_float.md))
- [float](class_float.md) **get_energy_multiplier**()

The sky's overall brightness multiplier. Higher values result in a brighter sky.

----

[bool](class_bool.md) **filter** = `true` [🔗](class_panoramaskymaterial.md)

- |void| **set_filtering_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_filtering_enabled**()

A boolean value to determine if the background texture should be filtered or not.

----

[Texture2D](class_texture2d.md) **panorama** [🔗](class_panoramaskymaterial.md)

- |void| **set_panorama**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_panorama**()

[Texture2D](class_texture2d.md) to be applied to the **PanoramaSkyMaterial**.
