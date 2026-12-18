---
title: "VisualShaderNodeTexture"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodetexture.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodetexture.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodetexture.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 474b6dd2bc345a19dcb1ad6397544aaffe0188e096f03b0699523cdf5550eec9
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeTexture

**Inherits:** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Performs a 2D texture lookup within the visual shader graph.

## Description

Performs a lookup operation on the provided texture, with support for multiple texture sources to choose from.

## Properties

| [Source](class_visualshadernodetexture.md) | [source](class_visualshadernodetexture.md) | `0` |
| --- | --- | --- |
| [Texture2D](class_texture2d.md) | [texture](class_visualshadernodetexture.md) |  |
| [TextureType](class_visualshadernodetexture.md) | [texture_type](class_visualshadernodetexture.md) | `0` |

----

## Enumerations

enum **Source**: [🔗](class_visualshadernodetexture.md)

[Source](class_visualshadernodetexture.md) **SOURCE_TEXTURE** = `0`

Use the texture given as an argument for this function.

[Source](class_visualshadernodetexture.md) **SOURCE_SCREEN** = `1`

Use the current viewport's texture as the source.

[Source](class_visualshadernodetexture.md) **SOURCE_2D_TEXTURE** = `2`

Use the texture from this shader's texture built-in (e.g. a texture of a [Sprite2D](class_sprite2d.md)).

[Source](class_visualshadernodetexture.md) **SOURCE_2D_NORMAL** = `3`

Use the texture from this shader's normal map built-in.

[Source](class_visualshadernodetexture.md) **SOURCE_DEPTH** = `4`

Use the depth texture captured during the depth prepass. Only available when the depth prepass is used (i.e. in spatial shaders and in the forward_plus or gl_compatibility renderers).

[Source](class_visualshadernodetexture.md) **SOURCE_PORT** = `5`

Use the texture provided in the input port for this function.

[Source](class_visualshadernodetexture.md) **SOURCE_3D_NORMAL** = `6`

Use the normal buffer captured during the depth prepass. Only available when the normal-roughness buffer is available (i.e. in spatial shaders and in the forward_plus renderer).

[Source](class_visualshadernodetexture.md) **SOURCE_ROUGHNESS** = `7`

Use the roughness buffer captured during the depth prepass. Only available when the normal-roughness buffer is available (i.e. in spatial shaders and in the forward_plus renderer).

[Source](class_visualshadernodetexture.md) **SOURCE_MAX** = `8`

Represents the size of the [Source](class_visualshadernodetexture.md) enum.

----

enum **TextureType**: [🔗](class_visualshadernodetexture.md)

[TextureType](class_visualshadernodetexture.md) **TYPE_DATA** = `0`

No hints are added to the uniform declaration.

[TextureType](class_visualshadernodetexture.md) **TYPE_COLOR** = `1`

Adds `source_color` as hint to the uniform declaration for proper conversion from nonlinear sRGB encoding to linear encoding.

[TextureType](class_visualshadernodetexture.md) **TYPE_NORMAL_MAP** = `2`

Adds `hint_normal` as hint to the uniform declaration, which internally converts the texture for proper usage as normal map.

[TextureType](class_visualshadernodetexture.md) **TYPE_MAX** = `3`

Represents the size of the [TextureType](class_visualshadernodetexture.md) enum.

----

## Property Descriptions

[Source](class_visualshadernodetexture.md) **source** = `0` [🔗](class_visualshadernodetexture.md)

- |void| **set_source**(value\: [Source](class_visualshadernodetexture.md))
- [Source](class_visualshadernodetexture.md) **get_source**()

Determines the source for the lookup.

----

[Texture2D](class_texture2d.md) **texture** [🔗](class_visualshadernodetexture.md)

- |void| **set_texture**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_texture**()

The source texture, if needed for the selected [source](class_visualshadernodetexture.md).

----

[TextureType](class_visualshadernodetexture.md) **texture_type** = `0` [🔗](class_visualshadernodetexture.md)

- |void| **set_texture_type**(value\: [TextureType](class_visualshadernodetexture.md))
- [TextureType](class_visualshadernodetexture.md) **get_texture_type**()

Specifies the type of the texture if [source](class_visualshadernodetexture.md) is set to [SOURCE_TEXTURE](class_visualshadernodetexture.md).
