---
title: "PortableCompressedTexture2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_portablecompressedtexture2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_portablecompressedtexture2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_portablecompressedtexture2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 954276ad343aa1a3cb2bb4efc1cf7318f73fc0d1bd42534958b993f5460a3887
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PortableCompressedTexture2D

**Inherits:** [Texture2D](class_texture2d.md) **<** [Texture](class_texture.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Provides a compressed texture for disk and/or VRAM in a way that is portable.

## Description

This class allows storing compressed textures as self contained (not imported) resources.

For 2D usage (compressed on disk, uncompressed on VRAM), the lossy and lossless modes are recommended. For 3D usage (compressed on VRAM) it depends on the target platform.

If you intend to only use desktop, S3TC or BPTC are recommended. For only mobile, ETC2 is recommended.

For portable, self contained 3D textures that work on both desktop and mobile, Basis Universal is recommended (although it has a small quality cost and longer compression time as a tradeoff).

This resource is intended to be created from code.

## Properties

| [bool](class_bool.md) | [keep_compressed_buffer](class_portablecompressedtexture2d.md) | `false` |
| --- | --- | --- |
| [bool](class_bool.md) | resource_local_to_scene | `false` (overrides [Resource](class_resource.md)) |
| [Vector2](class_vector2.md) | [size_override](class_portablecompressedtexture2d.md) | `Vector2(0, 0)` |

## Methods

| \|void\| | [create_from_image](class_portablecompressedtexture2d.md)(image\: [Image](class_image.md), compression_mode\: [CompressionMode](class_portablecompressedtexture2d.md), normal_map\: [bool](class_bool.md) = false, lossy_quality\: [float](class_float.md) = 0.8) |
| --- | --- |
| [CompressionMode](class_portablecompressedtexture2d.md) | [get_compression_mode](class_portablecompressedtexture2d.md)() \|const\| |
| [bool](class_bool.md) | [is_keeping_all_compressed_buffers](class_portablecompressedtexture2d.md)() \|static\| |
| \|void\| | [set_basisu_compressor_params](class_portablecompressedtexture2d.md)(uastc_level\: [int](class_int.md), rdo_quality_loss\: [float](class_float.md)) |
| \|void\| | [set_keep_all_compressed_buffers](class_portablecompressedtexture2d.md)(keep\: [bool](class_bool.md)) \|static\| |

----

## Enumerations

enum **CompressionMode**: [🔗](class_portablecompressedtexture2d.md)

[CompressionMode](class_portablecompressedtexture2d.md) **COMPRESSION_MODE_LOSSLESS** = `0`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[CompressionMode](class_portablecompressedtexture2d.md) **COMPRESSION_MODE_LOSSY** = `1`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[CompressionMode](class_portablecompressedtexture2d.md) **COMPRESSION_MODE_BASIS_UNIVERSAL** = `2`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[CompressionMode](class_portablecompressedtexture2d.md) **COMPRESSION_MODE_S3TC** = `3`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[CompressionMode](class_portablecompressedtexture2d.md) **COMPRESSION_MODE_ETC2** = `4`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[CompressionMode](class_portablecompressedtexture2d.md) **COMPRESSION_MODE_BPTC** = `5`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[CompressionMode](class_portablecompressedtexture2d.md) **COMPRESSION_MODE_ASTC** = `6`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

## Property Descriptions

[bool](class_bool.md) **keep_compressed_buffer** = `false` [🔗](class_portablecompressedtexture2d.md)

- |void| **set_keep_compressed_buffer**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_keeping_compressed_buffer**()

If `true`, when running in the editor, this texture will keep the source-compressed data in memory, allowing the data to persist after loading. Otherwise, the source-compressed data is lost after loading and the texture can't be re-saved.

**Note:** This property must be set before [create_from_image()](class_portablecompressedtexture2d.md) for this to work.

----

[Vector2](class_vector2.md) **size_override** = `Vector2(0, 0)` [🔗](class_portablecompressedtexture2d.md)

- |void| **set_size_override**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_size_override**()

Allows overriding the texture's size (for 2D only).

----

## Method Descriptions

|void| **create_from_image**(image\: [Image](class_image.md), compression_mode\: [CompressionMode](class_portablecompressedtexture2d.md), normal_map\: [bool](class_bool.md) = false, lossy_quality\: [float](class_float.md) = 0.8) [🔗](class_portablecompressedtexture2d.md)

Initializes the compressed texture from a base image. The compression mode must be provided.

`normal_map` is recommended to ensure optimum quality if this image will be used as a normal map.

If lossy compression is requested, the quality setting can optionally be provided. This maps to Lossy WebP compression quality.

----

[CompressionMode](class_portablecompressedtexture2d.md) **get_compression_mode**() |const| [🔗](class_portablecompressedtexture2d.md)

Return the compression mode used (valid after initialized).

----

[bool](class_bool.md) **is_keeping_all_compressed_buffers**() |static| [🔗](class_portablecompressedtexture2d.md)

Returns `true` if the flag is overridden for all textures of this type.

----

|void| **set_basisu_compressor_params**(uastc_level\: [int](class_int.md), rdo_quality_loss\: [float](class_float.md)) [🔗](class_portablecompressedtexture2d.md)

Sets the compressor parameters for Basis Universal compression. See also the settings in [ResourceImporterTexture](class_resourceimportertexture.md).

**Note:** This method must be called before [create_from_image()](class_portablecompressedtexture2d.md) for this to work.

----

|void| **set_keep_all_compressed_buffers**(keep\: [bool](class_bool.md)) |static| [🔗](class_portablecompressedtexture2d.md)

If `keep` is `true`, overrides the flag globally for all textures of this type. This is used primarily by the editor.
