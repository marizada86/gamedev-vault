---
title: "PlaceholderTextureLayered"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_placeholdertexturelayered.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_placeholdertexturelayered.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_placeholdertexturelayered.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 549c19deebc9d7df3930b7cc8b48f707e47ffe647523e45cd5df02e1b6caf75d
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PlaceholderTextureLayered

**Inherits:** [TextureLayered](class_texturelayered.md) **<** [Texture](class_texture.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [PlaceholderCubemap](class_placeholdercubemap.md), [PlaceholderCubemapArray](class_placeholdercubemaparray.md), [PlaceholderTexture2DArray](class_placeholdertexture2darray.md)

Placeholder class for a 2-dimensional texture array.

## Description

This class is used when loading a project that uses a [TextureLayered](class_texturelayered.md) subclass in 2 conditions:

- When running the project exported in dedicated server mode, only the texture's dimensions are kept (as they may be relied upon for gameplay purposes or positioning of other elements). This allows reducing the exported PCK's size significantly.

- When this subclass is missing due to using a different engine version or build (e.g. modules disabled).

**Note:** This is not intended to be used as an actual texture for rendering. It is not guaranteed to work like one in shaders or materials (for example when calculating UV).

## Properties

| [int](class_int.md) | [layers](class_placeholdertexturelayered.md) | `1` |
| --- | --- | --- |
| [Vector2i](class_vector2i.md) | [size](class_placeholdertexturelayered.md) | `Vector2i(1, 1)` |

----

## Property Descriptions

[int](class_int.md) **layers** = `1` [🔗](class_placeholdertexturelayered.md)

- |void| **set_layers**(value\: [int](class_int.md))
- [int](class_int.md) **get_layers**()

The number of layers in the texture array.

----

[Vector2i](class_vector2i.md) **size** = `Vector2i(1, 1)` [🔗](class_placeholdertexturelayered.md)

- |void| **set_size**(value\: [Vector2i](class_vector2i.md))
- [Vector2i](class_vector2i.md) **get_size**()

The size of each texture layer (in pixels).
