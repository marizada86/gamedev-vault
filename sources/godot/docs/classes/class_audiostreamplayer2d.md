---
title: "AudioStreamPlayer2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_audiostreamplayer2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_audiostreamplayer2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_audiostreamplayer2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: de1a1143e8ae95f2f42115830742228acb0c1536c80b87c97432ac9a0c106793
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AudioStreamPlayer2D

**Inherits:** [Node2D](class_node2d.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Plays positional sound in 2D space.

## Description

Plays audio that is attenuated with distance to the listener.

By default, audio is heard from the screen center. This can be changed by adding an [AudioListener2D](class_audiolistener2d.md) node to the scene and enabling it by calling [AudioListener2D.make_current()](class_audiolistener2d.md) on it.

See also [AudioStreamPlayer](class_audiostreamplayer.md) to play a sound non-positionally.

**Note:** Hiding an **AudioStreamPlayer2D** node does not disable its audio output. To temporarily disable an **AudioStreamPlayer2D**'s audio output, set [volume_db](class_audiostreamplayer2d.md) to a very low value like `-100` (which isn't audible to human hearing).

## Tutorials

- [Audio streams](../tutorials/audio/audio_streams.md)

## Properties

| [int](class_int.md) | [area_mask](class_audiostreamplayer2d.md) | `0` |
| --- | --- | --- |
| [float](class_float.md) | [attenuation](class_audiostreamplayer2d.md) | `1.0` |
| [bool](class_bool.md) | [autoplay](class_audiostreamplayer2d.md) | `false` |
| [StringName](class_stringname.md) | [bus](class_audiostreamplayer2d.md) | `&"Master"` |
| [float](class_float.md) | [max_distance](class_audiostreamplayer2d.md) | `2000.0` |
| [int](class_int.md) | [max_polyphony](class_audiostreamplayer2d.md) | `1` |
| [float](class_float.md) | [panning_strength](class_audiostreamplayer2d.md) | `1.0` |
| [float](class_float.md) | [pitch_scale](class_audiostreamplayer2d.md) | `1.0` |
| [PlaybackType](class_audioserver.md) | [playback_type](class_audiostreamplayer2d.md) | `0` |
| [bool](class_bool.md) | [playing](class_audiostreamplayer2d.md) | `false` |
| [AudioStream](class_audiostream.md) | [stream](class_audiostreamplayer2d.md) |  |
| [bool](class_bool.md) | [stream_paused](class_audiostreamplayer2d.md) | `false` |
| [float](class_float.md) | [volume_db](class_audiostreamplayer2d.md) | `0.0` |
| [float](class_float.md) | [volume_linear](class_audiostreamplayer2d.md) |  |

## Methods

| [float](class_float.md) | [get_playback_position](class_audiostreamplayer2d.md)() |
| --- | --- |
| [AudioStreamPlayback](class_audiostreamplayback.md) | [get_stream_playback](class_audiostreamplayer2d.md)() |
| [bool](class_bool.md) | [has_stream_playback](class_audiostreamplayer2d.md)() |
| \|void\| | [play](class_audiostreamplayer2d.md)(from_position\: [float](class_float.md) = 0.0) |
| \|void\| | [seek](class_audiostreamplayer2d.md)(to_position\: [float](class_float.md)) |
| \|void\| | [stop](class_audiostreamplayer2d.md)() |

----

## Signals

**finished**() [🔗](class_audiostreamplayer2d.md)

Emitted when the audio stops playing.

----

## Property Descriptions

[int](class_int.md) **area_mask** = `0` [🔗](class_audiostreamplayer2d.md)

- |void| **set_area_mask**(value\: [int](class_int.md))
- [int](class_int.md) **get_area_mask**()

Determines which [Area2D](class_area2d.md) layers affect the sound for reverb and audio bus effects. Areas can be used to redirect [AudioStream](class_audiostream.md)s so that they play in a certain audio bus. An example of how you might use this is making a "water" area so that sounds played in the water are redirected through an audio bus to make them sound like they are being played underwater.

----

[float](class_float.md) **attenuation** = `1.0` [🔗](class_audiostreamplayer2d.md)

- |void| **set_attenuation**(value\: [float](class_float.md))
- [float](class_float.md) **get_attenuation**()

The volume is attenuated over distance with this as an exponent.

----

[bool](class_bool.md) **autoplay** = `false` [🔗](class_audiostreamplayer2d.md)

- |void| **set_autoplay**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_autoplay_enabled**()

If `true`, audio plays when added to scene tree.

----

[StringName](class_stringname.md) **bus** = `&"Master"` [🔗](class_audiostreamplayer2d.md)

- |void| **set_bus**(value\: [StringName](class_stringname.md))
- [StringName](class_stringname.md) **get_bus**()

Bus on which this audio is playing.

