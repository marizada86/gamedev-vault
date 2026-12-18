---
title: "AudioStreamPlayback"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_audiostreamplayback.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_audiostreamplayback.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_audiostreamplayback.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9df9e17454c569f688c840a8571ed56233801b9bfa93f15a39fa2d90cf8f9b92
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AudioStreamPlayback

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [AudioStreamPlaybackInteractive](class_audiostreamplaybackinteractive.md), [AudioStreamPlaybackPlaylist](class_audiostreamplaybackplaylist.md), [AudioStreamPlaybackPolyphonic](class_audiostreamplaybackpolyphonic.md), [AudioStreamPlaybackResampled](class_audiostreamplaybackresampled.md), [AudioStreamPlaybackSynchronized](class_audiostreamplaybacksynchronized.md)

Meta class for playing back audio.

## Description

Can play, loop, pause a scroll through audio. See [AudioStream](class_audiostream.md) and [AudioStreamOggVorbis](class_audiostreamoggvorbis.md) for usage.

## Tutorials

- [Audio Generator Demo](https://store.godotengine.org/asset/godot-foundation/audio-generator-demo/)

## Methods

| [int](class_int.md) | [_get_loop_count](class_audiostreamplayback.md)() \|virtual\| \|const\| |
| --- | --- |
| [Variant](class_variant.md) | [_get_parameter](class_audiostreamplayback.md)(name\: [StringName](class_stringname.md)) \|virtual\| \|const\| |
| [float](class_float.md) | [_get_playback_position](class_audiostreamplayback.md)() \|virtual\| \|required\| \|const\| |
| [bool](class_bool.md) | [_is_playing](class_audiostreamplayback.md)() \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_mix](class_audiostreamplayback.md)(buffer\: `AudioFrame*`, rate_scale\: [float](class_float.md), frames\: [int](class_int.md)) \|virtual\| \|required\| |
| \|void\| | [_seek](class_audiostreamplayback.md)(position\: [float](class_float.md)) \|virtual\| |
| \|void\| | [_set_parameter](class_audiostreamplayback.md)(name\: [StringName](class_stringname.md), value\: [Variant](class_variant.md)) \|virtual\| |
| \|void\| | [_start](class_audiostreamplayback.md)(from_pos\: [float](class_float.md)) \|virtual\| \|required\| |
| \|void\| | [_stop](class_audiostreamplayback.md)() \|virtual\| \|required\| |
| \|void\| | [_tag_used_streams](class_audiostreamplayback.md)() \|virtual\| |
| [int](class_int.md) | [get_loop_count](class_audiostreamplayback.md)() \|const\| |
| [float](class_float.md) | [get_playback_position](class_audiostreamplayback.md)() \|const\| |
| [AudioSamplePlayback](class_audiosampleplayback.md) | [get_sample_playback](class_audiostreamplayback.md)() \|const\| |
| [bool](class_bool.md) | [is_playing](class_audiostreamplayback.md)() \|const\| |
| [PackedVector2Array](class_packedvector2array.md) | [mix_audio](class_audiostreamplayback.md)(rate_scale\: [float](class_float.md), frames\: [int](class_int.md)) |
| \|void\| | [seek](class_audiostreamplayback.md)(time\: [float](class_float.md) = 0.0) |
| \|void\| | [set_sample_playback](class_audiostreamplayback.md)(playback_sample\: [AudioSamplePlayback](class_audiosampleplayback.md)) |
| \|void\| | [start](class_audiostreamplayback.md)(from_pos\: [float](class_float.md) = 0.0) |
| \|void\| | [stop](class_audiostreamplayback.md)() |

----

## Method Descriptions

[int](class_int.md) **_get_loop_count**() |virtual| |const| [🔗](class_audiostreamplayback.md)

Overridable method. Should return how many times this audio stream has looped. Most built-in playbacks always return `0`.

----

[Variant](class_variant.md) **_get_parameter**(name\: [StringName](class_stringname.md)) |virtual| |const| [🔗](class_audiostreamplayback.md)

Return the current value of a playback parameter by name (see [AudioStream._get_parameter_list()](class_audiostream.md)).

----

[float](class_float.md) **_get_playback_position**() |virtual| |required| |const| [🔗](class_audiostreamplayback.md)

