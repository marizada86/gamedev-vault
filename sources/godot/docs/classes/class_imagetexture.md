---
title: "ImageTexture"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_imagetexture.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_imagetexture.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_imagetexture.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 24aebc63e2506f1327bb61a4e5b8b0dbf09e9f72645d23f40692d9070fbb133b
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ImageTexture

**Inherits:** [Texture2D](class_texture2d.md) **<** [Texture](class_texture.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A [Texture2D](class_texture2d.md) based on an [Image](class_image.md).

## Description

A [Texture2D](class_texture2d.md) based on an [Image](class_image.md). For an image to be displayed, an **ImageTexture** has to be created from it using the [create_from_image()](class_imagetexture.md) method:

```
var image = Image.load_from_file("res://icon.svg")
var texture = ImageTexture.create_from_image(image)
$Sprite2D.texture = texture
```

This way, textures can be created at run-time by loading images both from within the editor and externally.

**Warning:** Prefer to load imported textures with [@GDScript.load()](class_@gdscript.md) over loading them from within the filesystem dynamically with [Image.load()](class_image.md), as it may not work in exported projects:

```
var texture = load("res://icon.svg")
$Sprite2D.texture = texture
```

This is because images have to be imported as a [CompressedTexture2D](class_compressedtexture2d.md) first to be loaded with [@GDScript.load()](class_@gdscript.md). If you'd still like to load an image file just like any other [Resource](class_resource.md), import it as an [Image](class_image.md) resource instead, and then load it normally using the [@GDScript.load()](class_@gdscript.md) method.

**Note:** The image can be retrieved from an imported texture using the [Texture2D.get_image()](class_texture2d.md) method, which returns a copy of the image:

```
var texture = load("res://icon.svg")
var image = texture.get_image()
```

An **ImageTexture** is not meant to be operated from within the editor interface directly, and is mostly useful for rendering images on screen dynamically via code. If you need to generate images procedurally from within the editor, consider saving and importing images as custom texture resources implementing a new [EditorImportPlugin](class_editorimportplugin.md).

**Note:** The maximum texture size is 16384×16384 pixels due to graphics hardware limitations.

## Tutorials

- [Importing images](../tutorials/assets_pipeline/importing_images.md)

## Properties

| [bool](class_bool.md) | resource_local_to_scene | `false` (overrides [Resource](class_resource.md)) |
| --- | --- | --- |

## Methods

| [ImageTexture](class_imagetexture.md) | [create_from_image](class_imagetexture.md)(image\: [Image](class_image.md)) \|static\| |
| --- | --- |
| \|void\| | [set_image](class_imagetexture.md)(image\: [Image](class_image.md)) |
| \|void\| | [set_size_override](class_imagetexture.md)(size\: [Vector2i](class_vector2i.md)) |
| \|void\| | [update](class_imagetexture.md)(image\: [Image](class_image.md)) |

----

## Method Descriptions

[ImageTexture](class_imagetexture.md) **create_from_image**(image\: [Image](class_image.md)) |static| [🔗](class_imagetexture.md)

Creates a new **ImageTexture** and initializes it by allocating and setting the data from an [Image](class_image.md).

----

|void| **set_image**(image\: [Image](class_image.md)) [🔗](class_imagetexture.md)

Replaces the texture's data with a new [Image](class_image.md). This will re-allocate new memory for the texture.

If you want to update the image, but don't need to change its parameters (format, size), use [update()](class_imagetexture.md) instead for better performance.

----

|void| **set_size_override**(size\: [Vector2i](class_vector2i.md)) [🔗](class_imagetexture.md)

Resizes the texture to the specified dimensions.

----

|void| **update**(image\: [Image](class_image.md)) [🔗](class_imagetexture.md)

Replaces the texture's data with a new [Image](class_image.md).

**Note:** The texture has to be created using [create_from_image()](class_imagetexture.md) or initialized first with the [set_image()](class_imagetexture.md) method before it can be updated. The new image dimensions, format, and mipmaps configuration should match the existing texture's image configuration.

Use this method over [set_image()](class_imagetexture.md) if you need to update the texture frequently, which is faster than allocating additional memory for a new texture each time.
