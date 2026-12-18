---
title: "Texture3DRD"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_texture3drd.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_texture3drd.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_texture3drd.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: da74c4fb085786851e2d907f80568637b68f76ec773098549744bb3da0645567
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Texture3DRD

**Inherits:** [Texture3D](class_texture3d.md) **<** [Texture](class_texture.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Texture for 3D that is bound to a texture created on the [RenderingDevice](class_renderingdevice.md).

## Description

This texture class allows you to use a 3D texture created directly on the [RenderingDevice](class_renderingdevice.md) as a texture for materials, meshes, etc.

**Note:** **Texture3DRD** is intended for low-level usage with [RenderingDevice](class_renderingdevice.md). For most use cases, use [Texture3D](class_texture3d.md) instead.

## Tutorials

- [Compute Texture demo](https://store.godotengine.org/asset/godot-foundation/compute-texture-demo/)

## Properties

| [RID](class_rid.md) | [texture_rd_rid](class_texture3drd.md) |
| --- | --- |

----

## Property Descriptions

[RID](class_rid.md) **texture_rd_rid** [🔗](class_texture3drd.md)

- |void| **set_texture_rd_rid**(value\: [RID](class_rid.md))
- [RID](class_rid.md) **get_texture_rd_rid**()

The RID of the texture object created on the [RenderingDevice](class_renderingdevice.md).
