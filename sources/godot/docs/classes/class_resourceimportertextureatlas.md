---
title: "ResourceImporterTextureAtlas"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_resourceimportertextureatlas.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_resourceimportertextureatlas.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_resourceimportertextureatlas.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5015eb8af34e800fd5f7e2573dd40c6b72ca096af3328a40b5807ce3b3dc94ac
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ResourceImporterTextureAtlas

**Inherits:** [ResourceImporter](class_resourceimporter.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Imports a collection of textures from a PNG image into an optimized [AtlasTexture](class_atlastexture.md) for 2D rendering.

## Description

This imports a collection of textures from a PNG image into an [AtlasTexture](class_atlastexture.md) or 2D [ArrayMesh](class_arraymesh.md). This can be used to save memory when importing 2D animations from spritesheets. Texture atlases are only supported in 2D rendering, not 3D. See also [ResourceImporterTexture](class_resourceimportertexture.md) and [ResourceImporterLayeredTexture](class_resourceimporterlayeredtexture.md).

**Note:** **ResourceImporterTextureAtlas** does not handle importing [TileSetAtlasSource](class_tilesetatlassource.md), which is created using the [TileSet](class_tileset.md) editor instead.

## Properties

| [String](class_string.md) | [atlas_file](class_resourceimportertextureatlas.md) | `""` |
| --- | --- | --- |
| [bool](class_bool.md) | [crop_to_region](class_resourceimportertextureatlas.md) | `false` |
| [int](class_int.md) | [import_mode](class_resourceimportertextureatlas.md) | `0` |
| [bool](class_bool.md) | [trim_alpha_border_from_region](class_resourceimportertextureatlas.md) | `true` |

----

## Property Descriptions

[String](class_string.md) **atlas_file** = `""` [🔗](class_resourceimportertextureatlas.md)

Path to the atlas spritesheet. This *must* be set to valid path to a PNG image. Otherwise, the atlas will fail to import.

----

[bool](class_bool.md) **crop_to_region** = `false` [🔗](class_resourceimportertextureatlas.md)

If `true`, discards empty areas from the atlas. This only affects final sprite positioning, not storage. See also [trim_alpha_border_from_region](class_resourceimportertextureatlas.md).

**Note:** Only effective if [import_mode](class_resourceimportertextureatlas.md) is **Region**.

----

[int](class_int.md) **import_mode** = `0` [🔗](class_resourceimportertextureatlas.md)

**Region:** Imports the atlas in an [AtlasTexture](class_atlastexture.md) resource, which is rendered as a rectangle. This is fast to render, but transparent areas still have to be rendered if they can't be trimmed effectively by [trim_alpha_border_from_region](class_resourceimportertextureatlas.md). This can reduce performance when rendering large sprites on screen.

**Mesh:** Imports the atlas as an [ArrayMesh](class_arraymesh.md) resource, keeping the original bitmap visible (but rendered as a polygon). This can be used to reduce fill rate when rendering large transparent sprites, at the cost of slower rendering if there are little to no transparent areas in the sprite.

----

[bool](class_bool.md) **trim_alpha_border_from_region** = `true` [🔗](class_resourceimportertextureatlas.md)

If `true`, trims the region to exclude fully transparent pixels using a clipping rectangle (which is never rotated). This can be used to save memory. See also [crop_to_region](class_resourceimportertextureatlas.md).

**Note:** Only effective if [import_mode](class_resourceimportertextureatlas.md) is **Region**.
