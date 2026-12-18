---
title: "PlaceholderCubemap"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_placeholdercubemap.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_placeholdercubemap.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_placeholdercubemap.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9c1c5a3fca45a3593dfaf776a1907f78601435be7519f30aae87b440d46a81f4
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PlaceholderCubemap

**Inherits:** [PlaceholderTextureLayered](class_placeholdertexturelayered.md) **<** [TextureLayered](class_texturelayered.md) **<** [Texture](class_texture.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A [Cubemap](class_cubemap.md) without image data.

## Description

This class replaces a [Cubemap](class_cubemap.md) or a [Cubemap](class_cubemap.md)-derived class in 2 conditions:

- In dedicated server mode, where the image data shouldn't affect game logic. This allows reducing the exported PCK's size significantly.

- When the [Cubemap](class_cubemap.md)-derived class is missing, for example when using a different engine version.

**Note:** This class is not intended for rendering or for use in shaders. Operations like calculating UV are not guaranteed to work.
