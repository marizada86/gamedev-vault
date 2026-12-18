---
title: "MeshInstance2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_meshinstance2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_meshinstance2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_meshinstance2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 466c361930be9f751fa452255c523a12b8ceb6626396812715c47a5882520062
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# MeshInstance2D

**Inherits:** [Node2D](class_node2d.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Node used for displaying a [Mesh](class_mesh.md) in 2D.

## Description

Node used for displaying a [Mesh](class_mesh.md) in 2D. This can be faster to render compared to displaying a [Sprite2D](class_sprite2d.md) node with large transparent areas, especially if the node takes up a lot of space on screen at high viewport resolutions. This is because using a mesh designed to fit the sprite's opaque areas will reduce GPU fill rate utilization (at the cost of increased vertex processing utilization).

When a [Mesh](class_mesh.md) has to be instantiated more than thousands of times close to each other, consider using a [MultiMesh](class_multimesh.md) in a [MultiMeshInstance2D](class_multimeshinstance2d.md) instead.

A **MeshInstance2D** can be created from an existing [Sprite2D](class_sprite2d.md) via a tool in the editor toolbar. Select the [Sprite2D](class_sprite2d.md) node, then choose **Sprite2D > Convert to MeshInstance2D** at the top of the 2D editor viewport.

## Tutorials

- [2D meshes](../tutorials/2d/2d_meshes.md)

## Properties

| [Mesh](class_mesh.md) | [mesh](class_meshinstance2d.md) |
| --- | --- |
| [Texture2D](class_texture2d.md) | [texture](class_meshinstance2d.md) |

----

## Signals

**texture_changed**() [🔗](class_meshinstance2d.md)

Emitted when the [texture](class_meshinstance2d.md) is changed.

----

## Property Descriptions

[Mesh](class_mesh.md) **mesh** [🔗](class_meshinstance2d.md)

- |void| **set_mesh**(value\: [Mesh](class_mesh.md))
- [Mesh](class_mesh.md) **get_mesh**()

The [Mesh](class_mesh.md) that will be drawn by the **MeshInstance2D**.

----

[Texture2D](class_texture2d.md) **texture** [🔗](class_meshinstance2d.md)

- |void| **set_texture**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_texture**()

The [Texture2D](class_texture2d.md) that will be used if using the default [CanvasItemMaterial](class_canvasitemmaterial.md). Can be accessed as `TEXTURE` in CanvasItem shader.
