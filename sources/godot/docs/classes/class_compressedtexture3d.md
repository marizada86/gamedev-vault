---
title: "CompressedTexture3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_compressedtexture3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_compressedtexture3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_compressedtexture3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5509fb319cee63bd69d1746da3b0e1734005328bc3057c876bca28b06b4fdf7d
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CompressedTexture3D

**Inherits:** [Texture3D](class_texture3d.md) **<** [Texture](class_texture.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Texture with 3 dimensions, optionally compressed.

## Description

**CompressedTexture3D** is the VRAM-compressed counterpart of [ImageTexture3D](class_imagetexture3d.md). The file extension for **CompressedTexture3D** files is `.ctex3d`. This file format is internal to Godot; it is created by importing other image formats with the import system.

**CompressedTexture3D** uses VRAM compression, which allows to reduce memory usage on the GPU when rendering the texture. This also improves loading times, as VRAM-compressed textures are faster to load compared to textures using lossless compression. VRAM compression can exhibit noticeable artifacts and is intended to be used for 3D rendering, not 2D.

See [Texture3D](class_texture3d.md) for a general description of 3D textures.

## Properties

| [String](class_string.md) | [load_path](class_compressedtexture3d.md) | `""` |
| --- | --- | --- |

## Methods

| [Error](class_@globalscope.md) | [load](class_compressedtexture3d.md)(path\: [String](class_string.md)) |
| --- | --- |

----

## Property Descriptions

[String](class_string.md) **load_path** = `""` [🔗](class_compressedtexture3d.md)

- [Error](class_@globalscope.md) **load**(path\: [String](class_string.md))
- [String](class_string.md) **get_load_path**()

The **CompressedTexture3D**'s file path to a `.ctex3d` file.

----

## Method Descriptions

[Error](class_@globalscope.md) **load**(path\: [String](class_string.md)) [🔗](class_compressedtexture3d.md)

Loads the texture from the specified `path`.
