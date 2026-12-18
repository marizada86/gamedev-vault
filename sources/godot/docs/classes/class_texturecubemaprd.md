---
title: "TextureCubemapRD"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_texturecubemaprd.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_texturecubemaprd.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_texturecubemaprd.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 01422e38b2b4b2fbbf885701f75b8400c6879da3ebb3eec86acd9316fe7f8c10
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# TextureCubemapRD

**Inherits:** [TextureLayeredRD](class_texturelayeredrd.md) **<** [TextureLayered](class_texturelayered.md) **<** [Texture](class_texture.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Texture for Cubemap that is bound to a texture created on the [RenderingDevice](class_renderingdevice.md).

## Description

This texture class allows you to use a cubemap texture created directly on the [RenderingDevice](class_renderingdevice.md) as a texture for materials, meshes, etc.

**Note:** **TextureCubemapRD** is intended for low-level usage with [RenderingDevice](class_renderingdevice.md). For most use cases, use [Cubemap](class_cubemap.md) instead.

## Tutorials

- [Compute Texture demo](https://store.godotengine.org/asset/godot-foundation/compute-texture-demo/)
