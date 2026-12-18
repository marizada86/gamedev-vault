---
title: "CompressedTextureLayered"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_compressedtexturelayered.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_compressedtexturelayered.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_compressedtexturelayered.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: de03282fa240491704281db4a436f21cf7500a7b890549aa77e3d101e670de3a
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CompressedTextureLayered

**Inherits:** [TextureLayered](class_texturelayered.md) **<** [Texture](class_texture.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [CompressedCubemap](class_compressedcubemap.md), [CompressedCubemapArray](class_compressedcubemaparray.md), [CompressedTexture2DArray](class_compressedtexture2darray.md)

Base class for texture arrays that can optionally be compressed.

## Description

Base class for [CompressedTexture2DArray](class_compressedtexture2darray.md) and [CompressedTexture3D](class_compressedtexture3d.md). Cannot be used directly, but contains all the functions necessary for accessing the derived resource types. See also [TextureLayered](class_texturelayered.md).

## Properties

| [String](class_string.md) | [load_path](class_compressedtexturelayered.md) | `""` |
| --- | --- | --- |

## Methods

| [Error](class_@globalscope.md) | [load](class_compressedtexturelayered.md)(path\: [String](class_string.md)) |
| --- | --- |

----

## Property Descriptions

[String](class_string.md) **load_path** = `""` [🔗](class_compressedtexturelayered.md)

- [Error](class_@globalscope.md) **load**(path\: [String](class_string.md))
- [String](class_string.md) **get_load_path**()

The path the texture should be loaded from.

----

## Method Descriptions

[Error](class_@globalscope.md) **load**(path\: [String](class_string.md)) [🔗](class_compressedtexturelayered.md)

Loads the texture at `path`.
