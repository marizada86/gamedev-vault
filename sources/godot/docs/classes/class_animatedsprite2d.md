---
title: "AnimatedSprite2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_animatedsprite2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_animatedsprite2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_animatedsprite2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d19c60dcd18ab2e6bf4a46960562d1dacf134bc391fcd6c69b8eebda91949eee
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AnimatedSprite2D

**Inherits:** [Node2D](class_node2d.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Sprite node that contains multiple textures as frames to play for animation.

## Description

**AnimatedSprite2D** is similar to the [Sprite2D](class_sprite2d.md) node, except it carries multiple textures as animation frames. Animations are created using a [SpriteFrames](class_spriteframes.md) resource, which allows you to import image files (or a folder containing said files) to provide the animation frames for the sprite. The [SpriteFrames](class_spriteframes.md) resource can be configured in the editor via the SpriteFrames bottom panel.

## Tutorials

- [2D Sprite animation](../tutorials/2d/2d_sprite_animation.md)

- [2D Dodge The Creeps Demo](https://store.godotengine.org/asset/godot-foundation/dodge-the-creeps-demo/)

## Properties

| [StringName](class_stringname.md) | [animation](class_animatedsprite2d.md) | `&"default"` |
| --- | --- | --- |
| [String](class_string.md) | [autoplay](class_animatedsprite2d.md) | `""` |
| [bool](class_bool.md) | [centered](class_animatedsprite2d.md) | `true` |
| [bool](class_bool.md) | [flip_h](class_animatedsprite2d.md) | `false` |
| [bool](class_bool.md) | [flip_v](class_animatedsprite2d.md) | `false` |
| [int](class_int.md) | [frame](class_animatedsprite2d.md) | `0` |
| [float](class_float.md) | [frame_progress](class_animatedsprite2d.md) | `0.0` |
| [Vector2](class_vector2.md) | [offset](class_animatedsprite2d.md) | `Vector2(0, 0)` |
| [float](class_float.md) | [speed_scale](class_animatedsprite2d.md) | `1.0` |
| [SpriteFrames](class_spriteframes.md) | [sprite_frames](class_animatedsprite2d.md) |  |

## Methods

| [float](class_float.md) | [get_playing_speed](class_animatedsprite2d.md)() \|const\| |
| --- | --- |
| [bool](class_bool.md) | [is_playing](class_animatedsprite2d.md)() \|const\| |
| \|void\| | [pause](class_animatedsprite2d.md)() |
| \|void\| | [play](class_animatedsprite2d.md)(name\: [StringName](class_stringname.md) = &"", custom_speed\: [float](class_float.md) = 1.0, from_end\: [bool](class_bool.md) = false) |
| \|void\| | [play_backwards](class_animatedsprite2d.md)(name\: [StringName](class_stringname.md) = &"") |
| \|void\| | [set_frame_and_progress](class_animatedsprite2d.md)(frame\: [int](class_int.md), progress\: [float](class_float.md)) |
| \|void\| | [stop](class_animatedsprite2d.md)() |

----

## Signals

**animation_changed**() [🔗](class_animatedsprite2d.md)

Emitted when [animation](class_animatedsprite2d.md) changes.

----

**animation_finished**() [🔗](class_animatedsprite2d.md)

Emitted when the animation reaches the end, or the start if it is played in reverse. When the animation finishes, it pauses the playback.

**Note:** This signal is not emitted if an animation is looping.

----

**animation_looped**() [🔗](class_animatedsprite2d.md)

Emitted when the animation loops.

----

**frame_changed**() [🔗](class_animatedsprite2d.md)

Emitted when [frame](class_animatedsprite2d.md) changes.

----

**sprite_frames_changed**() [🔗](class_animatedsprite2d.md)

Emitted when [sprite_frames](class_animatedsprite2d.md) changes.

----

## Property Descriptions

[StringName](class_stringname.md) **animation** = `&"default"` [🔗](class_animatedsprite2d.md)

- |void| **set_animation**(value\: [StringName](class_stringname.md))
- [StringName](class_stringname.md) **get_animation**()

The current animation from the [sprite_frames](class_animatedsprite2d.md) resource. If this value is changed, the [frame](class_animatedsprite2d.md) counter and the [frame_progress](class_animatedsprite2d.md) are reset.

----

[String](class_string.md) **autoplay** = `""` [🔗](class_animatedsprite2d.md)

- |void| **set_autoplay**(value\: [String](class_string.md))
- [String](class_string.md) **get_autoplay**()

The key of the animation to play when the scene loads.

----

[bool](class_bool.md) **centered** = `true` [🔗](class_animatedsprite2d.md)

- |void| **set_centered**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_centered**()

If `true`, texture will be centered.

**Note:** For games with a pixel art aesthetic, textures may appear deformed when centered. This is caused by their position being between pixels. To prevent this, set this property to `false`, or consider enabling [ProjectSettings.rendering/2d/snap/snap_2d_vertices_to_pixel](class_projectsettings.md) and [ProjectSettings.rendering/2d/snap/snap_2d_transforms_to_pixel](class_projectsettings.md).

----

[bool](class_bool.md) **flip_h** = `false` [🔗](class_animatedsprite2d.md)

- |void| **set_flip_h**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_flipped_h**()

If `true`, texture is flipped horizontally.

----

[bool](class_bool.md) **flip_v** = `false` [🔗](class_animatedsprite2d.md)

- |void| **set_flip_v**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_flipped_v**()

If `true`, texture is flipped vertically.

----

[int](class_int.md) **frame** = `0` [🔗](class_animatedsprite2d.md)

- |void| **set_frame**(value\: [int](class_int.md))
- [int](class_int.md) **get_frame**()

The displayed animation frame's index. Setting this property also resets [frame_progress](class_animatedsprite2d.md). If this is not desired, use [set_frame_and_progress()](class_animatedsprite2d.md).

----

[float](class_float.md) **frame_progress** = `0.0` [🔗](class_animatedsprite2d.md)

- |void| **set_frame_progress**(value\: [float](class_float.md))
- [float](class_float.md) **get_frame_progress**()

The progress value between `0.0` and `1.0` until the current frame transitions to the next frame. If the animation is playing backwards, the value transitions from `1.0` to `0.0`.

----

[Vector2](class_vector2.md) **offset** = `Vector2(0, 0)` [🔗](class_animatedsprite2d.md)

- |void| **set_offset**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_offset**()

The texture's drawing offset.

----

[float](class_float.md) **speed_scale** = `1.0` [🔗](class_animatedsprite2d.md)

- |void| **set_speed_scale**(value\: [float](class_float.md))
- [float](class_float.md) **get_speed_scale**()

The speed scaling ratio. For example, if this value is `1`, then the animation plays at normal speed. If it's `0.5`, then it plays at half speed. If it's `2`, then it plays at double speed.

If set to a negative value, the animation is played in reverse. If set to `0`, the animation will not advance.

----

[SpriteFrames](class_spriteframes.md) **sprite_frames** [🔗](class_animatedsprite2d.md)

- |void| **set_sprite_frames**(value\: [SpriteFrames](class_spriteframes.md))
- [SpriteFrames](class_spriteframes.md) **get_sprite_frames**()

The [SpriteFrames](class_spriteframes.md) resource containing the animation(s). Allows you the option to load, edit, clear, make unique and save the states of the [SpriteFrames](class_spriteframes.md) resource.

----

## Method Descriptions

[float](class_float.md) **get_playing_speed**() |const| [🔗](class_animatedsprite2d.md)

Returns the actual playing speed of current animation or `0` if not playing. This speed is the [speed_scale](class_animatedsprite2d.md) property multiplied by `custom_speed` argument specified when calling the [play()](class_animatedsprite2d.md) method.

Returns a negative value if the current animation is playing backwards.

----

[bool](class_bool.md) **is_playing**() |const| [🔗](class_animatedsprite2d.md)

Returns `true` if an animation is currently playing (even if [speed_scale](class_animatedsprite2d.md) and/or `custom_speed` are `0`).

----

|void| **pause**() [🔗](class_animatedsprite2d.md)

Pauses the currently playing animation. The [frame](class_animatedsprite2d.md) and [frame_progress](class_animatedsprite2d.md) will be kept and calling [play()](class_animatedsprite2d.md) or [play_backwards()](class_animatedsprite2d.md) without arguments will resume the animation from the current playback position.

See also [stop()](class_animatedsprite2d.md).

----

|void| **play**(name\: [StringName](class_stringname.md) = &"", custom_speed\: [float](class_float.md) = 1.0, from_end\: [bool](class_bool.md) = false) [🔗](class_animatedsprite2d.md)

Plays the animation with key `name`. If `custom_speed` is negative and `from_end` is `true`, the animation will play backwards (which is equivalent to calling [play_backwards()](class_animatedsprite2d.md)).

If this method is called with that same animation `name`, or with no `name` parameter, the assigned animation will resume playing if it was paused.

----

|void| **play_backwards**(name\: [StringName](class_stringname.md) = &"") [🔗](class_animatedsprite2d.md)

Plays the animation with key `name` in reverse.

This method is a shorthand for [play()](class_animatedsprite2d.md) with `custom_speed = -1.0` and `from_end = true`, so see its description for more information.

----

|void| **set_frame_and_progress**(frame\: [int](class_int.md), progress\: [float](class_float.md)) [🔗](class_animatedsprite2d.md)

Sets [frame](class_animatedsprite2d.md) and [frame_progress](class_animatedsprite2d.md) to the given values. Unlike setting [frame](class_animatedsprite2d.md), this method does not reset the [frame_progress](class_animatedsprite2d.md) to `0.0` implicitly.

**Example:** Change the animation while keeping the same [frame](class_animatedsprite2d.md) and [frame_progress](class_animatedsprite2d.md):

```gdscript
var current_frame = animated_sprite.get_frame()
var current_progress = animated_sprite.get_frame_progress()
animated_sprite.play("walk_another_skin")
animated_sprite.set_frame_and_progress(current_frame, current_progress)
```

----

|void| **stop**() [🔗](class_animatedsprite2d.md)

Stops the currently playing animation. The animation position is reset to `0` and the `custom_speed` is reset to `1.0`. See also [pause()](class_animatedsprite2d.md).
