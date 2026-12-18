---
title: "Sprite3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_sprite3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_sprite3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_sprite3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f43b5879609473d85cb35889f43258d0a1861cf22b3eb9a51f9ace432e64b5ca
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Sprite3D

**Inherits:** [SpriteBase3D](class_spritebase3d.md) **<** [GeometryInstance3D](class_geometryinstance3d.md) **<** [VisualInstance3D](class_visualinstance3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

2D sprite node in a 3D world.

## Description

A node that displays a 2D texture in a 3D environment. The texture displayed can be a region from a larger atlas texture, or a frame from a sprite sheet animation. See also [SpriteBase3D](class_spritebase3d.md) where properties such as the billboard mode are defined.

## Properties

| [int](class_int.md) | [frame](class_sprite3d.md) | `0` |
| --- | --- | --- |
| [Vector2i](class_vector2i.md) | [frame_coords](class_sprite3d.md) | `Vector2i(0, 0)` |
| [int](class_int.md) | [hframes](class_sprite3d.md) | `1` |
| [bool](class_bool.md) | [region_enabled](class_sprite3d.md) | `false` |
| [Rect2](class_rect2.md) | [region_rect](class_sprite3d.md) | `Rect2(0, 0, 0, 0)` |
| [Texture2D](class_texture2d.md) | [texture](class_sprite3d.md) |  |
| [int](class_int.md) | [vframes](class_sprite3d.md) | `1` |

----

## Signals

**frame_changed**() [🔗](class_sprite3d.md)

Emitted when the [frame](class_sprite3d.md) changes.

----

**texture_changed**() [🔗](class_sprite3d.md)

Emitted when the [texture](class_sprite3d.md) changes.

----

## Property Descriptions

[int](class_int.md) **frame** = `0` [🔗](class_sprite3d.md)

- |void| **set_frame**(value\: [int](class_int.md))
- [int](class_int.md) **get_frame**()

Current frame to display from sprite sheet. [hframes](class_sprite3d.md) or [vframes](class_sprite3d.md) must be greater than 1. This property is automatically adjusted when [hframes](class_sprite3d.md) or [vframes](class_sprite3d.md) are changed to keep pointing to the same visual frame (same column and row). If that's impossible, this value is reset to `0`.

----

[Vector2i](class_vector2i.md) **frame_coords** = `Vector2i(0, 0)` [🔗](class_sprite3d.md)

- |void| **set_frame_coords**(value\: [Vector2i](class_vector2i.md))
- [Vector2i](class_vector2i.md) **get_frame_coords**()

Coordinates of the frame to display from sprite sheet. This is as an alias for the [frame](class_sprite3d.md) property. [hframes](class_sprite3d.md) or [vframes](class_sprite3d.md) must be greater than 1.

----

[int](class_int.md) **hframes** = `1` [🔗](class_sprite3d.md)

- |void| **set_hframes**(value\: [int](class_int.md))
- [int](class_int.md) **get_hframes**()

The number of columns in the sprite sheet. When this property is changed, [frame](class_sprite3d.md) is adjusted so that the same visual frame is maintained (same row and column). If that's impossible, [frame](class_sprite3d.md) is reset to `0`.

----

[bool](class_bool.md) **region_enabled** = `false` [🔗](class_sprite3d.md)

- |void| **set_region_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_region_enabled**()

If `true`, the sprite will use [region_rect](class_sprite3d.md) and display only the specified part of its texture.

----

[Rect2](class_rect2.md) **region_rect** = `Rect2(0, 0, 0, 0)` [🔗](class_sprite3d.md)

- |void| **set_region_rect**(value\: [Rect2](class_rect2.md))
- [Rect2](class_rect2.md) **get_region_rect**()

The region of the atlas texture to display. [region_enabled](class_sprite3d.md) must be `true`.

----

[Texture2D](class_texture2d.md) **texture** [🔗](class_sprite3d.md)

- |void| **set_texture**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_texture**()

[Texture2D](class_texture2d.md) object to draw. If [GeometryInstance3D.material_override](class_geometryinstance3d.md) is used, this will be overridden. The size information is still used.

----

[int](class_int.md) **vframes** = `1` [🔗](class_sprite3d.md)

- |void| **set_vframes**(value\: [int](class_int.md))
- [int](class_int.md) **get_vframes**()

The number of rows in the sprite sheet. When this property is changed, [frame](class_sprite3d.md) is adjusted so that the same visual frame is maintained (same row and column). If that's impossible, [frame](class_sprite3d.md) is reset to `0`.
