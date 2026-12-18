---
title: "CompressedTexture2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_compressedtexture2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_compressedtexture2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_compressedtexture2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4648bceb17ad6343a1c5d3bd4ac61090dc755193c3918dedb18e15092c40119d
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CompressedTexture2D

**Inherits:** [Texture2D](class_texture2d.md) **<** [Texture](class_texture.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Texture with 2 dimensions, optionally compressed.

## Description

A texture that is loaded from a `.ctex` file. This file format is internal to Godot; it is created by importing other image formats with the import system. **CompressedTexture2D** can use one of 4 compression methods (including a lack of any compression):

- Lossless (WebP or PNG, uncompressed on the GPU)

- Lossy (WebP, uncompressed on the GPU)

- VRAM Compressed (compressed on the GPU)

- VRAM Uncompressed (uncompressed on the GPU)

- Basis Universal (compressed on the GPU. Lower file sizes than VRAM Compressed, but slower to compress and lower quality than VRAM Compressed)

Only **VRAM Compressed** actually reduces the memory usage on the GPU. The **Lossless** and **Lossy** compression methods will reduce the required storage on disk, but they will not reduce memory usage on the GPU as the texture is sent to the GPU uncompressed.

Using **VRAM Compressed** also improves loading times, as VRAM-compressed textures are faster to load compared to textures using lossless or lossy compression. VRAM compression can exhibit noticeable artifacts and is intended to be used for 3D rendering, not 2D.

## Properties

| [String](class_string.md) | [load_path](class_compressedtexture2d.md) | `""` |
| --- | --- | --- |
| [bool](class_bool.md) | resource_local_to_scene | `false` (overrides [Resource](class_resource.md)) |

## Methods

| [Error](class_@globalscope.md) | [load](class_compressedtexture2d.md)(path\: [String](class_string.md)) |
| --- | --- |

----

## Property Descriptions

[String](class_string.md) **load_path** = `""` [🔗](class_compressedtexture2d.md)

- [Error](class_@globalscope.md) **load**(path\: [String](class_string.md))
- [String](class_string.md) **get_load_path**()

The **CompressedTexture2D**'s file path to a `.ctex` file.

----

## Method Descriptions

[Error](class_@globalscope.md) **load**(path\: [String](class_string.md)) [🔗](class_compressedtexture2d.md)

Loads the texture from the specified `path`.
