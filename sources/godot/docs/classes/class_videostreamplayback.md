---
title: "VideoStreamPlayback"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_videostreamplayback.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_videostreamplayback.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_videostreamplayback.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 538b1f7f6fcbb068f0be1cfa2ca3194618ec02c98357d2a7cda09acf607db7de
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VideoStreamPlayback

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Internal class used by [VideoStream](class_videostream.md) to manage playback state when played from a [VideoStreamPlayer](class_videostreamplayer.md).

## Description

This class is intended to be overridden by video decoder extensions with custom implementations of [VideoStream](class_videostream.md).

## Methods

| [int](class_int.md) | [_get_channels](class_videostreamplayback.md)() \|virtual\| \|const\| |
| --- | --- |
| [float](class_float.md) | [_get_length](class_videostreamplayback.md)() \|virtual\| \|const\| |
| [int](class_int.md) | [_get_mix_rate](class_videostreamplayback.md)() \|virtual\| \|const\| |
| [float](class_float.md) | [_get_playback_position](class_videostreamplayback.md)() \|virtual\| \|const\| |
| [Texture2D](class_texture2d.md) | [_get_texture](class_videostreamplayback.md)() \|virtual\| \|const\| |
| [bool](class_bool.md) | [_is_paused](class_videostreamplayback.md)() \|virtual\| \|const\| |
| [bool](class_bool.md) | [_is_playing](class_videostreamplayback.md)() \|virtual\| \|const\| |
| \|void\| | [_play](class_videostreamplayback.md)() \|virtual\| |
| \|void\| | [_seek](class_videostreamplayback.md)(time\: [float](class_float.md)) \|virtual\| |
| \|void\| | [_set_audio_track](class_videostreamplayback.md)(idx\: [int](class_int.md)) \|virtual\| |
| \|void\| | [_set_paused](class_videostreamplayback.md)(paused\: [bool](class_bool.md)) \|virtual\| |
| \|void\| | [_stop](class_videostreamplayback.md)() \|virtual\| |
| \|void\| | [_update](class_videostreamplayback.md)(delta\: [float](class_float.md)) \|virtual\| \|required\| |
| [int](class_int.md) | [mix_audio](class_videostreamplayback.md)(num_frames\: [int](class_int.md), buffer\: [PackedFloat32Array](class_packedfloat32array.md) = PackedFloat32Array(), offset\: [int](class_int.md) = 0) |

----

## Method Descriptions

[int](class_int.md) **_get_channels**() |virtual| |const| [🔗](class_videostreamplayback.md)

Returns the number of audio channels.

----

[float](class_float.md) **_get_length**() |virtual| |const| [🔗](class_videostreamplayback.md)

Returns the video duration in seconds, if known, or 0 if unknown.

----

[int](class_int.md) **_get_mix_rate**() |virtual| |const| [🔗](class_videostreamplayback.md)

Returns the audio sample rate used for mixing.

----

[float](class_float.md) **_get_playback_position**() |virtual| |const| [🔗](class_videostreamplayback.md)

Return the current playback timestamp. Called in response to the [VideoStreamPlayer.stream_position](class_videostreamplayer.md) getter.

----

[Texture2D](class_texture2d.md) **_get_texture**() |virtual| |const| [🔗](class_videostreamplayback.md)

Allocates a [Texture2D](class_texture2d.md) in which decoded video frames will be drawn.

----

[bool](class_bool.md) **_is_paused**() |virtual| |const| [🔗](class_videostreamplayback.md)

Returns the paused status, as set by [_set_paused()](class_videostreamplayback.md).

----

[bool](class_bool.md) **_is_playing**() |virtual| |const| [🔗](class_videostreamplayback.md)

Returns the playback state, as determined by calls to [_play()](class_videostreamplayback.md) and [_stop()](class_videostreamplayback.md).

----

|void| **_play**() |virtual| [🔗](class_videostreamplayback.md)

Called in response to [VideoStreamPlayer.autoplay](class_videostreamplayer.md) or [VideoStreamPlayer.play()](class_videostreamplayer.md). Note that manual playback may also invoke [_stop()](class_videostreamplayback.md) multiple times before this method is called. [_is_playing()](class_videostreamplayback.md) should return `true` once playing.

----

|void| **_seek**(time\: [float](class_float.md)) |virtual| [🔗](class_videostreamplayback.md)

Seeks to `time` seconds. Called in response to the [VideoStreamPlayer.stream_position](class_videostreamplayer.md) setter.

----

|void| **_set_audio_track**(idx\: [int](class_int.md)) |virtual| [🔗](class_videostreamplayback.md)

Select the audio track `idx`. Called when playback starts, and in response to the [VideoStreamPlayer.audio_track](class_videostreamplayer.md) setter.

----

|void| **_set_paused**(paused\: [bool](class_bool.md)) |virtual| [🔗](class_videostreamplayback.md)

Set the paused status of video playback. [_is_paused()](class_videostreamplayback.md) must return `paused`. Called in response to the [VideoStreamPlayer.paused](class_videostreamplayer.md) setter.

----

|void| **_stop**() |virtual| [🔗](class_videostreamplayback.md)

Stops playback. May be called multiple times before [_play()](class_videostreamplayback.md), or in response to [VideoStreamPlayer.stop()](class_videostreamplayer.md). [_is_playing()](class_videostreamplayback.md) should return `false` once stopped.

----

|void| **_update**(delta\: [float](class_float.md)) |virtual| |required| [🔗](class_videostreamplayback.md)

Ticks video playback for `delta` seconds. Called every frame as long as both [_is_paused()](class_videostreamplayback.md) and [_is_playing()](class_videostreamplayback.md) return `true`.

----

[int](class_int.md) **mix_audio**(num_frames\: [int](class_int.md), buffer\: [PackedFloat32Array](class_packedfloat32array.md) = PackedFloat32Array(), offset\: [int](class_int.md) = 0) [🔗](class_videostreamplayback.md)

Render `num_frames` audio frames (of [_get_channels()](class_videostreamplayback.md) floats each) from `buffer`, starting from index `offset` in the array. Returns the number of audio frames rendered, or -1 on error.
