---
title: "TextureLayeredRD"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_texturelayeredrd.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_texturelayeredrd.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_texturelayeredrd.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: cee00701a61b55a7d38f7d09447354d15c2a6328b2dc8c9184b2fcef98af6329
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# TextureLayeredRD

**Inherits:** [TextureLayered](class_texturelayered.md) **<** [Texture](class_texture.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [Texture2DArrayRD](class_texture2darrayrd.md), [TextureCubemapArrayRD](class_texturecubemaparrayrd.md), [TextureCubemapRD](class_texturecubemaprd.md)

Abstract base class for layered texture RD types.

## Description

Base class for [Texture2DArrayRD](class_texture2darrayrd.md), [TextureCubemapRD](class_texturecubemaprd.md) and [TextureCubemapArrayRD](class_texturecubemaparrayrd.md). Cannot be used directly, but contains all the functions necessary for accessing the derived resource types.

**Note:** **TextureLayeredRD** is intended for low-level usage with [RenderingDevice](class_renderingdevice.md). For most use cases, use [TextureLayered](class_texturelayered.md) instead.

## Tutorials

- [Compute Texture demo](https://store.godotengine.org/asset/godot-foundation/compute-texture-demo/)

## Properties

| [RID](class_rid.md) | [texture_rd_rid](class_texturelayeredrd.md) |
| --- | --- |

----

## Property Descriptions

[RID](class_rid.md) **texture_rd_rid** [🔗](class_texturelayeredrd.md)

- |void| **set_texture_rd_rid**(value\: [RID](class_rid.md))
- [RID](class_rid.md) **get_texture_rd_rid**()

The RID of the texture object created on the [RenderingDevice](class_renderingdevice.md).
