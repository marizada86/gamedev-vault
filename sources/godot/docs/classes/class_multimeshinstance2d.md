---
title: "MultiMeshInstance2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_multimeshinstance2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_multimeshinstance2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_multimeshinstance2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3ae2dfe33b81aca3c6aed473250698ea24f52d690c3d2d29c6b057e6caf996f4
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# MultiMeshInstance2D

**Inherits:** [Node2D](class_node2d.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Node that instances a [MultiMesh](class_multimesh.md) in 2D.

## Description

**MultiMeshInstance2D** is a specialized node to instance a [MultiMesh](class_multimesh.md) resource in 2D. This can be faster to render compared to displaying many [Sprite2D](class_sprite2d.md) nodes with large transparent areas, especially if the nodes take up a lot of space on screen at high viewport resolutions. This is because using a mesh designed to fit the sprites' opaque areas will reduce GPU fill rate utilization (at the cost of increased vertex processing utilization).

Usage is the same as [MultiMeshInstance3D](class_multimeshinstance3d.md).

## Properties

| [MultiMesh](class_multimesh.md) | [multimesh](class_multimeshinstance2d.md) |
| --- | --- |
| [Texture2D](class_texture2d.md) | [texture](class_multimeshinstance2d.md) |

----

## Signals

**texture_changed**() [🔗](class_multimeshinstance2d.md)

Emitted when the [texture](class_multimeshinstance2d.md) is changed.

----

## Property Descriptions

[MultiMesh](class_multimesh.md) **multimesh** [🔗](class_multimeshinstance2d.md)

- |void| **set_multimesh**(value\: [MultiMesh](class_multimesh.md))
- [MultiMesh](class_multimesh.md) **get_multimesh**()

The [MultiMesh](class_multimesh.md) that will be drawn by the **MultiMeshInstance2D**.

----

[Texture2D](class_texture2d.md) **texture** [🔗](class_multimeshinstance2d.md)

- |void| **set_texture**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_texture**()

The [Texture2D](class_texture2d.md) that will be used if using the default [CanvasItemMaterial](class_canvasitemmaterial.md). Can be accessed as `TEXTURE` in CanvasItem shader.
