---
title: "MeshTexture"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_meshtexture.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_meshtexture.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_meshtexture.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: dbce968e144f7b11f34f21f518911d245485bdc059689c679c4676a5657d8fd5
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# MeshTexture

**Inherits:** [Texture2D](class_texture2d.md) **<** [Texture](class_texture.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Simple texture that uses a mesh to draw itself.

## Description

Simple texture that uses a mesh to draw itself. It's limited because flags can't be changed and region drawing is not supported.

## Properties

| [Texture2D](class_texture2d.md) | [base_texture](class_meshtexture.md) |  |
| --- | --- | --- |
| [Vector2](class_vector2.md) | [image_size](class_meshtexture.md) | `Vector2(0, 0)` |
| [Mesh](class_mesh.md) | [mesh](class_meshtexture.md) |  |
| [bool](class_bool.md) | resource_local_to_scene | `false` (overrides [Resource](class_resource.md)) |

----

## Property Descriptions

[Texture2D](class_texture2d.md) **base_texture** [🔗](class_meshtexture.md)

- |void| **set_base_texture**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_base_texture**()

Sets the base texture that the Mesh will use to draw.

----

[Vector2](class_vector2.md) **image_size** = `Vector2(0, 0)` [🔗](class_meshtexture.md)

- |void| **set_image_size**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_image_size**()

Sets the size of the image, needed for reference.

----

[Mesh](class_mesh.md) **mesh** [🔗](class_meshtexture.md)

- |void| **set_mesh**(value\: [Mesh](class_mesh.md))
- [Mesh](class_mesh.md) **get_mesh**()

Sets the mesh used to draw. It must be a mesh using 2D vertices.
