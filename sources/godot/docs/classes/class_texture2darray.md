---
title: "Texture2DArray"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_texture2darray.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_texture2darray.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_texture2darray.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: af7d8dd49d5f9b6b51f7d0598e988c792ba295a120619b18ecb27ea91f4e2de9
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Texture2DArray

**Inherits:** [ImageTextureLayered](class_imagetexturelayered.md) **<** [TextureLayered](class_texturelayered.md) **<** [Texture](class_texture.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A single texture resource which consists of multiple, separate images. Each image has the same dimensions and number of mipmap levels.

## Description

A Texture2DArray is different from a Texture3D: The Texture2DArray does not support trilinear interpolation between the [Image](class_image.md)s, i.e. no blending. See also [Cubemap](class_cubemap.md) and [CubemapArray](class_cubemaparray.md), which are texture arrays with specialized cubemap functions.

A Texture2DArray is also different from an [AtlasTexture](class_atlastexture.md): In a Texture2DArray, all images are treated separately. In an atlas, the regions (i.e. the single images) can be of different sizes. Furthermore, you usually need to add a padding around the regions, to prevent accidental UV mapping to more than one region. The same goes for mipmapping: Mipmap chains are handled separately for each layer. In an atlas, the slicing has to be done manually in the fragment shader.

To create such a texture file yourself, reimport your image files using the Godot Editor import presets. To create a Texture2DArray from code, use [ImageTextureLayered.create_from_images()](class_imagetexturelayered.md) on an instance of the Texture2DArray class.

## Methods

| [Resource](class_resource.md) | [create_placeholder](class_texture2darray.md)() \|const\| |
| --- | --- |

----

## Method Descriptions

[Resource](class_resource.md) **create_placeholder**() |const| [🔗](class_texture2darray.md)

Creates a placeholder version of this resource ([PlaceholderTexture2DArray](class_placeholdertexture2darray.md)).
