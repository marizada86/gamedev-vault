---
title: "ViewportTexture"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_viewporttexture.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_viewporttexture.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_viewporttexture.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f1b45142a099d834899dba3713f3dd584ca1eefc5da69f146e0b0ecba98e2dd8
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ViewportTexture

**Inherits:** [Texture2D](class_texture2d.md) **<** [Texture](class_texture.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Provides the content of a [Viewport](class_viewport.md) as a dynamic texture.

## Description

A **ViewportTexture** provides the content of a [Viewport](class_viewport.md) as a dynamic [Texture2D](class_texture2d.md). This can be used to combine the rendering of [Control](class_control.md), [Node2D](class_node2d.md) and [Node3D](class_node3d.md) nodes. For example, you can use this texture to display a 3D scene inside a [TextureRect](class_texturerect.md), or a 2D overlay in a [Sprite3D](class_sprite3d.md).

To get a **ViewportTexture** in code, use the [Viewport.get_texture()](class_viewport.md) method on the target viewport.

**Note:** A **ViewportTexture** is always local to its scene (see [Resource.resource_local_to_scene](class_resource.md)). If the scene root is not ready, it may return incorrect data (see [Node.ready](class_node.md)).

**Note:** Instantiating scenes containing a high-resolution **ViewportTexture** may cause noticeable stutter.

**Note:** When using a [Viewport](class_viewport.md) with [Viewport.use_hdr_2d](class_viewport.md) set to `true`, the returned texture will be an HDR image that uses linear encoding. This may look darker than normal when displayed directly on screen. To convert to nonlinear sRGB encoding, use [Image.linear_to_srgb()](class_image.md).

**Note:** Some nodes such as [Decal](class_decal.md), [Light3D](class_light3d.md), and [PointLight2D](class_pointlight2d.md) do not support using **ViewportTexture** directly. To use texture data from a **ViewportTexture** in these nodes, you need to create an [ImageTexture](class_imagetexture.md) by calling [Texture2D.get_image()](class_texture2d.md) on the **ViewportTexture** and passing the result to [ImageTexture.create_from_image()](class_imagetexture.md). This conversion is a slow operation, so it should not be performed every frame.

## Tutorials

- [GUI in 3D Viewport Demo](https://store.godotengine.org/asset/godot-foundation/gui-in-3d-demo/)

- [3D in 2D Viewport Demo](https://store.godotengine.org/asset/godot-foundation/viewport-3d-in-2d-demo/)

- [2D in 3D Viewport Demo](https://store.godotengine.org/asset/godot-foundation/viewport-2d-in-3d-demo/)

- [3D Resolution Scaling Demo](https://store.godotengine.org/asset/godot-foundation/viewport-3d-resolution-scaling-demo/)

## Properties

| [NodePath](class_nodepath.md) | [viewport_path](class_viewporttexture.md) | `NodePath("")` |
| --- | --- | --- |

----

## Property Descriptions

[NodePath](class_nodepath.md) **viewport_path** = `NodePath("")` [🔗](class_viewporttexture.md)

- |void| **set_viewport_path_in_scene**(value\: [NodePath](class_nodepath.md))
- [NodePath](class_nodepath.md) **get_viewport_path_in_scene**()

The path to the [Viewport](class_viewport.md) node to display. This is relative to the local scene root (see [Resource.get_local_scene()](class_resource.md)), **not** to the nodes that use this texture.

**Note:** In the editor, this path is automatically updated when the target viewport or one of its ancestors is renamed or moved. At runtime, this path may not automatically update if the scene root cannot be found.
