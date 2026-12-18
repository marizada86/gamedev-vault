---
title: "AudioStreamInteractive"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_audiostreaminteractive.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_audiostreaminteractive.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_audiostreaminteractive.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 21bf390f9437bc9c69530481ec7901dbac41938e633c042f9ef33019596d4057
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AudioStreamInteractive

**Inherits:** [AudioStream](class_audiostream.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Audio stream that can playback music interactively, combining clips and a transition table.

## Description

This is an audio stream that can playback music interactively, combining clips and a transition table. Clips must be added first, and then the transition rules via the [add_transition()](class_audiostreaminteractive.md). Additionally, this stream exports a property parameter to control the playback via [AudioStreamPlayer](class_audiostreamplayer.md), [AudioStreamPlayer2D](class_audiostreamplayer2d.md), or [AudioStreamPlayer3D](class_audiostreamplayer3d.md).

The way this is used is by filling a number of clips, then configuring the transition table. From there, clips are selected for playback and the music will smoothly go from the current to the new one while using the corresponding transition rule defined in the transition table.

## Tutorials

- [Audio streams](../tutorials/audio/audio_streams.md)

## Properties

| [int](class_int.md) | [clip_count](class_audiostreaminteractive.md) | `0` |
| --- | --- | --- |
| [int](class_int.md) | [initial_clip](class_audiostreaminteractive.md) | `0` |

## Methods

| \|void\| | [add_transition](class_audiostreaminteractive.md)(from_clip\: [int](class_int.md), to_clip\: [int](class_int.md), from_time\: [TransitionFromTime](class_audiostreaminteractive.md), to_time\: [TransitionToTime](class_audiostreaminteractive.md), fade_mode\: [FadeMode](class_audiostreaminteractive.md), fade_beats\: [float](class_float.md), use_filler_clip\: [bool](class_bool.md) = false, filler_clip\: [int](class_int.md) = -1, hold_previous\: [bool](class_bool.md) = false) |
| --- | --- |
| \|void\| | [erase_transition](class_audiostreaminteractive.md)(from_clip\: [int](class_int.md), to_clip\: [int](class_int.md)) |
| [AutoAdvanceMode](class_audiostreaminteractive.md) | [get_clip_auto_advance](class_audiostreaminteractive.md)(clip_index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_clip_auto_advance_next_clip](class_audiostreaminteractive.md)(clip_index\: [int](class_int.md)) \|const\| |
| [StringName](class_stringname.md) | [get_clip_name](class_audiostreaminteractive.md)(clip_index\: [int](class_int.md)) \|const\| |
| [AudioStream](class_audiostream.md) | [get_clip_stream](class_audiostreaminteractive.md)(clip_index\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_transition_fade_beats](class_audiostreaminteractive.md)(from_clip\: [int](class_int.md), to_clip\: [int](class_int.md)) \|const\| |
| [FadeMode](class_audiostreaminteractive.md) | [get_transition_fade_mode](class_audiostreaminteractive.md)(from_clip\: [int](class_int.md), to_clip\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_transition_filler_clip](class_audiostreaminteractive.md)(from_clip\: [int](class_int.md), to_clip\: [int](class_int.md)) \|const\| |
| [TransitionFromTime](class_audiostreaminteractive.md) | [get_transition_from_time](class_audiostreaminteractive.md)(from_clip\: [int](class_int.md), to_clip\: [int](class_int.md)) \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [get_transition_list](class_audiostreaminteractive.md)() \|const\| |
| [TransitionToTime](class_audiostreaminteractive.md) | [get_transition_to_time](class_audiostreaminteractive.md)(from_clip\: [int](class_int.md), to_clip\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [has_transition](class_audiostreaminteractive.md)(from_clip\: [int](class_int.md), to_clip\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_transition_holding_previous](class_audiostreaminteractive.md)(from_clip\: [int](class_int.md), to_clip\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_transition_using_filler_clip](class_audiostreaminteractive.md)(from_clip\: [int](class_int.md), to_clip\: [int](class_int.md)) \|const\| |
| \|void\| | [set_clip_auto_advance](class_audiostreaminteractive.md)(clip_index\: [int](class_int.md), mode\: [AutoAdvanceMode](class_audiostreaminteractive.md)) |
| \|void\| | [set_clip_auto_advance_next_clip](class_audiostreaminteractive.md)(clip_index\: [int](class_int.md), auto_advance_next_clip\: [int](class_int.md)) |
| \|void\| | [set_clip_name](class_audiostreaminteractive.md)(clip_index\: [int](class_int.md), name\: [StringName](class_stringname.md)) |
| \|void\| | [set_clip_stream](class_audiostreaminteractive.md)(clip_index\: [int](class_int.md), stream\: [AudioStream](class_audiostream.md)) |

----

## Enumerations

enum **TransitionFromTime**: [🔗](class_audiostreaminteractive.md)

[TransitionFromTime](class_audiostreaminteractive.md) **TRANSITION_FROM_TIME_IMMEDIATE** = `0`

Start transition as soon as possible, don't wait for any specific time position.

[TransitionFromTime](class_audiostreaminteractive.md) **TRANSITION_FROM_TIME_NEXT_BEAT** = `1`

Transition when the clip playback position reaches the next beat.

[TransitionFromTime](class_audiostreaminteractive.md) **TRANSITION_FROM_TIME_NEXT_BAR** = `2`

Transition when the clip playback position reaches the next bar.

[TransitionFromTime](class_audiostreaminteractive.md) **TRANSITION_FROM_TIME_END** = `3`

Transition when the current clip finished playing.

----

enum **TransitionToTime**: [🔗](class_audiostreaminteractive.md)

[TransitionToTime](class_audiostreaminteractive.md) **TRANSITION_TO_TIME_SAME_POSITION** = `0`

Transition to the same position in the destination clip. This is useful when both clips have exactly the same length and the music should fade between them.

[TransitionToTime](class_audiostreaminteractive.md) **TRANSITION_TO_TIME_START** = `1`

Transition to the start of the destination clip.

[TransitionToTime](class_audiostreaminteractive.md) **TRANSITION_TO_TIME_PREVIOUS_POSITION** = `2`

Transition to the last played position in the destination clip, if there was a previous transition from that clip. Otherwise, plays from the start of the destination clip.

----

enum **FadeMode**: [🔗](class_audiostreaminteractive.md)

[FadeMode](class_audiostreaminteractive.md) **FADE_DISABLED** = `0`

Do not use fade for the transition. This is useful when transitioning from a clip-end to clip-beginning, and each clip has their begin/end.

[FadeMode](class_audiostreaminteractive.md) **FADE_IN** = `1`

Use a fade-in in the next clip, let the current clip finish.

[FadeMode](class_audiostreaminteractive.md) **FADE_OUT** = `2`

Use a fade-out in the current clip, the next clip will start by itself.

[FadeMode](class_audiostreaminteractive.md) **FADE_CROSS** = `3`

Use a cross-fade between clips.

[FadeMode](class_audiostreaminteractive.md) **FADE_AUTOMATIC** = `4`

Use automatic fade logic depending on the transition from/to. It is recommended to use this by default.

----

enum **AutoAdvanceMode**: [🔗](class_audiostreaminteractive.md)

[AutoAdvanceMode](class_audiostreaminteractive.md) **AUTO_ADVANCE_DISABLED** = `0`

Disable auto-advance (default).

[AutoAdvanceMode](class_audiostreaminteractive.md) **AUTO_ADVANCE_ENABLED** = `1`

Enable auto-advance, a clip must be specified.

[AutoAdvanceMode](class_audiostreaminteractive.md) **AUTO_ADVANCE_RETURN_TO_HOLD** = `2`

Enable auto-advance, but instead of specifying a clip, the playback will return to hold (see [add_transition()](class_audiostreaminteractive.md)).

----

## Constants

**CLIP_ANY** = `-1` [🔗](class_audiostreaminteractive.md)

This constant describes that any clip is valid for a specific transition as either source or destination.

----

## Property Descriptions

[int](class_int.md) **clip_count** = `0` [🔗](class_audiostreaminteractive.md)

- |void| **set_clip_count**(value\: [int](class_int.md))
- [int](class_int.md) **get_clip_count**()

Amount of clips contained in this interactive player.

----

[int](class_int.md) **initial_clip** = `0` [🔗](class_audiostreaminteractive.md)

- |void| **set_initial_clip**(value\: [int](class_int.md))
- [int](class_int.md) **get_initial_clip**()

Index of the initial clip, which will be played first when this stream is played.

----

## Method Descriptions

|void| **add_transition**(from_clip\: [int](class_int.md), to_clip\: [int](class_int.md), from_time\: [TransitionFromTime](class_audiostreaminteractive.md), to_time\: [TransitionToTime](class_audiostreaminteractive.md), fade_mode\: [FadeMode](class_audiostreaminteractive.md), fade_beats\: [float](class_float.md), use_filler_clip\: [bool](class_bool.md) = false, filler_clip\: [int](class_int.md) = -1, hold_previous\: [bool](class_bool.md) = false) [🔗](class_audiostreaminteractive.md)

Add a transition between two clips. Provide the indices of the source and destination clips, or use the [CLIP_ANY](class_audiostreaminteractive.md) constant to indicate that transition happens to/from any clip to this one.

* `from_time` indicates the moment in the current clip the transition will begin after triggered.

* `to_time` indicates the time in the next clip that the playback will start from.

* `fade_mode` indicates how the fade will happen between clips. If unsure, just use [FADE_AUTOMATIC](class_audiostreaminteractive.md) which uses the most common type of fade for each situation.

* `fade_beats` indicates how many beats the fade will take. Using decimals is allowed.

* `use_filler_clip` indicates that there will be a filler clip used between the source and destination clips.

* `filler_clip` the index of the filler clip.

* If `hold_previous` is used, then this clip will be remembered. This can be used together with [AUTO_ADVANCE_RETURN_TO_HOLD](class_audiostreaminteractive.md) to return to this clip after another is done playing.

----

|void| **erase_transition**(from_clip\: [int](class_int.md), to_clip\: [int](class_int.md)) [🔗](class_audiostreaminteractive.md)

Erase a transition by providing `from_clip` and `to_clip` clip indices. [CLIP_ANY](class_audiostreaminteractive.md) can be used for either argument or both.

----

[AutoAdvanceMode](class_audiostreaminteractive.md) **get_clip_auto_advance**(clip_index\: [int](class_int.md)) |const| [🔗](class_audiostreaminteractive.md)

Return whether a clip has auto-advance enabled. See [set_clip_auto_advance()](class_audiostreaminteractive.md).

----

[int](class_int.md) **get_clip_auto_advance_next_clip**(clip_index\: [int](class_int.md)) |const| [🔗](class_audiostreaminteractive.md)

Return the clip towards which the clip referenced by `clip_index` will auto-advance to.

----

[StringName](class_stringname.md) **get_clip_name**(clip_index\: [int](class_int.md)) |const| [🔗](class_audiostreaminteractive.md)

Return the name of a clip.

----

[AudioStream](class_audiostream.md) **get_clip_stream**(clip_index\: [int](class_int.md)) |const| [🔗](class_audiostreaminteractive.md)

Return the [AudioStream](class_audiostream.md) associated with a clip.

----

[float](class_float.md) **get_transition_fade_beats**(from_clip\: [int](class_int.md), to_clip\: [int](class_int.md)) |const| [🔗](class_audiostreaminteractive.md)

Return the time (in beats) for a transition (see [add_transition()](class_audiostreaminteractive.md)).

----

[FadeMode](class_audiostreaminteractive.md) **get_transition_fade_mode**(from_clip\: [int](class_int.md), to_clip\: [int](class_int.md)) |const| [🔗](class_audiostreaminteractive.md)

Return the mode for a transition (see [add_transition()](class_audiostreaminteractive.md)).

----

[int](class_int.md) **get_transition_filler_clip**(from_clip\: [int](class_int.md), to_clip\: [int](class_int.md)) |const| [🔗](class_audiostreaminteractive.md)

Return the filler clip for a transition (see [add_transition()](class_audiostreaminteractive.md)).

----

[TransitionFromTime](class_audiostreaminteractive.md) **get_transition_from_time**(from_clip\: [int](class_int.md), to_clip\: [int](class_int.md)) |const| [🔗](class_audiostreaminteractive.md)

Return the source time position for a transition (see [add_transition()](class_audiostreaminteractive.md)).

----

[PackedInt32Array](class_packedint32array.md) **get_transition_list**() |const| [🔗](class_audiostreaminteractive.md)

Return the list of transitions (from, to interleaved).

----

[TransitionToTime](class_audiostreaminteractive.md) **get_transition_to_time**(from_clip\: [int](class_int.md), to_clip\: [int](class_int.md)) |const| [🔗](class_audiostreaminteractive.md)

Return the destination time position for a transition (see [add_transition()](class_audiostreaminteractive.md)).

----

[bool](class_bool.md) **has_transition**(from_clip\: [int](class_int.md), to_clip\: [int](class_int.md)) |const| [🔗](class_audiostreaminteractive.md)

Returns `true` if a given transition exists (was added via [add_transition()](class_audiostreaminteractive.md)).

----

[bool](class_bool.md) **is_transition_holding_previous**(from_clip\: [int](class_int.md), to_clip\: [int](class_int.md)) |const| [🔗](class_audiostreaminteractive.md)

Return whether a transition uses the *hold previous* functionality (see [add_transition()](class_audiostreaminteractive.md)).

----

[bool](class_bool.md) **is_transition_using_filler_clip**(from_clip\: [int](class_int.md), to_clip\: [int](class_int.md)) |const| [🔗](class_audiostreaminteractive.md)

Return whether a transition uses the *filler clip* functionality (see [add_transition()](class_audiostreaminteractive.md)).

----

|void| **set_clip_auto_advance**(clip_index\: [int](class_int.md), mode\: [AutoAdvanceMode](class_audiostreaminteractive.md)) [🔗](class_audiostreaminteractive.md)

Set whether a clip will auto-advance by changing the auto-advance mode.

----

|void| **set_clip_auto_advance_next_clip**(clip_index\: [int](class_int.md), auto_advance_next_clip\: [int](class_int.md)) [🔗](class_audiostreaminteractive.md)

Set the index of the next clip towards which this clip will auto advance to when finished. If the clip being played loops, then auto-advance will be ignored.

----

|void| **set_clip_name**(clip_index\: [int](class_int.md), name\: [StringName](class_stringname.md)) [🔗](class_audiostreaminteractive.md)

Set the name of the current clip (for easier identification).

----

|void| **set_clip_stream**(clip_index\: [int](class_int.md), stream\: [AudioStream](class_audiostream.md)) [🔗](class_audiostreaminteractive.md)

Set the [AudioStream](class_audiostream.md) associated with the current clip.
