---
title: "Texture3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_texture3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_texture3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_texture3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1aa02e5721fa8f3bf8f4aafbd2fbb4c56d9fc79acbab6ee111cb6ee739a07c42
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Texture3D

**Inherits:** [Texture](class_texture.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [CompressedTexture3D](class_compressedtexture3d.md), [ImageTexture3D](class_imagetexture3d.md), [NoiseTexture3D](class_noisetexture3d.md), [PlaceholderTexture3D](class_placeholdertexture3d.md), [Texture3DRD](class_texture3drd.md)

Base class for 3-dimensional textures.

## Description

Base class for [ImageTexture3D](class_imagetexture3d.md) and [CompressedTexture3D](class_compressedtexture3d.md). Cannot be used directly, but contains all the functions necessary for accessing the derived resource types. **Texture3D** is the base class for all 3-dimensional texture types. See also [TextureLayered](class_texturelayered.md).

All images need to have the same width, height and number of mipmap levels.

To create such a texture file yourself, reimport your image files using the Godot Editor import presets.

## Methods

| [Array](class_array.md)\[[Image](class_image.md)\] | [_get_data](class_texture3d.md)() \|virtual\| \|required\| \|const\| |
| --- | --- |
| [int](class_int.md) | [_get_depth](class_texture3d.md)() \|virtual\| \|required\| \|const\| |
| [Format](class_image.md) | [_get_format](class_texture3d.md)() \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_get_height](class_texture3d.md)() \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_get_width](class_texture3d.md)() \|virtual\| \|required\| \|const\| |
| [bool](class_bool.md) | [_has_mipmaps](class_texture3d.md)() \|virtual\| \|required\| \|const\| |
| [Resource](class_resource.md) | [create_placeholder](class_texture3d.md)() \|const\| |
| [Array](class_array.md)\[[Image](class_image.md)\] | [get_data](class_texture3d.md)() \|const\| |
| [int](class_int.md) | [get_depth](class_texture3d.md)() \|const\| |
| [Format](class_image.md) | [get_format](class_texture3d.md)() \|const\| |
| [int](class_int.md) | [get_height](class_texture3d.md)() \|const\| |
| [int](class_int.md) | [get_width](class_texture3d.md)() \|const\| |
| [bool](class_bool.md) | [has_mipmaps](class_texture3d.md)() \|const\| |

----

## Method Descriptions

[Array](class_array.md)\[[Image](class_image.md)\] **_get_data**() |virtual| |required| |const| [🔗](class_texture3d.md)

Called when the **Texture3D**'s data is queried.

----

[int](class_int.md) **_get_depth**() |virtual| |required| |const| [🔗](class_texture3d.md)

Called when the **Texture3D**'s depth is queried.

----

[Format](class_image.md) **_get_format**() |virtual| |required| |const| [🔗](class_texture3d.md)

Called when the **Texture3D**'s format is queried.

----

[int](class_int.md) **_get_height**() |virtual| |required| |const| [🔗](class_texture3d.md)

Called when the **Texture3D**'s height is queried.

----

[int](class_int.md) **_get_width**() |virtual| |required| |const| [🔗](class_texture3d.md)

Called when the **Texture3D**'s width is queried.

----

[bool](class_bool.md) **_has_mipmaps**() |virtual| |required| |const| [🔗](class_texture3d.md)

Called when the presence of mipmaps in the **Texture3D** is queried.

----

[Resource](class_resource.md) **create_placeholder**() |const| [🔗](class_texture3d.md)

Creates a placeholder version of this resource ([PlaceholderTexture3D](class_placeholdertexture3d.md)).

----

[Array](class_array.md)\[[Image](class_image.md)\] **get_data**() |const| [🔗](class_texture3d.md)

Returns the **Texture3D**'s data as an array of [Image](class_image.md)s. Each [Image](class_image.md) represents a *slice* of the **Texture3D**, with different slices mapping to different depth (Z axis) levels.

----

[int](class_int.md) **get_depth**() |const| [🔗](class_texture3d.md)

Returns the **Texture3D**'s depth in pixels. Depth is typically represented by the Z axis (a dimension not present in [Texture2D](class_texture2d.md)).

----

[Format](class_image.md) **get_format**() |const| [🔗](class_texture3d.md)

Returns the current format being used by this texture.

----

[int](class_int.md) **get_height**() |const| [🔗](class_texture3d.md)

Returns the **Texture3D**'s height in pixels. Width is typically represented by the Y axis.

----

[int](class_int.md) **get_width**() |const| [🔗](class_texture3d.md)

Returns the **Texture3D**'s width in pixels. Width is typically represented by the X axis.

----

[bool](class_bool.md) **has_mipmaps**() |const| [🔗](class_texture3d.md)

Returns `true` if the **Texture3D** has generated mipmaps.
