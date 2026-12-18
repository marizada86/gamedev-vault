---
title: "VisualShaderNodeTextureParameter"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodetextureparameter.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodetextureparameter.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodetextureparameter.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5acf38e2884f442d080abb792bc66b19d2a35456b7c3a917781a47927545ea73
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeTextureParameter

**Inherits:** [VisualShaderNodeParameter](class_visualshadernodeparameter.md) **<** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [VisualShaderNodeCubemapParameter](class_visualshadernodecubemapparameter.md), [VisualShaderNodeTexture2DArrayParameter](class_visualshadernodetexture2darrayparameter.md), [VisualShaderNodeTexture2DParameter](class_visualshadernodetexture2dparameter.md), [VisualShaderNodeTexture3DParameter](class_visualshadernodetexture3dparameter.md), [VisualShaderNodeTextureParameterTriplanar](class_visualshadernodetextureparametertriplanar.md)

Performs a uniform texture lookup within the visual shader graph.

## Description

Performs a lookup operation on the texture provided as a uniform for the shader.

## Properties

| [ColorDefault](class_visualshadernodetextureparameter.md) | [color_default](class_visualshadernodetextureparameter.md) | `0` |
| --- | --- | --- |
| [TextureFilter](class_visualshadernodetextureparameter.md) | [texture_filter](class_visualshadernodetextureparameter.md) | `0` |
| [TextureRepeat](class_visualshadernodetextureparameter.md) | [texture_repeat](class_visualshadernodetextureparameter.md) | `0` |
| [TextureSource](class_visualshadernodetextureparameter.md) | [texture_source](class_visualshadernodetextureparameter.md) | `0` |
| [TextureType](class_visualshadernodetextureparameter.md) | [texture_type](class_visualshadernodetextureparameter.md) | `0` |

----

## Enumerations

enum **TextureType**: [🔗](class_visualshadernodetextureparameter.md)

[TextureType](class_visualshadernodetextureparameter.md) **TYPE_DATA** = `0`

No hints are added to the uniform declaration.

[TextureType](class_visualshadernodetextureparameter.md) **TYPE_COLOR** = `1`

Adds `source_color` as hint to the uniform declaration for proper conversion from nonlinear sRGB encoding to linear encoding.

[TextureType](class_visualshadernodetextureparameter.md) **TYPE_NORMAL_MAP** = `2`

Adds `hint_normal` as hint to the uniform declaration, which internally converts the texture for proper usage as normal map.

[TextureType](class_visualshadernodetextureparameter.md) **TYPE_ANISOTROPY** = `3`

Adds `hint_anisotropy` as hint to the uniform declaration to use for a flowmap.

[TextureType](class_visualshadernodetextureparameter.md) **TYPE_MAX** = `4`

Represents the size of the [TextureType](class_visualshadernodetextureparameter.md) enum.

----

enum **ColorDefault**: [🔗](class_visualshadernodetextureparameter.md)

[ColorDefault](class_visualshadernodetextureparameter.md) **COLOR_DEFAULT_WHITE** = `0`

Defaults to fully opaque white color.

[ColorDefault](class_visualshadernodetextureparameter.md) **COLOR_DEFAULT_BLACK** = `1`

Defaults to fully opaque black color.

[ColorDefault](class_visualshadernodetextureparameter.md) **COLOR_DEFAULT_TRANSPARENT** = `2`

Defaults to fully transparent black color.

[ColorDefault](class_visualshadernodetextureparameter.md) **COLOR_DEFAULT_MAX** = `3`

Represents the size of the [ColorDefault](class_visualshadernodetextureparameter.md) enum.

----

enum **TextureFilter**: [🔗](class_visualshadernodetextureparameter.md)

[TextureFilter](class_visualshadernodetextureparameter.md) **FILTER_DEFAULT** = `0`

Sample the texture using the filter determined by the node this shader is attached to.

[TextureFilter](class_visualshadernodetextureparameter.md) **FILTER_NEAREST** = `1`

The texture filter reads from the nearest pixel only. This makes the texture look pixelated from up close, and grainy from a distance (due to mipmaps not being sampled).

[TextureFilter](class_visualshadernodetextureparameter.md) **FILTER_LINEAR** = `2`

The texture filter blends between the nearest 4 pixels. This makes the texture look smooth from up close, and grainy from a distance (due to mipmaps not being sampled).

[TextureFilter](class_visualshadernodetextureparameter.md) **FILTER_NEAREST_MIPMAP** = `3`

The texture filter reads from the nearest pixel and blends between the nearest 2 mipmaps (or uses the nearest mipmap if [ProjectSettings.rendering/textures/default_filters/use_nearest_mipmap_filter](class_projectsettings.md) is `true`). This makes the texture look pixelated from up close, and smooth from a distance.

Use this for non-pixel art textures that may be viewed at a low scale (e.g. due to [Camera2D](class_camera2d.md) zoom or sprite scaling), as mipmaps are important to smooth out pixels that are smaller than on-screen pixels.

[TextureFilter](class_visualshadernodetextureparameter.md) **FILTER_LINEAR_MIPMAP** = `4`

The texture filter blends between the nearest 4 pixels and between the nearest 2 mipmaps (or uses the nearest mipmap if [ProjectSettings.rendering/textures/default_filters/use_nearest_mipmap_filter](class_projectsettings.md) is `true`). This makes the texture look smooth from up close, and smooth from a distance.

Use this for non-pixel art textures that may be viewed at a low scale (e.g. due to [Camera2D](class_camera2d.md) zoom or sprite scaling), as mipmaps are important to smooth out pixels that are smaller than on-screen pixels.

