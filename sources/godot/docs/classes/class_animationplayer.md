---
title: "AnimationPlayer"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_animationplayer.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_animationplayer.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_animationplayer.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1b68d4d835a2a081cd2c65eb9c935f222405249a31820486dd0f3cdfd7485f44
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AnimationPlayer

**Inherits:** [AnimationMixer](class_animationmixer.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A node used for animation playback.

## Description

An animation player is used for general-purpose playback of animations. It contains a dictionary of [AnimationLibrary](class_animationlibrary.md) resources and custom blend times between animation transitions.

Some methods and properties use a single key to reference an animation directly. These keys are formatted as the key for the library, followed by a forward slash, then the key for the animation within the library, for example `"movement/run"`. If the library's key is an empty string (known as the default library), the forward slash is omitted, being the same key used by the library.

**AnimationPlayer** is better-suited than [Tween](class_tween.md) for more complex animations, for example ones with non-trivial timings. It can also be used over [Tween](class_tween.md) if the animation track editor is more convenient than doing it in code.

Updating the target properties of animations occurs at the process frame.

## Tutorials

- [2D Sprite animation](../tutorials/2d/2d_sprite_animation.md)

- [Animation documentation index](../tutorials/animation/index.md)

- [Third Person Shooter (TPS) Demo](https://store.godotengine.org/asset/godot-foundation/third-person-shooter-demo/)

## Properties

| [StringName](class_stringname.md) | [assigned_animation](class_animationplayer.md) |  |
| --- | --- | --- |
| [StringName](class_stringname.md) | [autoplay](class_animationplayer.md) | `&""` |
| [bool](class_bool.md) | [clear_cache_on_stop](class_animationplayer.md) | `true` |
| [StringName](class_stringname.md) | [current_animation](class_animationplayer.md) | `&""` |
| [float](class_float.md) | [current_animation_length](class_animationplayer.md) |  |
| [float](class_float.md) | [current_animation_position](class_animationplayer.md) |  |
| [bool](class_bool.md) | [movie_quit_on_finish](class_animationplayer.md) | `false` |
| [bool](class_bool.md) | [playback_auto_capture](class_animationplayer.md) | `true` |
| [float](class_float.md) | [playback_auto_capture_duration](class_animationplayer.md) | `-1.0` |
| [EaseType](class_tween.md) | [playback_auto_capture_ease_type](class_animationplayer.md) | `0` |
| [TransitionType](class_tween.md) | [playback_auto_capture_transition_type](class_animationplayer.md) | `0` |
| [float](class_float.md) | [playback_default_blend_time](class_animationplayer.md) | `0.0` |
| [float](class_float.md) | [speed_scale](class_animationplayer.md) | `1.0` |

## Methods

| [StringName](class_stringname.md) | [animation_get_next](class_animationplayer.md)(animation_from\: [StringName](class_stringname.md)) \|const\| |
| --- | --- |
| \|void\| | [animation_set_next](class_animationplayer.md)(animation_from\: [StringName](class_stringname.md), animation_to\: [StringName](class_stringname.md)) |
| \|void\| | [clear_queue](class_animationplayer.md)() |
| [float](class_float.md) | [get_blend_time](class_animationplayer.md)(animation_from\: [StringName](class_stringname.md), animation_to\: [StringName](class_stringname.md)) \|const\| |
| [AnimationMethodCallMode](class_animationplayer.md) | [get_method_call_mode](class_animationplayer.md)() \|const\| |
| [float](class_float.md) | [get_playing_speed](class_animationplayer.md)() \|const\| |
| [AnimationProcessCallback](class_animationplayer.md) | [get_process_callback](class_animationplayer.md)() \|const\| |
| [Array](class_array.md)\[[StringName](class_stringname.md)\] | [get_queue](class_animationplayer.md)() |
| [NodePath](class_nodepath.md) | [get_root](class_animationplayer.md)() \|const\| |
| [float](class_float.md) | [get_section_end_time](class_animationplayer.md)() \|const\| |
| [float](class_float.md) | [get_section_start_time](class_animationplayer.md)() \|const\| |
| [bool](class_bool.md) | [has_section](class_animationplayer.md)() \|const\| |
| [bool](class_bool.md) | [is_animation_active](class_animationplayer.md)() \|const\| |
| [bool](class_bool.md) | [is_playing](class_animationplayer.md)() \|const\| |
| \|void\| | [pause](class_animationplayer.md)() |
| \|void\| | [play](class_animationplayer.md)(name\: [StringName](class_stringname.md) = &"", custom_blend\: [float](class_float.md) = -1, custom_speed\: [float](class_float.md) = 1.0, from_end\: [bool](class_bool.md) = false) |
| \|void\| | [play_backwards](class_animationplayer.md)(name\: [StringName](class_stringname.md) = &"", custom_blend\: [float](class_float.md) = -1) |
| \|void\| | [play_section](class_animationplayer.md)(name\: [StringName](class_stringname.md) = &"", start_time\: [float](class_float.md) = -1, end_time\: [float](class_float.md) = -1, custom_blend\: [float](class_float.md) = -1, custom_speed\: [float](class_float.md) = 1.0, from_end\: [bool](class_bool.md) = false) |
| \|void\| | [play_section_backwards](class_animationplayer.md)(name\: [StringName](class_stringname.md) = &"", start_time\: [float](class_float.md) = -1, end_time\: [float](class_float.md) = -1, custom_blend\: [float](class_float.md) = -1) |
| \|void\| | [play_section_with_markers](class_animationplayer.md)(name\: [StringName](class_stringname.md) = &"", start_marker\: [StringName](class_stringname.md) = &"", end_marker\: [StringName](class_stringname.md) = &"", custom_blend\: [float](class_float.md) = -1, custom_speed\: [float](class_float.md) = 1.0, from_end\: [bool](class_bool.md) = false) |
| \|void\| | [play_section_with_markers_backwards](class_animationplayer.md)(name\: [StringName](class_stringname.md) = &"", start_marker\: [StringName](class_stringname.md) = &"", end_marker\: [StringName](class_stringname.md) = &"", custom_blend\: [float](class_float.md) = -1) |
| \|void\| | [play_with_capture](class_animationplayer.md)(name\: [StringName](class_stringname.md) = &"", duration\: [float](class_float.md) = -1.0, custom_blend\: [float](class_float.md) = -1, custom_speed\: [float](class_float.md) = 1.0, from_end\: [bool](class_bool.md) = false, trans_type\: [TransitionType](class_tween.md) = 0, ease_type\: [EaseType](class_tween.md) = 0) |
| \|void\| | [queue](class_animationplayer.md)(name\: [StringName](class_stringname.md)) |
| \|void\| | [reset_section](class_animationplayer.md)() |
| \|void\| | [seek](class_animationplayer.md)(seconds\: [float](class_float.md), update\: [bool](class_bool.md) = false, update_only\: [bool](class_bool.md) = false) |
| \|void\| | [set_blend_time](class_animationplayer.md)(animation_from\: [StringName](class_stringname.md), animation_to\: [StringName](class_stringname.md), sec\: [float](class_float.md)) |
| \|void\| | [set_method_call_mode](class_animationplayer.md)(mode\: [AnimationMethodCallMode](class_animationplayer.md)) |
| \|void\| | [set_process_callback](class_animationplayer.md)(mode\: [AnimationProcessCallback](class_animationplayer.md)) |
| \|void\| | [set_root](class_animationplayer.md)(path\: [NodePath](class_nodepath.md)) |
| \|void\| | [set_section](class_animationplayer.md)(start_time\: [float](class_float.md) = -1, end_time\: [float](class_float.md) = -1) |
| \|void\| | [set_section_with_markers](class_animationplayer.md)(start_marker\: [StringName](class_stringname.md) = &"", end_marker\: [StringName](class_stringname.md) = &"") |
| \|void\| | [stop](class_animationplayer.md)(keep_state\: [bool](class_bool.md) = false) |

----

## Signals

**animation_changed**(old_name\: [StringName](class_stringname.md), new_name\: [StringName](class_stringname.md)) [🔗](class_animationplayer.md)

Emitted when a queued animation plays after the previous animation finished. See also [queue()](class_animationplayer.md).

**Note:** The signal is not emitted when the animation is changed via [play()](class_animationplayer.md) or by an [AnimationTree](class_animationtree.md).

----

**current_animation_changed**(anim_name\: [StringName](class_stringname.md)) [🔗](class_animationplayer.md)

Emitted when [current_animation](class_animationplayer.md) changes.

----

## Enumerations

enum **AnimationProcessCallback**: [🔗](class_animationplayer.md)

[AnimationProcessCallback](class_animationplayer.md) **ANIMATION_PROCESS_PHYSICS** = `0`

**Deprecated:** See [AnimationMixer.ANIMATION_CALLBACK_MODE_PROCESS_PHYSICS](class_animationmixer.md).

[AnimationProcessCallback](class_animationplayer.md) **ANIMATION_PROCESS_IDLE** = `1`

**Deprecated:** See [AnimationMixer.ANIMATION_CALLBACK_MODE_PROCESS_IDLE](class_animationmixer.md).

[AnimationProcessCallback](class_animationplayer.md) **ANIMATION_PROCESS_MANUAL** = `2`

**Deprecated:** See [AnimationMixer.ANIMATION_CALLBACK_MODE_PROCESS_MANUAL](class_animationmixer.md).

----

enum **AnimationMethodCallMode**: [🔗](class_animationplayer.md)

[AnimationMethodCallMode](class_animationplayer.md) **ANIMATION_METHOD_CALL_DEFERRED** = `0`

**Deprecated:** See [AnimationMixer.ANIMATION_CALLBACK_MODE_METHOD_DEFERRED](class_animationmixer.md).

[AnimationMethodCallMode](class_animationplayer.md) **ANIMATION_METHOD_CALL_IMMEDIATE** = `1`

**Deprecated:** See [AnimationMixer.ANIMATION_CALLBACK_MODE_METHOD_IMMEDIATE](class_animationmixer.md).

----

## Property Descriptions

[StringName](class_stringname.md) **assigned_animation** [🔗](class_animationplayer.md)

- |void| **set_assigned_animation**(value\: [StringName](class_stringname.md))
- [StringName](class_stringname.md) **get_assigned_animation**()

If playing, the current animation's key, otherwise, the animation last played. When set, this changes the animation, but will not play it unless already playing. See also [current_animation](class_animationplayer.md).

----

[StringName](class_stringname.md) **autoplay** = `&""` [🔗](class_animationplayer.md)

- |void| **set_autoplay**(value\: [StringName](class_stringname.md))
- [StringName](class_stringname.md) **get_autoplay**()

The key of the animation to play when the scene loads.

----

[bool](class_bool.md) **clear_cache_on_stop** = `true` [🔗](class_animationplayer.md)

- |void| **set_clear_cache_on_stop_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_clear_cache_on_stop_enabled**()

If `true`, the animation track cache is cleared when the animation is stopped or the playback queue becomes empty. If `false`, the track cache is preserved, which can improve performance when animations are frequently started and stopped.

----

[StringName](class_stringname.md) **current_animation** = `&""` [🔗](class_animationplayer.md)

- |void| **set_current_animation**(value\: [StringName](class_stringname.md))
- [StringName](class_stringname.md) **get_current_animation**()

The key of the currently playing animation. If no animation is playing, the property's value is an empty string. Changing this value does not restart the animation. See [play()](class_animationplayer.md) for more information on playing animations.

**Note:** While this property appears in the Inspector, it's not meant to be edited, and it's not saved in the scene. This property is mainly used to get the currently playing animation, and internally for animation playback tracks. For more information, see [Animation](class_animation.md).

----

[float](class_float.md) **current_animation_length** [🔗](class_animationplayer.md)

- [float](class_float.md) **get_current_animation_length**()

The length (in seconds) of the currently playing animation.

----

[float](class_float.md) **current_animation_position** [🔗](class_animationplayer.md)

- [float](class_float.md) **get_current_animation_position**()

The position (in seconds) of the currently playing animation.

----

[bool](class_bool.md) **movie_quit_on_finish** = `false` [🔗](class_animationplayer.md)

- |void| **set_movie_quit_on_finish_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_movie_quit_on_finish_enabled**()

If `true` and the engine is running in Movie Maker mode (see [MovieWriter](class_moviewriter.md)), exits the engine with [SceneTree.quit()](class_scenetree.md) as soon as an animation is done playing in this **AnimationPlayer**. A message is printed when the engine quits for this reason.

**Note:** This obeys the same logic as the [AnimationMixer.animation_finished](class_animationmixer.md) signal, so it will not quit the engine if the animation is set to be looping.

----

[bool](class_bool.md) **playback_auto_capture** = `true` [🔗](class_animationplayer.md)

- |void| **set_auto_capture**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_auto_capture**()

If `true`, performs [AnimationMixer.capture()](class_animationmixer.md) before playback automatically. This means just [play_with_capture()](class_animationplayer.md) is executed with default arguments instead of [play()](class_animationplayer.md).

**Note:** Capture interpolation is only performed if the animation contains a capture track. See also [Animation.UPDATE_CAPTURE](class_animation.md).

----

[float](class_float.md) **playback_auto_capture_duration** = `-1.0` [🔗](class_animationplayer.md)

- |void| **set_auto_capture_duration**(value\: [float](class_float.md))
- [float](class_float.md) **get_auto_capture_duration**()

See also [play_with_capture()](class_animationplayer.md) and [AnimationMixer.capture()](class_animationmixer.md).

If [playback_auto_capture_duration](class_animationplayer.md) is negative value, the duration is set to the interval between the current position and the first key.

----

[EaseType](class_tween.md) **playback_auto_capture_ease_type** = `0` [🔗](class_animationplayer.md)

- |void| **set_auto_capture_ease_type**(value\: [EaseType](class_tween.md))
- [EaseType](class_tween.md) **get_auto_capture_ease_type**()

The ease type of the capture interpolation. See also [EaseType](class_tween.md).

----

[TransitionType](class_tween.md) **playback_auto_capture_transition_type** = `0` [🔗](class_animationplayer.md)

- |void| **set_auto_capture_transition_type**(value\: [TransitionType](class_tween.md))
- [TransitionType](class_tween.md) **get_auto_capture_transition_type**()

The transition type of the capture interpolation. See also [TransitionType](class_tween.md).

----

[float](class_float.md) **playback_default_blend_time** = `0.0` [🔗](class_animationplayer.md)

- |void| **set_default_blend_time**(value\: [float](class_float.md))
- [float](class_float.md) **get_default_blend_time**()

The default time in which to blend animations. Ranges from 0 to 4096 with 0.01 precision.

----

[float](class_float.md) **speed_scale** = `1.0` [🔗](class_animationplayer.md)

- |void| **set_speed_scale**(value\: [float](class_float.md))
- [float](class_float.md) **get_speed_scale**()

The speed scaling ratio. For example, if this value is `1`, then the animation plays at normal speed. If it's `0.5`, then it plays at half speed. If it's `2`, then it plays at double speed.

If set to a negative value, the animation is played in reverse. If set to `0`, the animation will not advance.

----

## Method Descriptions

[StringName](class_stringname.md) **animation_get_next**(animation_from\: [StringName](class_stringname.md)) |const| [🔗](class_animationplayer.md)

Returns the key of the animation which is queued to play after the `animation_from` animation.

----

|void| **animation_set_next**(animation_from\: [StringName](class_stringname.md), animation_to\: [StringName](class_stringname.md)) [🔗](class_animationplayer.md)

Triggers the `animation_to` animation when the `animation_from` animation completes.

----

|void| **clear_queue**() [🔗](class_animationplayer.md)

Clears all queued, unplayed animations.

----

[float](class_float.md) **get_blend_time**(animation_from\: [StringName](class_stringname.md), animation_to\: [StringName](class_stringname.md)) |const| [🔗](class_animationplayer.md)

Returns the blend time (in seconds) between two animations, referenced by their keys.

----

[AnimationMethodCallMode](class_animationplayer.md) **get_method_call_mode**() |const| [🔗](class_animationplayer.md)

**Deprecated:** Use [AnimationMixer.callback_mode_method](class_animationmixer.md) instead.

Returns the call mode used for "Call Method" tracks.

----

[float](class_float.md) **get_playing_speed**() |const| [🔗](class_animationplayer.md)

Returns the actual playing speed of current animation or `0` if not playing. This speed is the [speed_scale](class_animationplayer.md) property multiplied by `custom_speed` argument specified when calling the [play()](class_animationplayer.md) method.

Returns a negative value if the current animation is playing backwards.

----

[AnimationProcessCallback](class_animationplayer.md) **get_process_callback**() |const| [🔗](class_animationplayer.md)

**Deprecated:** Use [AnimationMixer.callback_mode_process](class_animationmixer.md) instead.

Returns the process notification in which to update animations.

----

[Array](class_array.md)\[[StringName](class_stringname.md)\] **get_queue**() [🔗](class_animationplayer.md)

Returns a list of the animation keys that are currently queued to play.

----

[NodePath](class_nodepath.md) **get_root**() |const| [🔗](class_animationplayer.md)

**Deprecated:** Use [AnimationMixer.root_node](class_animationmixer.md) instead.

Returns the node which node path references will travel from.

----

[float](class_float.md) **get_section_end_time**() |const| [🔗](class_animationplayer.md)

Returns the end time of the section currently being played.

----

[float](class_float.md) **get_section_start_time**() |const| [🔗](class_animationplayer.md)

Returns the start time of the section currently being played.

----

[bool](class_bool.md) **has_section**() |const| [🔗](class_animationplayer.md)

Returns `true` if an animation is currently playing with a section.

----

[bool](class_bool.md) **is_animation_active**() |const| [🔗](class_animationplayer.md)

Returns `true` if the an animation is currently active. An animation is active if it was played by calling [play()](class_animationplayer.md) and was not finished yet, or was stopped by calling [stop()](class_animationplayer.md).

This can be used to check whether an animation is currently paused or stopped.

```
var is_paused = not is_playing() and is_animation_active()
var is_stopped = not is_playing() and not is_animation_active()
```

----

[bool](class_bool.md) **is_playing**() |const| [🔗](class_animationplayer.md)

Returns `true` if an animation is currently playing (even if [speed_scale](class_animationplayer.md) and/or `custom_speed` are `0`).

----

|void| **pause**() [🔗](class_animationplayer.md)

Pauses the currently playing animation. The [current_animation_position](class_animationplayer.md) will be kept and calling [play()](class_animationplayer.md) or [play_backwards()](class_animationplayer.md) without arguments or with the same animation name as [assigned_animation](class_animationplayer.md) will resume the animation.

See also [stop()](class_animationplayer.md).

----

|void| **play**(name\: [StringName](class_stringname.md) = &"", custom_blend\: [float](class_float.md) = -1, custom_speed\: [float](class_float.md) = 1.0, from_end\: [bool](class_bool.md) = false) [🔗](class_animationplayer.md)

Plays the animation with key `name`. Custom blend times and speed can be set.

The `from_end` option only affects when switching to a new animation track, or if the same track but at the start or end. It does not affect resuming playback that was paused in the middle of an animation. If `custom_speed` is negative and `from_end` is `true`, the animation will play backwards (which is equivalent to calling [play_backwards()](class_animationplayer.md)).

The **AnimationPlayer** keeps track of its current or last played animation with [assigned_animation](class_animationplayer.md). If this method is called with that same animation `name`, or with no `name` parameter, the assigned animation will resume playing if it was paused.

**Note:** The animation will be updated the next time the **AnimationPlayer** is processed. If other variables are updated at the same time this is called, they may be updated too early. To perform the update immediately, call `advance(0)`.

----

|void| **play_backwards**(name\: [StringName](class_stringname.md) = &"", custom_blend\: [float](class_float.md) = -1) [🔗](class_animationplayer.md)

Plays the animation with key `name` in reverse.

This method is a shorthand for [play()](class_animationplayer.md) with `custom_speed = -1.0` and `from_end = true`, so see its description for more information.

**Note:** Continuous tracks, including value tracks with [Animation.UPDATE_CONTINUOUS](class_animation.md), are simply interpolated on the reversed timeline, while value tracks with [Animation.UPDATE_DISCRETE](class_animation.md) apply a key only in the frame it is passed, so the value held between two keys can differ from forward playback.

----

|void| **play_section**(name\: [StringName](class_stringname.md) = &"", start_time\: [float](class_float.md) = -1, end_time\: [float](class_float.md) = -1, custom_blend\: [float](class_float.md) = -1, custom_speed\: [float](class_float.md) = 1.0, from_end\: [bool](class_bool.md) = false) [🔗](class_animationplayer.md)

Plays the animation with key `name` and the section starting from `start_time` and ending on `end_time`. See also [play()](class_animationplayer.md).

Setting `start_time` to a value outside the range of the animation means the start of the animation will be used instead, and setting `end_time` to a value outside the range of the animation means the end of the animation will be used instead. `start_time` cannot be equal to `end_time`.

----

|void| **play_section_backwards**(name\: [StringName](class_stringname.md) = &"", start_time\: [float](class_float.md) = -1, end_time\: [float](class_float.md) = -1, custom_blend\: [float](class_float.md) = -1) [🔗](class_animationplayer.md)

Plays the animation with key `name` and the section starting from `start_time` and ending on `end_time` in reverse.

This method is a shorthand for [play_section()](class_animationplayer.md) with `custom_speed = -1.0` and `from_end = true`, see its description for more information.

----

|void| **play_section_with_markers**(name\: [StringName](class_stringname.md) = &"", start_marker\: [StringName](class_stringname.md) = &"", end_marker\: [StringName](class_stringname.md) = &"", custom_blend\: [float](class_float.md) = -1, custom_speed\: [float](class_float.md) = 1.0, from_end\: [bool](class_bool.md) = false) [🔗](class_animationplayer.md)

Plays the animation with key `name` and the section starting from `start_marker` and ending on `end_marker`.

If the start marker is empty, the section starts from the beginning of the animation. If the end marker is empty, the section ends on the end of the animation. See also [play()](class_animationplayer.md).

----

|void| **play_section_with_markers_backwards**(name\: [StringName](class_stringname.md) = &"", start_marker\: [StringName](class_stringname.md) = &"", end_marker\: [StringName](class_stringname.md) = &"", custom_blend\: [float](class_float.md) = -1) [🔗](class_animationplayer.md)

Plays the animation with key `name` and the section starting from `start_marker` and ending on `end_marker` in reverse.

This method is a shorthand for [play_section_with_markers()](class_animationplayer.md) with `custom_speed = -1.0` and `from_end = true`, see its description for more information.

----

|void| **play_with_capture**(name\: [StringName](class_stringname.md) = &"", duration\: [float](class_float.md) = -1.0, custom_blend\: [float](class_float.md) = -1, custom_speed\: [float](class_float.md) = 1.0, from_end\: [bool](class_bool.md) = false, trans_type\: [TransitionType](class_tween.md) = 0, ease_type\: [EaseType](class_tween.md) = 0) [🔗](class_animationplayer.md)

See also [AnimationMixer.capture()](class_animationmixer.md).

You can use this method to use more detailed options for capture than those performed by [playback_auto_capture](class_animationplayer.md). When [playback_auto_capture](class_animationplayer.md) is `false`, this method is almost the same as the following:

```
capture(name, duration, trans_type, ease_type)
play(name, custom_blend, custom_speed, from_end)
```

If `name` is blank, it specifies [assigned_animation](class_animationplayer.md).

If `duration` is a negative value, the duration is set to the interval between the current position and the first key, when `from_end` is `true`, uses the interval between the current position and the last key instead.

**Note:** The `duration` takes [speed_scale](class_animationplayer.md) into account, but `custom_speed` does not, because the capture cache is interpolated with the blend result and the result may contain multiple animations.

----

|void| **queue**(name\: [StringName](class_stringname.md)) [🔗](class_animationplayer.md)

Queues an animation for playback once the current animation and all previously queued animations are done.

**Note:** If a looped animation is currently playing, the queued animation will never play unless the looped animation is stopped somehow.

----

|void| **reset_section**() [🔗](class_animationplayer.md)

Resets the current section. Does nothing if a section has not been set.

----

|void| **seek**(seconds\: [float](class_float.md), update\: [bool](class_bool.md) = false, update_only\: [bool](class_bool.md) = false) [🔗](class_animationplayer.md)

Seeks the animation to the `seconds` point in time (in seconds). If `update` is `true`, the animation updates too, otherwise it updates at process time. Events between the current frame and `seconds` are skipped.

If `update_only` is `true`, the method / audio / animation playback tracks will not be processed.

**Note:** Seeking to the end of the animation doesn't emit [AnimationMixer.animation_finished](class_animationmixer.md). If you want to skip animation and emit the signal, use [AnimationMixer.advance()](class_animationmixer.md).

----

|void| **set_blend_time**(animation_from\: [StringName](class_stringname.md), animation_to\: [StringName](class_stringname.md), sec\: [float](class_float.md)) [🔗](class_animationplayer.md)

Specifies a blend time (in seconds) between two animations, referenced by their keys.

----

|void| **set_method_call_mode**(mode\: [AnimationMethodCallMode](class_animationplayer.md)) [🔗](class_animationplayer.md)

**Deprecated:** Use [AnimationMixer.callback_mode_method](class_animationmixer.md) instead.

Sets the call mode used for "Call Method" tracks.

----

|void| **set_process_callback**(mode\: [AnimationProcessCallback](class_animationplayer.md)) [🔗](class_animationplayer.md)

**Deprecated:** Use [AnimationMixer.callback_mode_process](class_animationmixer.md) instead.

Sets the process notification in which to update animations.

----

|void| **set_root**(path\: [NodePath](class_nodepath.md)) [🔗](class_animationplayer.md)

**Deprecated:** Use [AnimationMixer.root_node](class_animationmixer.md) instead.

Sets the node which node path references will travel from.

----

|void| **set_section**(start_time\: [float](class_float.md) = -1, end_time\: [float](class_float.md) = -1) [🔗](class_animationplayer.md)

Changes the start and end times of the section being played. The current playback position will be clamped within the new section. See also [play_section()](class_animationplayer.md).

----

|void| **set_section_with_markers**(start_marker\: [StringName](class_stringname.md) = &"", end_marker\: [StringName](class_stringname.md) = &"") [🔗](class_animationplayer.md)

Changes the start and end markers of the section being played. The current playback position will be clamped within the new section. See also [play_section_with_markers()](class_animationplayer.md).

If the argument is empty, the section uses the beginning or end of the animation. If both are empty, it means that the section is not set.

----

|void| **stop**(keep_state\: [bool](class_bool.md) = false) [🔗](class_animationplayer.md)

Stops the currently playing animation. The animation position is reset to `0` and the `custom_speed` is reset to `1.0`. See also [pause()](class_animationplayer.md).

If `keep_state` is `true`, the animation state is not updated visually.

**Note:** The method / audio / animation playback tracks will not be processed by this method.
