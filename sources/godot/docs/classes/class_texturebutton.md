---
title: "TextureButton"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_texturebutton.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_texturebutton.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_texturebutton.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b9d89cad04cfeab88389d683604c7fcec4debab5064b3f66866840395d850ee2
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# TextureButton

**Inherits:** [BaseButton](class_basebutton.md) **<** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Texture-based button. Supports Pressed, Hover, Disabled and Focused states.

## Description

**TextureButton** has the same functionality as [Button](class_button.md), except it uses sprites instead of Godot's [Theme](class_theme.md) resource. It is faster to create, but it doesn't support localization like more complex [Control](class_control.md)s.

See also [BaseButton](class_basebutton.md) which contains common properties and methods associated with this node.

**Note:** Setting a texture for the "normal" state ([texture_normal](class_texturebutton.md)) is recommended. If [texture_normal](class_texturebutton.md) is not set, the **TextureButton** will still receive input events and be clickable, but the user will not be able to see it unless they activate another one of its states with a texture assigned (e.g., hover over it to show [texture_hover](class_texturebutton.md)).

## Tutorials

- [Voxel Game Demo](https://store.godotengine.org/asset/godot-foundation/voxel-game-demo/)

## Properties

| [bool](class_bool.md) | [flip_h](class_texturebutton.md) | `false` |
| --- | --- | --- |
| [bool](class_bool.md) | [flip_v](class_texturebutton.md) | `false` |
| [bool](class_bool.md) | [ignore_texture_size](class_texturebutton.md) | `false` |
| [StretchMode](class_texturebutton.md) | [stretch_mode](class_texturebutton.md) | `2` |
| [BitMap](class_bitmap.md) | [texture_click_mask](class_texturebutton.md) |  |
| [Texture2D](class_texture2d.md) | [texture_disabled](class_texturebutton.md) |  |
| [Texture2D](class_texture2d.md) | [texture_focused](class_texturebutton.md) |  |
| [Texture2D](class_texture2d.md) | [texture_hover](class_texturebutton.md) |  |
| [Texture2D](class_texture2d.md) | [texture_normal](class_texturebutton.md) |  |
| [Texture2D](class_texture2d.md) | [texture_pressed](class_texturebutton.md) |  |

----

## Enumerations

enum **StretchMode**: [🔗](class_texturebutton.md)

[StretchMode](class_texturebutton.md) **STRETCH_SCALE** = `0`

Scale to fit the node's bounding rectangle.

[StretchMode](class_texturebutton.md) **STRETCH_TILE** = `1`

Tile inside the node's bounding rectangle.

[StretchMode](class_texturebutton.md) **STRETCH_KEEP** = `2`

The texture keeps its original size and stays in the bounding rectangle's top-left corner.

[StretchMode](class_texturebutton.md) **STRETCH_KEEP_CENTERED** = `3`

The texture keeps its original size and stays centered in the node's bounding rectangle.

[StretchMode](class_texturebutton.md) **STRETCH_KEEP_ASPECT** = `4`

Scale the texture to fit the node's bounding rectangle, but maintain the texture's aspect ratio.

[StretchMode](class_texturebutton.md) **STRETCH_KEEP_ASPECT_CENTERED** = `5`

Scale the texture to fit the node's bounding rectangle, center it, and maintain its aspect ratio.

[StretchMode](class_texturebutton.md) **STRETCH_KEEP_ASPECT_COVERED** = `6`

Scale the texture so that the shorter side fits the bounding rectangle. The other side clips to the node's limits.

----

## Property Descriptions

[bool](class_bool.md) **flip_h** = `false` [🔗](class_texturebutton.md)

- |void| **set_flip_h**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_flipped_h**()

If `true`, texture is flipped horizontally.

----

[bool](class_bool.md) **flip_v** = `false` [🔗](class_texturebutton.md)

- |void| **set_flip_v**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_flipped_v**()

If `true`, texture is flipped vertically.

----

[bool](class_bool.md) **ignore_texture_size** = `false` [🔗](class_texturebutton.md)

- |void| **set_ignore_texture_size**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_ignore_texture_size**()

If `true`, the size of the texture won't be considered for minimum size calculation, so the **TextureButton** can be shrunk down past the texture size.

----

[StretchMode](class_texturebutton.md) **stretch_mode** = `2` [🔗](class_texturebutton.md)

- |void| **set_stretch_mode**(value\: [StretchMode](class_texturebutton.md))
- [StretchMode](class_texturebutton.md) **get_stretch_mode**()

Controls the texture's behavior when you resize the node's bounding rectangle. See the [StretchMode](class_texturebutton.md) constants for available options.

----

[BitMap](class_bitmap.md) **texture_click_mask** [🔗](class_texturebutton.md)

- |void| **set_click_mask**(value\: [BitMap](class_bitmap.md))
- [BitMap](class_bitmap.md) **get_click_mask**()

Pure black and white [BitMap](class_bitmap.md) image to use for click detection. On the mask, white pixels represent the button's clickable area. Use it to create buttons with curved shapes.

----

[Texture2D](class_texture2d.md) **texture_disabled** [🔗](class_texturebutton.md)

- |void| **set_texture_disabled**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_texture_disabled**()

Texture to display when the node is disabled. See [BaseButton.disabled](class_basebutton.md). If not assigned, the **TextureButton** displays [texture_normal](class_texturebutton.md) instead.

----

[Texture2D](class_texture2d.md) **texture_focused** [🔗](class_texturebutton.md)

- |void| **set_texture_focused**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_texture_focused**()

Texture to *overlay on the base texture* when the node has mouse or keyboard focus. Because [texture_focused](class_texturebutton.md) is displayed on top of the base texture, a partially transparent texture should be used to ensure the base texture remains visible. A texture that represents an outline or an underline works well for this purpose. To disable the focus visual effect, assign a fully transparent texture of any size. Note that disabling the focus visual effect will harm keyboard/controller navigation usability, so this is not recommended for accessibility reasons.

----

[Texture2D](class_texture2d.md) **texture_hover** [🔗](class_texturebutton.md)

- |void| **set_texture_hover**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_texture_hover**()

Texture to display when the mouse hovers over the node. If not assigned, the **TextureButton** displays [texture_normal](class_texturebutton.md) instead when hovered over.

----

[Texture2D](class_texture2d.md) **texture_normal** [🔗](class_texturebutton.md)

- |void| **set_texture_normal**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_texture_normal**()

Texture to display by default, when the node is **not** in the disabled, hover or pressed state. This texture is still displayed in the focused state, with [texture_focused](class_texturebutton.md) drawn on top.

----

[Texture2D](class_texture2d.md) **texture_pressed** [🔗](class_texturebutton.md)

- |void| **set_texture_pressed**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_texture_pressed**()

Texture to display on mouse down over the node, if the node has keyboard focus and the player presses the Enter key or if the player presses the [BaseButton.shortcut](class_basebutton.md) key. If not assigned, the **TextureButton** displays [texture_hover](class_texturebutton.md) instead when pressed.
