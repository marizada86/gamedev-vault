---
title: "AudioStreamPlaybackPolyphonic"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_audiostreamplaybackpolyphonic.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_audiostreamplaybackpolyphonic.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_audiostreamplaybackpolyphonic.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 269d6ae1880b7141314200832f2523799e23d5ac1c7e5b0d30c2db95ffc591a9
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AudioStreamPlaybackPolyphonic

**Inherits:** [AudioStreamPlayback](class_audiostreamplayback.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Playback instance for [AudioStreamPolyphonic](class_audiostreampolyphonic.md).

## Description

Playback instance for [AudioStreamPolyphonic](class_audiostreampolyphonic.md). After setting the `stream` property of [AudioStreamPlayer](class_audiostreamplayer.md), [AudioStreamPlayer2D](class_audiostreamplayer2d.md), or [AudioStreamPlayer3D](class_audiostreamplayer3d.md), the playback instance can be obtained by calling [AudioStreamPlayer.get_stream_playback()](class_audiostreamplayer.md), [AudioStreamPlayer2D.get_stream_playback()](class_audiostreamplayer2d.md) or [AudioStreamPlayer3D.get_stream_playback()](class_audiostreamplayer3d.md) methods.

## Methods

| [bool](class_bool.md) | [is_stream_playing](class_audiostreamplaybackpolyphonic.md)(stream\: [int](class_int.md)) \|const\| |
| --- | --- |
| [int](class_int.md) | [play_stream](class_audiostreamplaybackpolyphonic.md)(stream\: [AudioStream](class_audiostream.md), from_offset\: [float](class_float.md) = 0, volume_db\: [float](class_float.md) = 0, pitch_scale\: [float](class_float.md) = 1.0, playback_type\: [PlaybackType](class_audioserver.md) = 0, bus\: [StringName](class_stringname.md) = &"Master") |
| \|void\| | [set_stream_pitch_scale](class_audiostreamplaybackpolyphonic.md)(stream\: [int](class_int.md), pitch_scale\: [float](class_float.md)) |
| \|void\| | [set_stream_volume](class_audiostreamplaybackpolyphonic.md)(stream\: [int](class_int.md), volume_db\: [float](class_float.md)) |
| \|void\| | [stop_stream](class_audiostreamplaybackpolyphonic.md)(stream\: [int](class_int.md)) |

----

## Constants

**INVALID_ID** = `-1` [🔗](class_audiostreamplaybackpolyphonic.md)

Returned by [play_stream()](class_audiostreamplaybackpolyphonic.md) in case it could not allocate a stream for playback.

----

## Method Descriptions

[bool](class_bool.md) **is_stream_playing**(stream\: [int](class_int.md)) |const| [🔗](class_audiostreamplaybackpolyphonic.md)

Returns `true` if the stream associated with the given integer ID is still playing. Check [play_stream()](class_audiostreamplaybackpolyphonic.md) for information on when this ID becomes invalid.

----

[int](class_int.md) **play_stream**(stream\: [AudioStream](class_audiostream.md), from_offset\: [float](class_float.md) = 0, volume_db\: [float](class_float.md) = 0, pitch_scale\: [float](class_float.md) = 1.0, playback_type\: [PlaybackType](class_audioserver.md) = 0, bus\: [StringName](class_stringname.md) = &"Master") [🔗](class_audiostreamplaybackpolyphonic.md)

Play an [AudioStream](class_audiostream.md) at a given offset, volume, pitch scale, playback type, and bus. Playback starts immediately.

The return value is a unique integer ID that is associated to this playback stream and which can be used to control it.

This ID becomes invalid when the stream ends (if it does not loop), when the **AudioStreamPlaybackPolyphonic** is stopped, or when [stop_stream()](class_audiostreamplaybackpolyphonic.md) is called.

This function returns [INVALID_ID](class_audiostreamplaybackpolyphonic.md) if the amount of streams currently playing equals [AudioStreamPolyphonic.polyphony](class_audiostreampolyphonic.md). If you need a higher amount of maximum polyphony, raise this value.

----

|void| **set_stream_pitch_scale**(stream\: [int](class_int.md), pitch_scale\: [float](class_float.md)) [🔗](class_audiostreamplaybackpolyphonic.md)

Change the stream pitch scale. The `stream` argument is an integer ID returned by [play_stream()](class_audiostreamplaybackpolyphonic.md).

----

|void| **set_stream_volume**(stream\: [int](class_int.md), volume_db\: [float](class_float.md)) [🔗](class_audiostreamplaybackpolyphonic.md)

Change the stream volume (in db). The `stream` argument is an integer ID returned by [play_stream()](class_audiostreamplaybackpolyphonic.md).

----

|void| **stop_stream**(stream\: [int](class_int.md)) [🔗](class_audiostreamplaybackpolyphonic.md)

Stop a stream. The `stream` argument is an integer ID returned by [play_stream()](class_audiostreamplaybackpolyphonic.md), which becomes invalid after calling this function.
