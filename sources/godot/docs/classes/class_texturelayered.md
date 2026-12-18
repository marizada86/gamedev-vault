---
title: "TextureLayered"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_texturelayered.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_texturelayered.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_texturelayered.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e194ceb9d568050dfdcc6d8f928c40bf982695bc2df3c3a3598e21d015f91ce9
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# TextureLayered

**Inherits:** [Texture](class_texture.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [CompressedTextureLayered](class_compressedtexturelayered.md), [ImageTextureLayered](class_imagetexturelayered.md), [PlaceholderTextureLayered](class_placeholdertexturelayered.md), [TextureLayeredRD](class_texturelayeredrd.md)

Base class for texture types which contain the data of multiple [Image](class_image.md)s. Each image is of the same size and format.

## Description

Base class for [ImageTextureLayered](class_imagetexturelayered.md) and [CompressedTextureLayered](class_compressedtexturelayered.md). Cannot be used directly, but contains all the functions necessary for accessing the derived resource types. See also [Texture3D](class_texture3d.md).

Data is set on a per-layer basis. For [Texture2DArray](class_texture2darray.md)s, the layer specifies the array layer.

All images need to have the same width, height and number of mipmap levels.

A **TextureLayered** can be loaded with [ResourceLoader.load()](class_resourceloader.md).

Internally, Godot maps these files to their respective counterparts in the target rendering driver (Vulkan, OpenGL3).

## Methods

| [Format](class_image.md) | [_get_format](class_texturelayered.md)() \|virtual\| \|required\| \|const\| |
| --- | --- |
| [int](class_int.md) | [_get_height](class_texturelayered.md)() \|virtual\| \|required\| \|const\| |
| [Image](class_image.md) | [_get_layer_data](class_texturelayered.md)(layer_index\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_get_layered_type](class_texturelayered.md)() \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_get_layers](class_texturelayered.md)() \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_get_width](class_texturelayered.md)() \|virtual\| \|required\| \|const\| |
| [bool](class_bool.md) | [_has_mipmaps](class_texturelayered.md)() \|virtual\| \|required\| \|const\| |
| [Format](class_image.md) | [get_format](class_texturelayered.md)() \|const\| |
| [int](class_int.md) | [get_height](class_texturelayered.md)() \|const\| |
| [Image](class_image.md) | [get_layer_data](class_texturelayered.md)(layer\: [int](class_int.md)) \|const\| |
| [LayeredType](class_texturelayered.md) | [get_layered_type](class_texturelayered.md)() \|const\| |
| [int](class_int.md) | [get_layers](class_texturelayered.md)() \|const\| |
| [int](class_int.md) | [get_width](class_texturelayered.md)() \|const\| |
| [bool](class_bool.md) | [has_mipmaps](class_texturelayered.md)() \|const\| |

----

## Enumerations

enum **LayeredType**: [🔗](class_texturelayered.md)

[LayeredType](class_texturelayered.md) **LAYERED_TYPE_2D_ARRAY** = `0`

Texture is a generic [Texture2DArray](class_texture2darray.md).

[LayeredType](class_texturelayered.md) **LAYERED_TYPE_CUBEMAP** = `1`

Texture is a [Cubemap](class_cubemap.md), with each side in its own layer (6 in total).

[LayeredType](class_texturelayered.md) **LAYERED_TYPE_CUBEMAP_ARRAY** = `2`

Texture is a [CubemapArray](class_cubemaparray.md), with each cubemap being made of 6 layers.

----

## Method Descriptions

[Format](class_image.md) **_get_format**() |virtual| |required| |const| [🔗](class_texturelayered.md)

Called when the **TextureLayered**'s format is queried.

----

[int](class_int.md) **_get_height**() |virtual| |required| |const| [🔗](class_texturelayered.md)

Called when the **TextureLayered**'s height is queried.

----

[Image](class_image.md) **_get_layer_data**(layer_index\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_texturelayered.md)

Called when the data for a layer in the **TextureLayered** is queried.

----

[int](class_int.md) **_get_layered_type**() |virtual| |required| |const| [🔗](class_texturelayered.md)

Called when the layers' type in the **TextureLayered** is queried.

----

[int](class_int.md) **_get_layers**() |virtual| |required| |const| [🔗](class_texturelayered.md)

Called when the number of layers in the **TextureLayered** is queried.

----

[int](class_int.md) **_get_width**() |virtual| |required| |const| [🔗](class_texturelayered.md)

Called when the **TextureLayered**'s width queried.

----

[bool](class_bool.md) **_has_mipmaps**() |virtual| |required| |const| [🔗](class_texturelayered.md)

Called when the presence of mipmaps in the **TextureLayered** is queried.

----

[Format](class_image.md) **get_format**() |const| [🔗](class_texturelayered.md)

Returns the current format being used by this texture.

----

[int](class_int.md) **get_height**() |const| [🔗](class_texturelayered.md)

Returns the height of the texture in pixels. Height is typically represented by the Y axis.

----

[Image](class_image.md) **get_layer_data**(layer\: [int](class_int.md)) |const| [🔗](class_texturelayered.md)

Returns an [Image](class_image.md) resource with the data from specified `layer`.

----

[LayeredType](class_texturelayered.md) **get_layered_type**() |const| [🔗](class_texturelayered.md)

Returns the **TextureLayered**'s type. The type determines how the data is accessed, with cubemaps having special types.

----

[int](class_int.md) **get_layers**() |const| [🔗](class_texturelayered.md)

Returns the number of referenced [Image](class_image.md)s.

----

[int](class_int.md) **get_width**() |const| [🔗](class_texturelayered.md)

Returns the width of the texture in pixels. Width is typically represented by the X axis.

----

[bool](class_bool.md) **has_mipmaps**() |const| [🔗](class_texturelayered.md)

Returns `true` if the layers have generated mipmaps.
