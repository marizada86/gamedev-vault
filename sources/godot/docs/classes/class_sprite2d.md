---
title: "Sprite2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_sprite2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_sprite2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_sprite2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: dd748bee3af74b961ddb789b7cd7a4d781cf469369b8fe82221d1db3b088974b
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Sprite2D

**Inherits:** [Node2D](class_node2d.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

General-purpose sprite node.

## Description

A node that displays a 2D texture. The texture displayed can be a region from a larger atlas texture, or a frame from a sprite sheet animation.

## Tutorials

- [Instancing Demo](https://store.godotengine.org/asset/godot-foundation/instancing-demo/)

## Properties

| [bool](class_bool.md) | [centered](class_sprite2d.md) | `true` |
| --- | --- | --- |
| [bool](class_bool.md) | [flip_h](class_sprite2d.md) | `false` |
| [bool](class_bool.md) | [flip_v](class_sprite2d.md) | `false` |
| [int](class_int.md) | [frame](class_sprite2d.md) | `0` |
| [Vector2i](class_vector2i.md) | [frame_coords](class_sprite2d.md) | `Vector2i(0, 0)` |
| [int](class_int.md) | [hframes](class_sprite2d.md) | `1` |
| [Vector2](class_vector2.md) | [offset](class_sprite2d.md) | `Vector2(0, 0)` |
| [bool](class_bool.md) | [region_enabled](class_sprite2d.md) | `false` |
| [bool](class_bool.md) | [region_filter_clip_enabled](class_sprite2d.md) | `false` |
| [Rect2](class_rect2.md) | [region_rect](class_sprite2d.md) | `Rect2(0, 0, 0, 0)` |
| [Texture2D](class_texture2d.md) | [texture](class_sprite2d.md) |  |
| [int](class_int.md) | [vframes](class_sprite2d.md) | `1` |

## Methods

| [Rect2](class_rect2.md) | [get_rect](class_sprite2d.md)() \|const\| |
| --- | --- |
| [bool](class_bool.md) | [is_pixel_opaque](class_sprite2d.md)(pos\: [Vector2](class_vector2.md)) \|const\| |

----

## Signals

**frame_changed**() [🔗](class_sprite2d.md)

Emitted when the [frame](class_sprite2d.md) changes.

----

**texture_changed**() [🔗](class_sprite2d.md)

Emitted when the [texture](class_sprite2d.md) changes.

----

## Property Descriptions

[bool](class_bool.md) **centered** = `true` [🔗](class_sprite2d.md)

- |void| **set_centered**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_centered**()

If `true`, texture is centered.

**Note:** For games with a pixel art aesthetic, textures may appear deformed when centered. This is caused by their position being between pixels. To prevent this, set this property to `false`, or consider enabling [ProjectSettings.rendering/2d/snap/snap_2d_vertices_to_pixel](class_projectsettings.md) and [ProjectSettings.rendering/2d/snap/snap_2d_transforms_to_pixel](class_projectsettings.md).

----

[bool](class_bool.md) **flip_h** = `false` [🔗](class_sprite2d.md)

- |void| **set_flip_h**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_flipped_h**()

If `true`, texture is flipped horizontally.

----

[bool](class_bool.md) **flip_v** = `false` [🔗](class_sprite2d.md)

- |void| **set_flip_v**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_flipped_v**()

If `true`, texture is flipped vertically.

----

[int](class_int.md) **frame** = `0` [🔗](class_sprite2d.md)

- |void| **set_frame**(value\: [int](class_int.md))
- [int](class_int.md) **get_frame**()

Current frame to display from sprite sheet. [hframes](class_sprite2d.md) or [vframes](class_sprite2d.md) must be greater than 1. This property is automatically adjusted when [hframes](class_sprite2d.md) or [vframes](class_sprite2d.md) are changed to keep pointing to the same visual frame (same column and row). If that's impossible, this value is reset to `0`.

----

[Vector2i](class_vector2i.md) **frame_coords** = `Vector2i(0, 0)` [🔗](class_sprite2d.md)

- |void| **set_frame_coords**(value\: [Vector2i](class_vector2i.md))
- [Vector2i](class_vector2i.md) **get_frame_coords**()

Coordinates of the frame to display from sprite sheet. This is as an alias for the [frame](class_sprite2d.md) property. [hframes](class_sprite2d.md) or [vframes](class_sprite2d.md) must be greater than 1.

----

[int](class_int.md) **hframes** = `1` [🔗](class_sprite2d.md)

- |void| **set_hframes**(value\: [int](class_int.md))
- [int](class_int.md) **get_hframes**()

The number of columns in the sprite sheet. When this property is changed, [frame](class_sprite2d.md) is adjusted so that the same visual frame is maintained (same row and column). If that's impossible, [frame](class_sprite2d.md) is reset to `0`.

----

[Vector2](class_vector2.md) **offset** = `Vector2(0, 0)` [🔗](class_sprite2d.md)

- |void| **set_offset**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_offset**()

The texture's drawing offset.

**Note:** When you increase [offset](class_sprite2d.md).y in Sprite2D, the sprite moves downward on screen (i.e., +Y is down).

----

[bool](class_bool.md) **region_enabled** = `false` [🔗](class_sprite2d.md)

- |void| **set_region_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_region_enabled**()

If `true`, texture is cut from a larger atlas texture. See [region_rect](class_sprite2d.md).

**Note:** When using a custom [Shader](class_shader.md) on a **Sprite2D**, the `UV` shader built-in will refer to the entire texture space. Use the `REGION_RECT` built-in to get the currently visible region defined in [region_rect](class_sprite2d.md) instead. See [CanvasItem shaders](../tutorials/shaders/shader_reference/canvas_item_shader.md) for details.

----

[bool](class_bool.md) **region_filter_clip_enabled** = `false` [🔗](class_sprite2d.md)

- |void| **set_region_filter_clip_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_region_filter_clip_enabled**()

If `true`, the area outside of the [region_rect](class_sprite2d.md) is clipped to avoid bleeding of the surrounding texture pixels. [region_enabled](class_sprite2d.md) must be `true`.

----

[Rect2](class_rect2.md) **region_rect** = `Rect2(0, 0, 0, 0)` [🔗](class_sprite2d.md)

- |void| **set_region_rect**(value\: [Rect2](class_rect2.md))
- [Rect2](class_rect2.md) **get_region_rect**()

The region of the atlas texture to display. [region_enabled](class_sprite2d.md) must be `true`.

----

[Texture2D](class_texture2d.md) **texture** [🔗](class_sprite2d.md)

- |void| **set_texture**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_texture**()

[Texture2D](class_texture2d.md) object to draw.

----

[int](class_int.md) **vframes** = `1` [🔗](class_sprite2d.md)

- |void| **set_vframes**(value\: [int](class_int.md))
- [int](class_int.md) **get_vframes**()

The number of rows in the sprite sheet. When this property is changed, [frame](class_sprite2d.md) is adjusted so that the same visual frame is maintained (same row and column). If that's impossible, [frame](class_sprite2d.md) is reset to `0`.

----

## Method Descriptions

[Rect2](class_rect2.md) **get_rect**() |const| [🔗](class_sprite2d.md)

Returns a [Rect2](class_rect2.md) representing the Sprite2D's boundary in local coordinates.

**Example:** Detect if the Sprite2D was clicked:

```gdscript
func _input(event):
    if event is InputEventMouseButton and event.pressed and event.button_index == MOUSE_BUTTON_LEFT:
        if get_rect().has_point(to_local(event.position)):
            print("A click!")
```

```csharp
public override void _Input(InputEvent @event)
{
    if (@event is InputEventMouseButton inputEventMouse)
    {
        if (inputEventMouse.Pressed && inputEventMouse.ButtonIndex == MouseButton.Left)
        {
            if (GetRect().HasPoint(ToLocal(inputEventMouse.Position)))
            {
                GD.Print("A click!");
            }
        }
    }
}
```

----

[bool](class_bool.md) **is_pixel_opaque**(pos\: [Vector2](class_vector2.md)) |const| [🔗](class_sprite2d.md)

Returns `true` if the pixel at the given position is opaque, `false` otherwise. Also returns `false` if the given position is out of bounds or this sprite's [texture](class_sprite2d.md) is `null`. `pos` is in local coordinates.
