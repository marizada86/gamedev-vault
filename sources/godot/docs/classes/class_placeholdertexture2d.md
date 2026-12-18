---
title: "PlaceholderTexture2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_placeholdertexture2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_placeholdertexture2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_placeholdertexture2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 359e4306448dd2c8d3c75d8ab99e0388e38133ccf261fc3c8d159afde7799947
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PlaceholderTexture2D

**Inherits:** [Texture2D](class_texture2d.md) **<** [Texture](class_texture.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Placeholder class for a 2-dimensional texture.

## Description

This class is used when loading a project that uses a [Texture2D](class_texture2d.md) subclass in 2 conditions:

- When running the project exported in dedicated server mode, only the texture's dimensions are kept (as they may be relied upon for gameplay purposes or positioning of other elements). This allows reducing the exported PCK's size significantly.

- When this subclass is missing due to using a different engine version or build (e.g. modules disabled).

**Note:** This is not intended to be used as an actual texture for rendering. It is not guaranteed to work like one in shaders or materials (for example when calculating UV).

## Properties

| [bool](class_bool.md) | resource_local_to_scene | `false` (overrides [Resource](class_resource.md)) |
| --- | --- | --- |
| [Vector2](class_vector2.md) | [size](class_placeholdertexture2d.md) | `Vector2(1, 1)` |

----

## Property Descriptions

[Vector2](class_vector2.md) **size** = `Vector2(1, 1)` [🔗](class_placeholdertexture2d.md)

- |void| **set_size**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_size**()

The texture's size (in pixels).