Overridable method. Should return the current progress along the audio stream, in seconds.

----

[bool](class_bool.md) **_is_playing**() |virtual| |required| |const| [🔗](class_audiostreamplayback.md)

Overridable method. Should return `true` if this playback is active and playing its audio stream.

----

[int](class_int.md) **_mix**(buffer\: `AudioFrame*`, rate_scale\: [float](class_float.md), frames\: [int](class_int.md)) |virtual| |required| [🔗](class_audiostreamplayback.md)

Override this method to customize how the audio stream is mixed. This method is called even if the playback is not active.

**Note:** It is not useful to override this method in GDScript or C#. Only GDExtension can take advantage of it.

----

|void| **_seek**(position\: [float](class_float.md)) |virtual| [🔗](class_audiostreamplayback.md)

Override this method to customize what happens when seeking this audio stream at the given `position`, such as by calling [AudioStreamPlayer.seek()](class_audiostreamplayer.md).

----

|void| **_set_parameter**(name\: [StringName](class_stringname.md), value\: [Variant](class_variant.md)) |virtual| [🔗](class_audiostreamplayback.md)

Set the current value of a playback parameter by name (see [AudioStream._get_parameter_list()](class_audiostream.md)).

----

|void| **_start**(from_pos\: [float](class_float.md)) |virtual| |required| [🔗](class_audiostreamplayback.md)

Override this method to customize what happens when the playback starts at the given position, such as by calling [AudioStreamPlayer.play()](class_audiostreamplayer.md).

----

|void| **_stop**() |virtual| |required| [🔗](class_audiostreamplayback.md)

Override this method to customize what happens when the playback is stopped, such as by calling [AudioStreamPlayer.stop()](class_audiostreamplayer.md).

----

|void| **_tag_used_streams**() |virtual| [🔗](class_audiostreamplayback.md)

Overridable method. Called whenever the audio stream is mixed if the playback is active and [AudioServer.set_enable_tagging_used_audio_streams()](class_audioserver.md) has been set to `true`. Editor plugins may use this method to "tag" the current position along the audio stream and display it in a preview.

----

[int](class_int.md) **get_loop_count**() |const| [🔗](class_audiostreamplayback.md)

Returns the number of times the stream has looped.

----

[float](class_float.md) **get_playback_position**() |const| [🔗](class_audiostreamplayback.md)

Returns the current position in the stream, in seconds.

----

[AudioSamplePlayback](class_audiosampleplayback.md) **get_sample_playback**() |const| [🔗](class_audiostreamplayback.md)

**Experimental:** This method may be changed or removed in future versions.

Returns the [AudioSamplePlayback](class_audiosampleplayback.md) associated with this **AudioStreamPlayback** for playing back the audio sample of this stream.

----

[bool](class_bool.md) **is_playing**() |const| [🔗](class_audiostreamplayback.md)

Returns `true` if the stream is playing.

----

[PackedVector2Array](class_packedvector2array.md) **mix_audio**(rate_scale\: [float](class_float.md), frames\: [int](class_int.md)) [🔗](class_audiostreamplayback.md)

Mixes up to `frames` of audio from the stream from the current position, at a rate of `rate_scale`, advancing the stream.

Returns a [PackedVector2Array](class_packedvector2array.md) where each element holds the left and right channel volume levels of each frame.

**Note:** Can return fewer frames than requested, make sure to use the size of the return value.

----

|void| **seek**(time\: [float](class_float.md) = 0.0) [🔗](class_audiostreamplayback.md)

Seeks the stream at the given `time`, in seconds.

----

|void| **set_sample_playback**(playback_sample\: [AudioSamplePlayback](class_audiosampleplayback.md)) [🔗](class_audiostreamplayback.md)

**Experimental:** This method may be changed or removed in future versions.

Associates [AudioSamplePlayback](class_audiosampleplayback.md) to this **AudioStreamPlayback** for playing back the audio sample of this stream.

----

|void| **start**(from_pos\: [float](class_float.md) = 0.0) [🔗](class_audiostreamplayback.md)

Starts the stream from the given `from_pos`, in seconds.

----

|void| **stop**() [🔗](class_audiostreamplayback.md)

Stops the stream.
