---
title: "ImageTextureLayered"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_imagetexturelayered.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_imagetexturelayered.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_imagetexturelayered.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: bca226980b5b9ecfe50ba215cf1efbb870266e8a5f712794b6c18dd25d132fb1
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ImageTextureLayered

**Inherits:** [TextureLayered](class_texturelayered.md) **<** [Texture](class_texture.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [Cubemap](class_cubemap.md), [CubemapArray](class_cubemaparray.md), [Texture2DArray](class_texture2darray.md)

Base class for texture types which contain the data of multiple [ImageTexture](class_imagetexture.md)s. Each image is of the same size and format.

## Description

Base class for [Texture2DArray](class_texture2darray.md), [Cubemap](class_cubemap.md) and [CubemapArray](class_cubemaparray.md). Cannot be used directly, but contains all the functions necessary for accessing the derived resource types. See also [Texture3D](class_texture3d.md).

## Methods

| [Error](class_@globalscope.md) | [create_from_images](class_imagetexturelayered.md)(images\: [Array](class_array.md)\[[Image](class_image.md)\]) |
| --- | --- |
| \|void\| | [update_layer](class_imagetexturelayered.md)(image\: [Image](class_image.md), layer\: [int](class_int.md)) |

----

## Method Descriptions

[Error](class_@globalscope.md) **create_from_images**(images\: [Array](class_array.md)\[[Image](class_image.md)\]) [🔗](class_imagetexturelayered.md)

Creates an **ImageTextureLayered** from an array of [Image](class_image.md)s. See [Image.create()](class_image.md) for the expected data format. The first image decides the width, height, image format and mipmapping setting. The other images *must* have the same width, height, image format and mipmapping setting.

Each [Image](class_image.md) represents one `layer`.

```
# Fill in an array of Images with different colors.
var images = []
const LAYERS = 6
for i in LAYERS:
    var image = Image.create_empty(128, 128, false, Image.FORMAT_RGB8)
    if i % 3 == 0:
        image.fill(Color.RED)
    elif i % 3 == 1:
        image.fill(Color.GREEN)
    else:
        image.fill(Color.BLUE)
    images.push_back(image)

# Create and save a 2D texture array. The array of images must have at least 1 Image.
var texture_2d_array = Texture2DArray.new()
texture_2d_array.create_from_images(images)
ResourceSaver.save(texture_2d_array, "res://texture_2d_array.res", ResourceSaver.FLAG_COMPRESS)

# Create and save a cubemap. The array of images must have exactly 6 Images.
# The cubemap's images are specified in this order: X+, X-, Y+, Y-, Z+, Z-
# (in Godot's coordinate system, so Y+ is "up" and Z- is "forward").
var cubemap = Cubemap.new()
cubemap.create_from_images(images)
ResourceSaver.save(cubemap, "res://cubemap.res", ResourceSaver.FLAG_COMPRESS)

# Create and save a cubemap array. The array of images must have a multiple of 6 Images.
# Each cubemap's images are specified in this order: X+, X-, Y+, Y-, Z+, Z-
# (in Godot's coordinate system, so Y+ is "up" and Z- is "forward").
var cubemap_array = CubemapArray.new()
cubemap_array.create_from_images(images)
ResourceSaver.save(cubemap_array, "res://cubemap_array.res", ResourceSaver.FLAG_COMPRESS)
```

----

|void| **update_layer**(image\: [Image](class_image.md), layer\: [int](class_int.md)) [🔗](class_imagetexturelayered.md)

Replaces the existing [Image](class_image.md) data at the given `layer` with this new image.

The given [Image](class_image.md) must have the same width, height, image format, and mipmapping flag as the rest of the referenced images.

If the image format is unsupported, it will be decompressed and converted to a similar and supported [Format](class_image.md).

The update is immediate: it's synchronized with drawing.