**Note:** When setting this property, keep in mind that no validation is performed to see if the given name matches an existing bus. This is because audio bus layouts might be loaded after this property is set. If this given name can't be resolved at runtime, it will fall back to `"Master"`.

----

[float](class_float.md) **max_distance** = `2000.0` [🔗](class_audiostreamplayer2d.md)

- |void| **set_max_distance**(value\: [float](class_float.md))
- [float](class_float.md) **get_max_distance**()

Maximum distance from which audio is still hearable.

----

[int](class_int.md) **max_polyphony** = `1` [🔗](class_audiostreamplayer2d.md)

- |void| **set_max_polyphony**(value\: [int](class_int.md))
- [int](class_int.md) **get_max_polyphony**()

The maximum number of sounds this node can play at the same time. Playing additional sounds after this value is reached will cut off the oldest sounds.

----

[float](class_float.md) **panning_strength** = `1.0` [🔗](class_audiostreamplayer2d.md)

- |void| **set_panning_strength**(value\: [float](class_float.md))
- [float](class_float.md) **get_panning_strength**()

Scales the panning strength for this node by multiplying the base [ProjectSettings.audio/general/2d_panning_strength](class_projectsettings.md) with this factor. Higher values will pan audio from left to right more dramatically than lower values.

----

[float](class_float.md) **pitch_scale** = `1.0` [🔗](class_audiostreamplayer2d.md)

- |void| **set_pitch_scale**(value\: [float](class_float.md))
- [float](class_float.md) **get_pitch_scale**()

The pitch and the tempo of the audio, as a multiplier of the audio sample's sample rate.

----

[PlaybackType](class_audioserver.md) **playback_type** = `0` [🔗](class_audiostreamplayer2d.md)

- |void| **set_playback_type**(value\: [PlaybackType](class_audioserver.md))
- [PlaybackType](class_audioserver.md) **get_playback_type**()

**Experimental:** This property may be changed or removed in future versions.

The playback type of the stream player. If set other than to the default value, it will force that playback type.

----

[bool](class_bool.md) **playing** = `false` [🔗](class_audiostreamplayer2d.md)

- |void| **set_playing**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_playing**()

If `true`, audio is playing or is queued to be played (see [play()](class_audiostreamplayer2d.md)).

----

[AudioStream](class_audiostream.md) **stream** [🔗](class_audiostreamplayer2d.md)

- |void| **set_stream**(value\: [AudioStream](class_audiostream.md))
- [AudioStream](class_audiostream.md) **get_stream**()

The [AudioStream](class_audiostream.md) object to be played.

----

[bool](class_bool.md) **stream_paused** = `false` [🔗](class_audiostreamplayer2d.md)

- |void| **set_stream_paused**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_stream_paused**()

If `true`, the playback is paused. You can resume it by setting [stream_paused](class_audiostreamplayer2d.md) to `false`.

----

[float](class_float.md) **volume_db** = `0.0` [🔗](class_audiostreamplayer2d.md)

- |void| **set_volume_db**(value\: [float](class_float.md))
- [float](class_float.md) **get_volume_db**()

Base volume before attenuation, in decibels.

----

[float](class_float.md) **volume_linear** [🔗](class_audiostreamplayer2d.md)

- |void| **set_volume_linear**(value\: [float](class_float.md))
- [float](class_float.md) **get_volume_linear**()

Base volume before attenuation, as a linear value.

**Note:** This member modifies [volume_db](class_audiostreamplayer2d.md) for convenience. The returned value is equivalent to the result of [@GlobalScope.db_to_linear()](class_@globalscope.md) on [volume_db](class_audiostreamplayer2d.md). Setting this member is equivalent to setting [volume_db](class_audiostreamplayer2d.md) to the result of [@GlobalScope.linear_to_db()](class_@globalscope.md) on a value.

----

## Method Descriptions

[float](class_float.md) **get_playback_position**() [🔗](class_audiostreamplayer2d.md)

Returns the position in the [AudioStream](class_audiostream.md).

----

[AudioStreamPlayback](class_audiostreamplayback.md) **get_stream_playback**() [🔗](class_audiostreamplayer2d.md)

Returns the [AudioStreamPlayback](class_audiostreamplayback.md) object associated with this **AudioStreamPlayer2D**.

----

[bool](class_bool.md) **has_stream_playback**() [🔗](class_audiostreamplayer2d.md)

Returns whether the [AudioStreamPlayer](class_audiostreamplayer.md) can return the [AudioStreamPlayback](class_audiostreamplayback.md) object or not.

----

|void| **play**(from_position\: [float](class_float.md) = 0.0) [🔗](class_audiostreamplayer2d.md)

Queues the audio to play on the next physics frame, from the given position `from_position`, in seconds.

----

|void| **seek**(to_position\: [float](class_float.md)) [🔗](class_audiostreamplayer2d.md)

Sets the position from which audio will be played, in seconds.

----

|void| **stop**() [🔗](class_audiostreamplayer2d.md)

Stops the audio.