[TextureFilter](class_visualshadernodetextureparameter.md) **FILTER_NEAREST_MIPMAP_ANISOTROPIC** = `5`

The texture filter reads from the nearest pixel and blends between 2 mipmaps (or uses the nearest mipmap if [ProjectSettings.rendering/textures/default_filters/use_nearest_mipmap_filter](class_projectsettings.md) is `true`) based on the angle between the surface and the camera view. This makes the texture look pixelated from up close, and smooth from a distance. Anisotropic filtering improves texture quality on surfaces that are almost in line with the camera, but is slightly slower. The anisotropic filtering level can be changed by adjusting [ProjectSettings.rendering/textures/default_filters/anisotropic_filtering_level](class_projectsettings.md).

**Note:** This texture filter is rarely useful in 2D projects. [FILTER_NEAREST_MIPMAP](class_visualshadernodetextureparameter.md) is usually more appropriate in this case.

[TextureFilter](class_visualshadernodetextureparameter.md) **FILTER_LINEAR_MIPMAP_ANISOTROPIC** = `6`

The texture filter blends between the nearest 4 pixels and blends between 2 mipmaps (or uses the nearest mipmap if [ProjectSettings.rendering/textures/default_filters/use_nearest_mipmap_filter](class_projectsettings.md) is `true`) based on the angle between the surface and the camera view. This makes the texture look smooth from up close, and smooth from a distance. Anisotropic filtering improves texture quality on surfaces that are almost in line with the camera, but is slightly slower. The anisotropic filtering level can be changed by adjusting [ProjectSettings.rendering/textures/default_filters/anisotropic_filtering_level](class_projectsettings.md).

**Note:** This texture filter is rarely useful in 2D projects. [FILTER_LINEAR_MIPMAP](class_visualshadernodetextureparameter.md) is usually more appropriate in this case.

[TextureFilter](class_visualshadernodetextureparameter.md) **FILTER_MAX** = `7`

Represents the size of the [TextureFilter](class_visualshadernodetextureparameter.md) enum.

----

enum **TextureRepeat**: [🔗](class_visualshadernodetextureparameter.md)

[TextureRepeat](class_visualshadernodetextureparameter.md) **REPEAT_DEFAULT** = `0`

Sample the texture using the repeat mode determined by the node this shader is attached to.

[TextureRepeat](class_visualshadernodetextureparameter.md) **REPEAT_ENABLED** = `1`

Texture will repeat normally.

[TextureRepeat](class_visualshadernodetextureparameter.md) **REPEAT_DISABLED** = `2`

Texture will not repeat.

[TextureRepeat](class_visualshadernodetextureparameter.md) **REPEAT_MAX** = `3`

Represents the size of the [TextureRepeat](class_visualshadernodetextureparameter.md) enum.

----

enum **TextureSource**: [🔗](class_visualshadernodetextureparameter.md)

[TextureSource](class_visualshadernodetextureparameter.md) **SOURCE_NONE** = `0`

The texture source is not specified in the shader.

[TextureSource](class_visualshadernodetextureparameter.md) **SOURCE_SCREEN** = `1`

The texture source is the screen texture which captures all opaque objects drawn this frame.

[TextureSource](class_visualshadernodetextureparameter.md) **SOURCE_DEPTH** = `2`

The texture source is the depth texture from the depth prepass.

[TextureSource](class_visualshadernodetextureparameter.md) **SOURCE_NORMAL_ROUGHNESS** = `3`

The texture source is the normal-roughness buffer from the depth prepass.

[TextureSource](class_visualshadernodetextureparameter.md) **SOURCE_MAX** = `4`

Represents the size of the [TextureSource](class_visualshadernodetextureparameter.md) enum.

----

## Property Descriptions

[ColorDefault](class_visualshadernodetextureparameter.md) **color_default** = `0` [🔗](class_visualshadernodetextureparameter.md)

- |void| **set_color_default**(value\: [ColorDefault](class_visualshadernodetextureparameter.md))
- [ColorDefault](class_visualshadernodetextureparameter.md) **get_color_default**()

Sets the default color if no texture is assigned to the uniform.

----

[TextureFilter](class_visualshadernodetextureparameter.md) **texture_filter** = `0` [🔗](class_visualshadernodetextureparameter.md)

- |void| **set_texture_filter**(value\: [TextureFilter](class_visualshadernodetextureparameter.md))
- [TextureFilter](class_visualshadernodetextureparameter.md) **get_texture_filter**()

Sets the texture filtering mode.

----

[TextureRepeat](class_visualshadernodetextureparameter.md) **texture_repeat** = `0` [🔗](class_visualshadernodetextureparameter.md)

- |void| **set_texture_repeat**(value\: [TextureRepeat](class_visualshadernodetextureparameter.md))
- [TextureRepeat](class_visualshadernodetextureparameter.md) **get_texture_repeat**()

Sets the texture repeating mode.

----

[TextureSource](class_visualshadernodetextureparameter.md) **texture_source** = `0` [🔗](class_visualshadernodetextureparameter.md)

- |void| **set_texture_source**(value\: [TextureSource](class_visualshadernodetextureparameter.md))
- [TextureSource](class_visualshadernodetextureparameter.md) **get_texture_source**()

Sets the texture source mode. Used for reading from the screen, depth, or normal_roughness texture.

----

[TextureType](class_visualshadernodetextureparameter.md) **texture_type** = `0` [🔗](class_visualshadernodetextureparameter.md)

- |void| **set_texture_type**(value\: [TextureType](class_visualshadernodetextureparameter.md))
- [TextureType](class_visualshadernodetextureparameter.md) **get_texture_type**()

Defines the type of data provided by the source texture.
