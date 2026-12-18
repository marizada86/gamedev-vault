---
title: "TextureRect"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_texturerect.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_texturerect.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_texturerect.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1f49bb8170cca048e6b6cfb5e78bff49d69a4087ef69c0c5bf07ab330ede7d1e
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# TextureRect

**Inherits:** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A control that displays a texture.

## Description

A control that displays a texture, for example an icon inside a GUI. The texture's placement can be controlled with the [stretch_mode](class_texturerect.md) property. It can scale, tile, or stay centered inside its bounding rectangle.

By default, the minimum size of **TextureRect** is equal to the assigned [texture](class_texturerect.md)'s size. If you want it to be smaller, set [expand_mode](class_texturerect.md) to [EXPAND_IGNORE_SIZE](class_texturerect.md).

## Tutorials

- [Voxel Game Demo](https://store.godotengine.org/asset/godot-foundation/voxel-game-demo/)

## Properties

| [ExpandMode](class_texturerect.md) | [expand_mode](class_texturerect.md) | `0` |
| --- | --- | --- |
| [bool](class_bool.md) | [flip_h](class_texturerect.md) | `false` |
| [bool](class_bool.md) | [flip_v](class_texturerect.md) | `false` |
| [MouseFilter](class_control.md) | mouse_filter | `1` (overrides [Control](class_control.md)) |
| [StretchMode](class_texturerect.md) | [stretch_mode](class_texturerect.md) | `0` |
| [Texture2D](class_texture2d.md) | [texture](class_texturerect.md) |  |

----

## Enumerations

enum **ExpandMode**: [🔗](class_texturerect.md)

[ExpandMode](class_texturerect.md) **EXPAND_KEEP_SIZE** = `0`

The minimum size will be equal to texture size, i.e. **TextureRect** can't be smaller than the texture.

[ExpandMode](class_texturerect.md) **EXPAND_IGNORE_SIZE** = `1`

The size of the texture won't be considered for minimum size calculation, so the **TextureRect** can be shrunk down past the texture size.

[ExpandMode](class_texturerect.md) **EXPAND_FIT_WIDTH** = `2`

The height of the texture will be ignored. Minimum width will be equal to the current height. Useful for horizontal layouts, e.g. inside [HBoxContainer](class_hboxcontainer.md).

[ExpandMode](class_texturerect.md) **EXPAND_FIT_WIDTH_PROPORTIONAL** = `3`

Same as [EXPAND_FIT_WIDTH](class_texturerect.md), but keeps texture's aspect ratio.

[ExpandMode](class_texturerect.md) **EXPAND_FIT_HEIGHT** = `4`

The width of the texture will be ignored. Minimum height will be equal to the current width. Useful for vertical layouts, e.g. inside [VBoxContainer](class_vboxcontainer.md).

[ExpandMode](class_texturerect.md) **EXPAND_FIT_HEIGHT_PROPORTIONAL** = `5`

Same as [EXPAND_FIT_HEIGHT](class_texturerect.md), but keeps texture's aspect ratio.

----

enum **StretchMode**: [🔗](class_texturerect.md)

[StretchMode](class_texturerect.md) **STRETCH_SCALE** = `0`

Scale to fit the node's bounding rectangle.

[StretchMode](class_texturerect.md) **STRETCH_TILE** = `1`

Tile inside the node's bounding rectangle.

**Note:** [STRETCH_TILE](class_texturerect.md) mode is not supported for [texture](class_texturerect.md) set to an [AtlasTexture](class_atlastexture.md) with non-zero [AtlasTexture.margin](class_atlastexture.md).

[StretchMode](class_texturerect.md) **STRETCH_KEEP** = `2`

The texture keeps its original size and stays in the bounding rectangle's top-left corner.

[StretchMode](class_texturerect.md) **STRETCH_KEEP_CENTERED** = `3`

The texture keeps its original size and stays centered in the node's bounding rectangle.

[StretchMode](class_texturerect.md) **STRETCH_KEEP_ASPECT** = `4`

Scale the texture to fit the node's bounding rectangle, but maintain the texture's aspect ratio.

[StretchMode](class_texturerect.md) **STRETCH_KEEP_ASPECT_CENTERED** = `5`

Scale the texture to fit the node's bounding rectangle, center it and maintain its aspect ratio.

[StretchMode](class_texturerect.md) **STRETCH_KEEP_ASPECT_COVERED** = `6`

Scale the texture so that the shorter side fits the bounding rectangle. The other side clips to the node's limits.

----

## Property Descriptions

[ExpandMode](class_texturerect.md) **expand_mode** = `0` [🔗](class_texturerect.md)

- |void| **set_expand_mode**(value\: [ExpandMode](class_texturerect.md))
- [ExpandMode](class_texturerect.md) **get_expand_mode**()

**Experimental:** Using [EXPAND_FIT_WIDTH](class_texturerect.md), [EXPAND_FIT_WIDTH_PROPORTIONAL](class_texturerect.md), [EXPAND_FIT_HEIGHT](class_texturerect.md), or [EXPAND_FIT_HEIGHT_PROPORTIONAL](class_texturerect.md) may result in unstable behavior in some [Container](class_container.md) controls. This behavior may be re-evaluated and changed in the future.

Defines how minimum size is determined based on the texture's size.

----

[bool](class_bool.md) **flip_h** = `false` [🔗](class_texturerect.md)

- |void| **set_flip_h**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_flipped_h**()

If `true`, texture is flipped horizontally.

----

[bool](class_bool.md) **flip_v** = `false` [🔗](class_texturerect.md)

- |void| **set_flip_v**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_flipped_v**()

If `true`, texture is flipped vertically.

----

[StretchMode](class_texturerect.md) **stretch_mode** = `0` [🔗](class_texturerect.md)

- |void| **set_stretch_mode**(value\: [StretchMode](class_texturerect.md))
- [StretchMode](class_texturerect.md) **get_stretch_mode**()

Controls the texture's behavior when resizing the node's bounding rectangle.

----

[Texture2D](class_texture2d.md) **texture** [🔗](class_texturerect.md)

- |void| **set_texture**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_texture**()

The node's [Texture2D](class_texture2d.md) resource.
