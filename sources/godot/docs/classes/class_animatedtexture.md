---
title: "AnimatedTexture"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_animatedtexture.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_animatedtexture.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_animatedtexture.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4a9f94ac9ea81e9500ba593c3e82aa1be15dee6236d38702d05379af1bf167ff
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AnimatedTexture

**Deprecated:** This class does not work properly in current versions and may be removed in the future. There is currently no equivalent workaround.

**Inherits:** [Texture2D](class_texture2d.md) **<** [Texture](class_texture.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Proxy texture for simple frame-based animations.

## Description

**AnimatedTexture** is a resource format for frame-based animations, where multiple textures can be chained automatically with a predefined delay for each frame. Unlike [AnimationPlayer](class_animationplayer.md) or [AnimatedSprite2D](class_animatedsprite2d.md), it isn't a [Node](class_node.md), but has the advantage of being usable anywhere a [Texture2D](class_texture2d.md) resource can be used, e.g. in a [TileSet](class_tileset.md).

The playback of the animation is controlled by the [speed_scale](class_animatedtexture.md) property, as well as each frame's duration (see [set_frame_duration()](class_animatedtexture.md)). The animation loops, i.e. it will restart at frame 0 automatically after playing the last frame.

**AnimatedTexture** currently requires all frame textures to have the same size, otherwise the bigger ones will be cropped to match the smallest one.

**Note:** AnimatedTexture doesn't support using [AtlasTexture](class_atlastexture.md)s. Each frame needs to be a separate [Texture2D](class_texture2d.md).

**Warning:** The current implementation is not efficient for the modern renderers.

## Properties

| [int](class_int.md) | [current_frame](class_animatedtexture.md) |  |
| --- | --- | --- |
| [int](class_int.md) | [frames](class_animatedtexture.md) | `1` |
| [bool](class_bool.md) | [one_shot](class_animatedtexture.md) | `false` |
| [bool](class_bool.md) | [pause](class_animatedtexture.md) | `false` |
| [bool](class_bool.md) | resource_local_to_scene | `false` (overrides [Resource](class_resource.md)) |
| [float](class_float.md) | [speed_scale](class_animatedtexture.md) | `1.0` |

## Methods

| [float](class_float.md) | [get_frame_duration](class_animatedtexture.md)(frame\: [int](class_int.md)) \|const\| |
| --- | --- |
| [Texture2D](class_texture2d.md) | [get_frame_texture](class_animatedtexture.md)(frame\: [int](class_int.md)) \|const\| |
| \|void\| | [set_frame_duration](class_animatedtexture.md)(frame\: [int](class_int.md), duration\: [float](class_float.md)) |
| \|void\| | [set_frame_texture](class_animatedtexture.md)(frame\: [int](class_int.md), texture\: [Texture2D](class_texture2d.md)) |

----

## Constants

**MAX_FRAMES** = `256` [🔗](class_animatedtexture.md)

The maximum number of frames supported by **AnimatedTexture**. If you need more frames in your animation, use [AnimationPlayer](class_animationplayer.md) or [AnimatedSprite2D](class_animatedsprite2d.md).

----

## Property Descriptions

[int](class_int.md) **current_frame** [🔗](class_animatedtexture.md)

- |void| **set_current_frame**(value\: [int](class_int.md))
- [int](class_int.md) **get_current_frame**()

Sets the currently visible frame of the texture. Setting this frame while playing resets the current frame time, so the newly selected frame plays for its whole configured frame duration.

----

[int](class_int.md) **frames** = `1` [🔗](class_animatedtexture.md)

- |void| **set_frames**(value\: [int](class_int.md))
- [int](class_int.md) **get_frames**()

Number of frames to use in the animation. While you can create the frames independently with [set_frame_texture()](class_animatedtexture.md), you need to set this value for the animation to take new frames into account. The maximum number of frames is [MAX_FRAMES](class_animatedtexture.md).

----

[bool](class_bool.md) **one_shot** = `false` [🔗](class_animatedtexture.md)

- |void| **set_one_shot**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_one_shot**()

If `true`, the animation will only play once and will not loop back to the first frame after reaching the end. Note that reaching the end will not set [pause](class_animatedtexture.md) to `true`.

----

[bool](class_bool.md) **pause** = `false` [🔗](class_animatedtexture.md)

- |void| **set_pause**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_pause**()

If `true`, the animation will pause where it currently is (i.e. at [current_frame](class_animatedtexture.md)). The animation will continue from where it was paused when changing this property to `false`.

----

[float](class_float.md) **speed_scale** = `1.0` [🔗](class_animatedtexture.md)

- |void| **set_speed_scale**(value\: [float](class_float.md))
- [float](class_float.md) **get_speed_scale**()

The animation speed is multiplied by this value. If set to a negative value, the animation is played in reverse.

----

## Method Descriptions

[float](class_float.md) **get_frame_duration**(frame\: [int](class_int.md)) |const| [🔗](class_animatedtexture.md)

Returns the given `frame`'s duration, in seconds.

----

[Texture2D](class_texture2d.md) **get_frame_texture**(frame\: [int](class_int.md)) |const| [🔗](class_animatedtexture.md)

Returns the given frame's [Texture2D](class_texture2d.md).

----

|void| **set_frame_duration**(frame\: [int](class_int.md), duration\: [float](class_float.md)) [🔗](class_animatedtexture.md)

Sets the duration of any given `frame`. The final duration is affected by the [speed_scale](class_animatedtexture.md). If set to `0`, the frame is skipped during playback.

----

|void| **set_frame_texture**(frame\: [int](class_int.md), texture\: [Texture2D](class_texture2d.md)) [🔗](class_animatedtexture.md)

Assigns a [Texture2D](class_texture2d.md) to the given frame. Frame IDs start at 0, so the first frame has ID 0, and the last frame of the animation has ID [frames](class_animatedtexture.md) - 1.

You can define any number of textures up to [MAX_FRAMES](class_animatedtexture.md), but keep in mind that only frames from 0 to [frames](class_animatedtexture.md) - 1 will be part of the animation.
