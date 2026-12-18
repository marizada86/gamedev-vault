---
title: "AtlasTexture"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_atlastexture.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_atlastexture.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_atlastexture.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0dbfe781d43f3801081fc2f6b5963835047a5aada6833d1d579a1d89767dbd20
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AtlasTexture

**Inherits:** [Texture2D](class_texture2d.md) **<** [Texture](class_texture.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A texture that crops out part of another Texture2D.

## Description

[Texture2D](class_texture2d.md) resource that draws only part of its [atlas](class_atlastexture.md) texture, as defined by the [region](class_atlastexture.md). An additional [margin](class_atlastexture.md) can also be set, which is useful for small adjustments.

Multiple **AtlasTexture** resources can be cropped from the same [atlas](class_atlastexture.md). Packing many smaller textures into a singular large texture helps to optimize video memory costs and render calls.

**Note:** **AtlasTexture** cannot be used in an [AnimatedTexture](class_animatedtexture.md), and will not tile properly in nodes such as [TextureRect](class_texturerect.md) or [Sprite2D](class_sprite2d.md). To tile an **AtlasTexture**, modify its [region](class_atlastexture.md) instead.

## Properties

| [Texture2D](class_texture2d.md) | [atlas](class_atlastexture.md) |  |
| --- | --- | --- |
| [bool](class_bool.md) | [filter_clip](class_atlastexture.md) | `false` |
| [Rect2](class_rect2.md) | [margin](class_atlastexture.md) | `Rect2(0, 0, 0, 0)` |
| [Rect2](class_rect2.md) | [region](class_atlastexture.md) | `Rect2(0, 0, 0, 0)` |
| [bool](class_bool.md) | resource_local_to_scene | `false` (overrides [Resource](class_resource.md)) |

----

## Property Descriptions

[Texture2D](class_texture2d.md) **atlas** [🔗](class_atlastexture.md)

- |void| **set_atlas**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_atlas**()

The texture that contains the atlas. Can be any type inheriting from [Texture2D](class_texture2d.md), including another **AtlasTexture**.

----

[bool](class_bool.md) **filter_clip** = `false` [🔗](class_atlastexture.md)

- |void| **set_filter_clip**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **has_filter_clip**()

If `true`, the area outside of the [region](class_atlastexture.md) is clipped to avoid bleeding of the surrounding texture pixels.

----

[Rect2](class_rect2.md) **margin** = `Rect2(0, 0, 0, 0)` [🔗](class_atlastexture.md)

- |void| **set_margin**(value\: [Rect2](class_rect2.md))
- [Rect2](class_rect2.md) **get_margin**()

The margin around the [region](class_atlastexture.md). Useful for small adjustments. If the [Rect2.size](class_rect2.md) of this property ("w" and "h" in the editor) is set, the drawn texture is resized to fit within the margin.

----

[Rect2](class_rect2.md) **region** = `Rect2(0, 0, 0, 0)` [🔗](class_atlastexture.md)

- |void| **set_region**(value\: [Rect2](class_rect2.md))
- [Rect2](class_rect2.md) **get_region**()

The region used to draw the [atlas](class_atlastexture.md). If either dimension of the region's size is `0`, the value from [atlas](class_atlastexture.md) size will be used for that axis instead.

**Note:** The image size is always an integer, so the actual region size is rounded down.
