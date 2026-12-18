---
title: "Texture2DRD"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_texture2drd.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_texture2drd.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_texture2drd.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 26df6c4ab88cb99f7d8baba406bc67b094cda852e05bca6a110bc5b384b1a886
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Texture2DRD

**Inherits:** [Texture2D](class_texture2d.md) **<** [Texture](class_texture.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Texture for 2D that is bound to a texture created on the [RenderingDevice](class_renderingdevice.md).

## Description

This texture class allows you to use a 2D texture created directly on the [RenderingDevice](class_renderingdevice.md) as a texture for materials, meshes, etc.

**Note:** **Texture2DRD** is intended for low-level usage with [RenderingDevice](class_renderingdevice.md). For most use cases, use [Texture2D](class_texture2d.md) instead.

## Tutorials

- [Compute Texture demo](https://store.godotengine.org/asset/godot-foundation/compute-texture-demo/)

## Properties

| [bool](class_bool.md) | resource_local_to_scene | `false` (overrides [Resource](class_resource.md)) |
| --- | --- | --- |
| [RID](class_rid.md) | [texture_rd_rid](class_texture2drd.md) |  |

----

## Property Descriptions

[RID](class_rid.md) **texture_rd_rid** [🔗](class_texture2drd.md)

- |void| **set_texture_rd_rid**(value\: [RID](class_rid.md))
- [RID](class_rid.md) **get_texture_rd_rid**()

The RID of the texture object created on the [RenderingDevice](class_renderingdevice.md).
