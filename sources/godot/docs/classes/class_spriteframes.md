---
title: "SpriteFrames"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_spriteframes.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_spriteframes.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_spriteframes.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9b81f0a25a95d7ecbbf57d80ba24aa6ab30d9d44ff93483586485f8ae7cc12b8
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# SpriteFrames

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Sprite frame library for AnimatedSprite2D and AnimatedSprite3D.

## Description

Sprite frame library for an [AnimatedSprite2D](class_animatedsprite2d.md) or [AnimatedSprite3D](class_animatedsprite3d.md) node. Contains frames and animation data for playback.

## Methods

| \|void\| | [add_animation](class_spriteframes.md)(anim\: [StringName](class_stringname.md)) |
| --- | --- |
| \|void\| | [add_frame](class_spriteframes.md)(anim\: [StringName](class_stringname.md), texture\: [Texture2D](class_texture2d.md), duration\: [float](class_float.md) = 1.0, at_position\: [int](class_int.md) = -1) |
| \|void\| | [clear](class_spriteframes.md)(anim\: [StringName](class_stringname.md)) |
| \|void\| | [clear_all](class_spriteframes.md)() |
| \|void\| | [duplicate_animation](class_spriteframes.md)(anim_from\: [StringName](class_stringname.md), anim_to\: [StringName](class_stringname.md)) |
| [bool](class_bool.md) | [get_animation_loop](class_spriteframes.md)(anim\: [StringName](class_stringname.md)) \|const\| |
| [LoopMode](class_spriteframes.md) | [get_animation_loop_mode](class_spriteframes.md)(anim\: [StringName](class_stringname.md)) \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [get_animation_names](class_spriteframes.md)() \|const\| |
| [float](class_float.md) | [get_animation_speed](class_spriteframes.md)(anim\: [StringName](class_stringname.md)) \|const\| |
| [int](class_int.md) | [get_frame_count](class_spriteframes.md)(anim\: [StringName](class_stringname.md)) \|const\| |
| [float](class_float.md) | [get_frame_duration](class_spriteframes.md)(anim\: [StringName](class_stringname.md), idx\: [int](class_int.md)) \|const\| |
| [Texture2D](class_texture2d.md) | [get_frame_texture](class_spriteframes.md)(anim\: [StringName](class_stringname.md), idx\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [has_animation](class_spriteframes.md)(anim\: [StringName](class_stringname.md)) \|const\| |
| \|void\| | [remove_animation](class_spriteframes.md)(anim\: [StringName](class_stringname.md)) |
| \|void\| | [remove_frame](class_spriteframes.md)(anim\: [StringName](class_stringname.md), idx\: [int](class_int.md)) |
| \|void\| | [rename_animation](class_spriteframes.md)(anim\: [StringName](class_stringname.md), newname\: [StringName](class_stringname.md)) |
| \|void\| | [set_animation_loop](class_spriteframes.md)(anim\: [StringName](class_stringname.md), loop\: [bool](class_bool.md)) |
| \|void\| | [set_animation_loop_mode](class_spriteframes.md)(anim\: [StringName](class_stringname.md), loop_mode\: [LoopMode](class_spriteframes.md)) |
| \|void\| | [set_animation_speed](class_spriteframes.md)(anim\: [StringName](class_stringname.md), fps\: [float](class_float.md)) |
| \|void\| | [set_frame](class_spriteframes.md)(anim\: [StringName](class_stringname.md), idx\: [int](class_int.md), texture\: [Texture2D](class_texture2d.md), duration\: [float](class_float.md) = 1.0) |

----

## Enumerations

enum **LoopMode**: [🔗](class_spriteframes.md)

[LoopMode](class_spriteframes.md) **LOOP_NONE** = `0`

The animation plays once and stops when it reaches the end, or the start if played in reverse.

[LoopMode](class_spriteframes.md) **LOOP_LINEAR** = `1`

The animation restarts from the beginning when it reaches the end, or from the end if played in reverse, repeating continuously.

[LoopMode](class_spriteframes.md) **LOOP_PINGPONG** = `2`

The animation alternates direction each time it reaches the end or start, playing forward and then in reverse repeatedly.

**Note:** Both [AnimatedSprite2D](class_animatedsprite2d.md) and [AnimatedSprite3D](class_animatedsprite3d.md) play the first/last frame for its duration only once at each end of the animation loop (instead of twice, once per forward/backward animation direction).

----

## Method Descriptions

|void| **add_animation**(anim\: [StringName](class_stringname.md)) [🔗](class_spriteframes.md)

Adds a new `anim` animation to the library.

----

|void| **add_frame**(anim\: [StringName](class_stringname.md), texture\: [Texture2D](class_texture2d.md), duration\: [float](class_float.md) = 1.0, at_position\: [int](class_int.md) = -1) [🔗](class_spriteframes.md)

Adds a frame to the `anim` animation. If `at_position` is `-1`, the frame will be added to the end of the animation. `duration` specifies the relative duration, see [get_frame_duration()](class_spriteframes.md) for details.

----

|void| **clear**(anim\: [StringName](class_stringname.md)) [🔗](class_spriteframes.md)

Removes all frames from the `anim` animation.

----

|void| **clear_all**() [🔗](class_spriteframes.md)

Removes all animations. An empty `default` animation will be created.

----

|void| **duplicate_animation**(anim_from\: [StringName](class_stringname.md), anim_to\: [StringName](class_stringname.md)) [🔗](class_spriteframes.md)

Duplicates the animation `anim_from` to a new animation named `anim_to`. Fails if `anim_to` already exists, or if `anim_from` does not exist.

----

[bool](class_bool.md) **get_animation_loop**(anim\: [StringName](class_stringname.md)) |const| [🔗](class_spriteframes.md)

**Deprecated:** Use [get_animation_loop_mode()](class_spriteframes.md) instead.

Returns `true` if `get_animation_loop_mode(anim) == LOOP_LINEAR`. Otherwise, returns `false`.

----

[LoopMode](class_spriteframes.md) **get_animation_loop_mode**(anim\: [StringName](class_stringname.md)) |const| [🔗](class_spriteframes.md)

Returns the loop mode for the `anim` animation.

----

[PackedStringArray](class_packedstringarray.md) **get_animation_names**() |const| [🔗](class_spriteframes.md)

Returns an array containing the names associated to each animation. Values are placed in alphabetical order.

----

[float](class_float.md) **get_animation_speed**(anim\: [StringName](class_stringname.md)) |const| [🔗](class_spriteframes.md)

Returns the speed in frames per second for the `anim` animation.

----

[int](class_int.md) **get_frame_count**(anim\: [StringName](class_stringname.md)) |const| [🔗](class_spriteframes.md)

Returns the number of frames for the `anim` animation.

----

[float](class_float.md) **get_frame_duration**(anim\: [StringName](class_stringname.md), idx\: [int](class_int.md)) |const| [🔗](class_spriteframes.md)

Returns a relative duration of the frame `idx` in the `anim` animation (defaults to `1.0`). For example, a frame with a duration of `2.0` is displayed twice as long as a frame with a duration of `1.0`. You can calculate the absolute duration (in seconds) of a frame using the following formula:

```
absolute_duration = relative_duration / (animation_fps * abs(playing_speed))
```

In this example, `playing_speed` refers to either [AnimatedSprite2D.get_playing_speed()](class_animatedsprite2d.md) or [AnimatedSprite3D.get_playing_speed()](class_animatedsprite3d.md).

----

[Texture2D](class_texture2d.md) **get_frame_texture**(anim\: [StringName](class_stringname.md), idx\: [int](class_int.md)) |const| [🔗](class_spriteframes.md)

Returns the texture of the frame `idx` in the `anim` animation.

----

[bool](class_bool.md) **has_animation**(anim\: [StringName](class_stringname.md)) |const| [🔗](class_spriteframes.md)

Returns `true` if the `anim` animation exists.

----

|void| **remove_animation**(anim\: [StringName](class_stringname.md)) [🔗](class_spriteframes.md)

Removes the `anim` animation.

----

|void| **remove_frame**(anim\: [StringName](class_stringname.md), idx\: [int](class_int.md)) [🔗](class_spriteframes.md)

Removes the `anim` animation's frame `idx`.

----

|void| **rename_animation**(anim\: [StringName](class_stringname.md), newname\: [StringName](class_stringname.md)) [🔗](class_spriteframes.md)

Changes the `anim` animation's name to `newname`.

----

|void| **set_animation_loop**(anim\: [StringName](class_stringname.md), loop\: [bool](class_bool.md)) [🔗](class_spriteframes.md)

**Deprecated:** Use [set_animation_loop_mode()](class_spriteframes.md) instead.

If `loop` is `false` equivalent to `set_animation_loop_mode(LOOP_NONE)`.

If `loop` is `true` equivalent to `set_animation_loop_mode(LOOP_LINEAR)`.

----

|void| **set_animation_loop_mode**(anim\: [StringName](class_stringname.md), loop_mode\: [LoopMode](class_spriteframes.md)) [🔗](class_spriteframes.md)

Sets the `loop_mode` for the `anim` animation.

----

|void| **set_animation_speed**(anim\: [StringName](class_stringname.md), fps\: [float](class_float.md)) [🔗](class_spriteframes.md)

Sets the speed for the `anim` animation in frames per second.

----

|void| **set_frame**(anim\: [StringName](class_stringname.md), idx\: [int](class_int.md), texture\: [Texture2D](class_texture2d.md), duration\: [float](class_float.md) = 1.0) [🔗](class_spriteframes.md)

Sets the `texture` and the `duration` of the frame `idx` in the `anim` animation. `duration` specifies the relative duration, see [get_frame_duration()](class_spriteframes.md) for details.
