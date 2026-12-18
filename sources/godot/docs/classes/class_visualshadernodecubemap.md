---
title: "VisualShaderNodeCubemap"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodecubemap.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodecubemap.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodecubemap.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 532f1c7300305fa934171ce60b75289a57a7a37a831331951c3bdb878d1e3508
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeCubemap

**Inherits:** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A [Cubemap](class_cubemap.md) sampling node to be used within the visual shader graph.

## Description

Translated to `texture(cubemap, vec3)` in the shader language. Returns a color vector and alpha channel as scalar.

## Properties

| [TextureLayered](class_texturelayered.md) | [cube_map](class_visualshadernodecubemap.md) |  |
| --- | --- | --- |
| [Source](class_visualshadernodecubemap.md) | [source](class_visualshadernodecubemap.md) | `0` |
| [TextureType](class_visualshadernodecubemap.md) | [texture_type](class_visualshadernodecubemap.md) | `0` |

----

## Enumerations

enum **Source**: [🔗](class_visualshadernodecubemap.md)

[Source](class_visualshadernodecubemap.md) **SOURCE_TEXTURE** = `0`

Use the [Cubemap](class_cubemap.md) set via [cube_map](class_visualshadernodecubemap.md). If this is set to [source](class_visualshadernodecubemap.md), the `samplerCube` port is ignored.

[Source](class_visualshadernodecubemap.md) **SOURCE_PORT** = `1`

Use the [Cubemap](class_cubemap.md) sampler reference passed via the `samplerCube` port. If this is set to [source](class_visualshadernodecubemap.md), the [cube_map](class_visualshadernodecubemap.md) texture is ignored.

[Source](class_visualshadernodecubemap.md) **SOURCE_MAX** = `2`

Represents the size of the [Source](class_visualshadernodecubemap.md) enum.

----

enum **TextureType**: [🔗](class_visualshadernodecubemap.md)

[TextureType](class_visualshadernodecubemap.md) **TYPE_DATA** = `0`

No hints are added to the uniform declaration.

[TextureType](class_visualshadernodecubemap.md) **TYPE_COLOR** = `1`

Adds `source_color` as hint to the uniform declaration for proper conversion from nonlinear sRGB encoding to linear encoding.

[TextureType](class_visualshadernodecubemap.md) **TYPE_NORMAL_MAP** = `2`

Adds `hint_normal` as hint to the uniform declaration, which internally converts the texture for proper usage as normal map.

[TextureType](class_visualshadernodecubemap.md) **TYPE_MAX** = `3`

Represents the size of the [TextureType](class_visualshadernodecubemap.md) enum.

----

## Property Descriptions

[TextureLayered](class_texturelayered.md) **cube_map** [🔗](class_visualshadernodecubemap.md)

- |void| **set_cube_map**(value\: [TextureLayered](class_texturelayered.md))
- [TextureLayered](class_texturelayered.md) **get_cube_map**()

The [Cubemap](class_cubemap.md) texture to sample when using [SOURCE_TEXTURE](class_visualshadernodecubemap.md) as [source](class_visualshadernodecubemap.md).

----

[Source](class_visualshadernodecubemap.md) **source** = `0` [🔗](class_visualshadernodecubemap.md)

- |void| **set_source**(value\: [Source](class_visualshadernodecubemap.md))
- [Source](class_visualshadernodecubemap.md) **get_source**()

Defines which source should be used for the sampling.

----

[TextureType](class_visualshadernodecubemap.md) **texture_type** = `0` [🔗](class_visualshadernodecubemap.md)

- |void| **set_texture_type**(value\: [TextureType](class_visualshadernodecubemap.md))
- [TextureType](class_visualshadernodecubemap.md) **get_texture_type**()

Defines the type of data provided by the source texture.
