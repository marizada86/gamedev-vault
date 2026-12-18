---
title: "AnimatedSprite3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_animatedsprite3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_animatedsprite3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_animatedsprite3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0e3e3c4d0b7df965b7603423c673e7604565136d1b00de9ce45b4ee3d1151a62
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AnimatedSprite3D

**Inherits:** [SpriteBase3D](class_spritebase3d.md) **<** [GeometryInstance3D](class_geometryinstance3d.md) **<** [VisualInstance3D](class_visualinstance3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

2D sprite node in 3D world, that can use multiple 2D textures for animation.

## Description

**AnimatedSprite3D** is similar to the [Sprite3D](class_sprite3d.md) node, except it carries multiple textures as animation [sprite_frames](class_animatedsprite3d.md). Animations are created using a [SpriteFrames](class_spriteframes.md) resource, which allows you to import image files (or a folder containing said files) to provide the animation frames for the sprite. The [SpriteFrames](class_spriteframes.md) resource can be configured in the editor via the SpriteFrames bottom panel.

## Tutorials

- [2D Sprite animation (also applies to 3D)](../tutorials/2d/2d_sprite_animation.md)

## Properties

| [StringName](class_stringname.md) | [animation](class_animatedsprite3d.md) | `&"default"` |
| --- | --- | --- |
| [String](class_string.md) | [autoplay](class_animatedsprite3d.md) | `""` |
| [int](class_int.md) | [frame](class_animatedsprite3d.md) | `0` |
| [float](class_float.md) | [frame_progress](class_animatedsprite3d.md) | `0.0` |
| [float](class_float.md) | [speed_scale](class_animatedsprite3d.md) | `1.0` |
| [SpriteFrames](class_spriteframes.md) | [sprite_frames](class_animatedsprite3d.md) |  |

## Methods

| [float](class_float.md) | [get_playing_speed](class_animatedsprite3d.md)() \|const\| |
| --- | --- |
| [bool](class_bool.md) | [is_playing](class_animatedsprite3d.md)() \|const\| |
| \|void\| | [pause](class_animatedsprite3d.md)() |
| \|void\| | [play](class_animatedsprite3d.md)(name\: [StringName](class_stringname.md) = &"", custom_speed\: [float](class_float.md) = 1.0, from_end\: [bool](class_bool.md) = false) |
| \|void\| | [play_backwards](class_animatedsprite3d.md)(name\: [StringName](class_stringname.md) = &"") |
| \|void\| | [set_frame_and_progress](class_animatedsprite3d.md)(frame\: [int](class_int.md), progress\: [float](class_float.md)) |
| \|void\| | [stop](class_animatedsprite3d.md)() |

----

## Signals

**animation_changed**() [🔗](class_animatedsprite3d.md)

Emitted when [animation](class_animatedsprite3d.md) changes.

----

**animation_finished**() [🔗](class_animatedsprite3d.md)

Emitted when the animation reaches the end, or the start if it is played in reverse. When the animation finishes, it pauses the playback.

**Note:** This signal is not emitted if an animation is looping.

----

**animation_looped**() [🔗](class_animatedsprite3d.md)

Emitted when the animation loops.

----

**frame_changed**() [🔗](class_animatedsprite3d.md)

Emitted when [frame](class_animatedsprite3d.md) changes.

----

**sprite_frames_changed**() [🔗](class_animatedsprite3d.md)

Emitted when [sprite_frames](class_animatedsprite3d.md) changes.

----

## Property Descriptions

[StringName](class_stringname.md) **animation** = `&"default"` [🔗](class_animatedsprite3d.md)

- |void| **set_animation**(value\: [StringName](class_stringname.md))
- [StringName](class_stringname.md) **get_animation**()

The current animation from the [sprite_frames](class_animatedsprite3d.md) resource. If this value is changed, the [frame](class_animatedsprite3d.md) counter and the [frame_progress](class_animatedsprite3d.md) are reset.

----

[String](class_string.md) **autoplay** = `""` [🔗](class_animatedsprite3d.md)

- |void| **set_autoplay**(value\: [String](class_string.md))
- [String](class_string.md) **get_autoplay**()

The key of the animation to play when the scene loads.

----

[int](class_int.md) **frame** = `0` [🔗](class_animatedsprite3d.md)

- |void| **set_frame**(value\: [int](class_int.md))
- [int](class_int.md) **get_frame**()

The displayed animation frame's index. Setting this property also resets [frame_progress](class_animatedsprite3d.md). If this is not desired, use [set_frame_and_progress()](class_animatedsprite3d.md).

----

[float](class_float.md) **frame_progress** = `0.0` [🔗](class_animatedsprite3d.md)

- |void| **set_frame_progress**(value\: [float](class_float.md))
- [float](class_float.md) **get_frame_progress**()

The progress value between `0.0` and `1.0` until the current frame transitions to the next frame. If the animation is playing backwards, the value transitions from `1.0` to `0.0`.

----

[float](class_float.md) **speed_scale** = `1.0` [🔗](class_animatedsprite3d.md)

- |void| **set_speed_scale**(value\: [float](class_float.md))
- [float](class_float.md) **get_speed_scale**()

The speed scaling ratio. For example, if this value is `1`, then the animation plays at normal speed. If it's `0.5`, then it plays at half speed. If it's `2`, then it plays at double speed.

If set to a negative value, the animation is played in reverse. If set to `0`, the animation will not advance.

----

[SpriteFrames](class_spriteframes.md) **sprite_frames** [🔗](class_animatedsprite3d.md)

- |void| **set_sprite_frames**(value\: [SpriteFrames](class_spriteframes.md))
- [SpriteFrames](class_spriteframes.md) **get_sprite_frames**()

The [SpriteFrames](class_spriteframes.md) resource containing the animation(s). Allows you the option to load, edit, clear, make unique and save the states of the [SpriteFrames](class_spriteframes.md) resource.

----

## Method Descriptions

[float](class_float.md) **get_playing_speed**() |const| [🔗](class_animatedsprite3d.md)

Returns the actual playing speed of current animation or `0` if not playing. This speed is the [speed_scale](class_animatedsprite3d.md) property multiplied by `custom_speed` argument specified when calling the [play()](class_animatedsprite3d.md) method.

Returns a negative value if the current animation is playing backwards.

----

[bool](class_bool.md) **is_playing**() |const| [🔗](class_animatedsprite3d.md)

Returns `true` if an animation is currently playing (even if [speed_scale](class_animatedsprite3d.md) and/or `custom_speed` are `0`).

----

|void| **pause**() [🔗](class_animatedsprite3d.md)

Pauses the currently playing animation. The [frame](class_animatedsprite3d.md) and [frame_progress](class_animatedsprite3d.md) will be kept and calling [play()](class_animatedsprite3d.md) or [play_backwards()](class_animatedsprite3d.md) without arguments will resume the animation from the current playback position.

See also [stop()](class_animatedsprite3d.md).

----

|void| **play**(name\: [StringName](class_stringname.md) = &"", custom_speed\: [float](class_float.md) = 1.0, from_end\: [bool](class_bool.md) = false) [🔗](class_animatedsprite3d.md)

Plays the animation with key `name`. If `custom_speed` is negative and `from_end` is `true`, the animation will play backwards (which is equivalent to calling [play_backwards()](class_animatedsprite3d.md)).

If this method is called with that same animation `name`, or with no `name` parameter, the assigned animation will resume playing if it was paused.

----

|void| **play_backwards**(name\: [StringName](class_stringname.md) = &"") [🔗](class_animatedsprite3d.md)

Plays the animation with key `name` in reverse.

This method is a shorthand for [play()](class_animatedsprite3d.md) with `custom_speed = -1.0` and `from_end = true`, so see its description for more information.

----

|void| **set_frame_and_progress**(frame\: [int](class_int.md), progress\: [float](class_float.md)) [🔗](class_animatedsprite3d.md)

Sets [frame](class_animatedsprite3d.md) and [frame_progress](class_animatedsprite3d.md) to the given values. Unlike setting [frame](class_animatedsprite3d.md), this method does not reset the [frame_progress](class_animatedsprite3d.md) to `0.0` implicitly.

**Example:** Change the animation while keeping the same [frame](class_animatedsprite3d.md) and [frame_progress](class_animatedsprite3d.md):

```gdscript
var current_frame = animated_sprite.get_frame()
var current_progress = animated_sprite.get_frame_progress()
animated_sprite.play("walk_another_skin")
animated_sprite.set_frame_and_progress(current_frame, current_progress)
```

----

|void| **stop**() [🔗](class_animatedsprite3d.md)

Stops the currently playing animation. The animation position is reset to `0` and the `custom_speed` is reset to `1.0`. See also [pause()](class_animatedsprite3d.md).
