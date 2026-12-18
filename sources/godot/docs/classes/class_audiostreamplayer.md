---
title: "AudioStreamPlayer"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_audiostreamplayer.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_audiostreamplayer.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_audiostreamplayer.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 98cdb711e661b03d87c99a43397a0da7dc075e4c735f71a15b79a0b7f257d3d1
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AudioStreamPlayer

**Inherits:** [Node](class_node.md) **<** [Object](class_object.md)

A node for audio playback.

## Description

The **AudioStreamPlayer** node plays an audio stream non-positionally. It is ideal for user interfaces, menus, or background music.

To use this node, [stream](class_audiostreamplayer.md) needs to be set to a valid [AudioStream](class_audiostream.md) resource. Playing more than one sound at the same time is also supported, see [max_polyphony](class_audiostreamplayer.md).

If you need to play audio at a specific position, use [AudioStreamPlayer2D](class_audiostreamplayer2d.md) or [AudioStreamPlayer3D](class_audiostreamplayer3d.md) instead.

## Tutorials

- [Audio streams](../tutorials/audio/audio_streams.md)

- [2D Dodge The Creeps Demo](https://store.godotengine.org/asset/godot-foundation/dodge-the-creeps-demo/)

- [Audio Device Changer Demo](https://store.godotengine.org/asset/godot-foundation/audio-device-changer-demo/)

- [Audio Generator Demo](https://store.godotengine.org/asset/godot-foundation/audio-generator-demo/)

- [Audio Microphone Record Demo](https://store.godotengine.org/asset/godot-foundation/audio-mic-record-demo/)

- [Audio Spectrum Visualizer Demo](https://store.godotengine.org/asset/godot-foundation/audio-spectrum-demo/)

## Properties

| [bool](class_bool.md) | [autoplay](class_audiostreamplayer.md) | `false` |
| --- | --- | --- |
| [StringName](class_stringname.md) | [bus](class_audiostreamplayer.md) | `&"Master"` |
| [int](class_int.md) | [max_polyphony](class_audiostreamplayer.md) | `1` |
| [MixTarget](class_audiostreamplayer.md) | [mix_target](class_audiostreamplayer.md) | `0` |
| [float](class_float.md) | [pitch_scale](class_audiostreamplayer.md) | `1.0` |
| [PlaybackType](class_audioserver.md) | [playback_type](class_audiostreamplayer.md) | `0` |
| [bool](class_bool.md) | [playing](class_audiostreamplayer.md) | `false` |
| [AudioStream](class_audiostream.md) | [stream](class_audiostreamplayer.md) |  |
| [bool](class_bool.md) | [stream_paused](class_audiostreamplayer.md) | `false` |
| [float](class_float.md) | [volume_db](class_audiostreamplayer.md) | `0.0` |
| [float](class_float.md) | [volume_linear](class_audiostreamplayer.md) |  |

## Methods

| [float](class_float.md) | [get_playback_position](class_audiostreamplayer.md)() |
| --- | --- |
| [AudioStreamPlayback](class_audiostreamplayback.md) | [get_stream_playback](class_audiostreamplayer.md)() |
| [bool](class_bool.md) | [has_stream_playback](class_audiostreamplayer.md)() |
| \|void\| | [play](class_audiostreamplayer.md)(from_position\: [float](class_float.md) = 0.0) |
| \|void\| | [seek](class_audiostreamplayer.md)(to_position\: [float](class_float.md)) |
| \|void\| | [stop](class_audiostreamplayer.md)() |

----

## Signals

**finished**() [🔗](class_audiostreamplayer.md)

Emitted when a sound finishes playing without interruptions. This signal is *not* emitted when calling [stop()](class_audiostreamplayer.md), or when exiting the tree while sounds are playing.

----

## Enumerations

enum **MixTarget**: [🔗](class_audiostreamplayer.md)

[MixTarget](class_audiostreamplayer.md) **MIX_TARGET_STEREO** = `0`

The audio will be played only on the first channel. This is the default.

[MixTarget](class_audiostreamplayer.md) **MIX_TARGET_SURROUND** = `1`

The audio will be played on all surround channels.

[MixTarget](class_audiostreamplayer.md) **MIX_TARGET_CENTER** = `2`

The audio will be played on the second channel, which is usually the center.

----

## Property Descriptions

[bool](class_bool.md) **autoplay** = `false` [🔗](class_audiostreamplayer.md)

- |void| **set_autoplay**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_autoplay_enabled**()

If `true`, this node calls [play()](class_audiostreamplayer.md) when entering the tree.

----

[StringName](class_stringname.md) **bus** = `&"Master"` [🔗](class_audiostreamplayer.md)

- |void| **set_bus**(value\: [StringName](class_stringname.md))
- [StringName](class_stringname.md) **get_bus**()

The target bus name. All sounds from this node will be playing on this bus.

**Note:** At runtime, if no bus with the given name exists, all sounds will fall back on `"Master"`. See also [AudioServer.get_bus_name()](class_audioserver.md).

----

[int](class_int.md) **max_polyphony** = `1` [🔗](class_audiostreamplayer.md)

- |void| **set_max_polyphony**(value\: [int](class_int.md))
- [int](class_int.md) **get_max_polyphony**()

The maximum number of sounds this node can play at the same time. Calling [play()](class_audiostreamplayer.md) after this value is reached will cut off the oldest sounds.

----

[MixTarget](class_audiostreamplayer.md) **mix_target** = `0` [🔗](class_audiostreamplayer.md)

- |void| **set_mix_target**(value\: [MixTarget](class_audiostreamplayer.md))
- [MixTarget](class_audiostreamplayer.md) **get_mix_target**()

The mix target channels. Has no effect when two speakers or less are detected (see [SpeakerMode](class_audioserver.md)).

----

[float](class_float.md) **pitch_scale** = `1.0` [🔗](class_audiostreamplayer.md)

- |void| **set_pitch_scale**(value\: [float](class_float.md))
- [float](class_float.md) **get_pitch_scale**()

The audio's pitch and tempo, as a multiplier of the [stream](class_audiostreamplayer.md)'s sample rate. A value of `2.0` doubles the audio's pitch, while a value of `0.5` halves the pitch.

----

[PlaybackType](class_audioserver.md) **playback_type** = `0` [🔗](class_audiostreamplayer.md)

- |void| **set_playback_type**(value\: [PlaybackType](class_audioserver.md))
- [PlaybackType](class_audioserver.md) **get_playback_type**()

**Experimental:** This property may be changed or removed in future versions.

The playback type of the stream player. If set other than to the default value, it will force that playback type.

----

[bool](class_bool.md) **playing** = `false` [🔗](class_audiostreamplayer.md)

- |void| **set_playing**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_playing**()

If `true`, this node is playing sounds. Setting this property has the same effect as [play()](class_audiostreamplayer.md) and [stop()](class_audiostreamplayer.md).

----

[AudioStream](class_audiostream.md) **stream** [🔗](class_audiostreamplayer.md)

- |void| **set_stream**(value\: [AudioStream](class_audiostream.md))
- [AudioStream](class_audiostream.md) **get_stream**()

The [AudioStream](class_audiostream.md) resource to be played. Setting this property stops all currently playing sounds. If left empty, the **AudioStreamPlayer** does not work.

----

[bool](class_bool.md) **stream_paused** = `false` [🔗](class_audiostreamplayer.md)

- |void| **set_stream_paused**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_stream_paused**()

If `true`, the sounds are paused. Setting [stream_paused](class_audiostreamplayer.md) to `false` resumes all sounds.

**Note:** This property is automatically changed when exiting or entering the tree, or this node is paused (see [Node.process_mode](class_node.md)).

----

[float](class_float.md) **volume_db** = `0.0` [🔗](class_audiostreamplayer.md)

- |void| **set_volume_db**(value\: [float](class_float.md))
- [float](class_float.md) **get_volume_db**()

Volume of sound, in decibels. This is an offset of the [stream](class_audiostreamplayer.md)'s volume.

**Note:** To convert between decibel and linear energy (like most volume sliders do), use [volume_linear](class_audiostreamplayer.md), or [@GlobalScope.db_to_linear()](class_@globalscope.md) and [@GlobalScope.linear_to_db()](class_@globalscope.md).

----

[float](class_float.md) **volume_linear** [🔗](class_audiostreamplayer.md)

- |void| **set_volume_linear**(value\: [float](class_float.md))
- [float](class_float.md) **get_volume_linear**()

Volume of sound, as a linear value.

**Note:** This member modifies [volume_db](class_audiostreamplayer.md) for convenience. The returned value is equivalent to the result of [@GlobalScope.db_to_linear()](class_@globalscope.md) on [volume_db](class_audiostreamplayer.md). Setting this member is equivalent to setting [volume_db](class_audiostreamplayer.md) to the result of [@GlobalScope.linear_to_db()](class_@globalscope.md) on a value.

----

## Method Descriptions

[float](class_float.md) **get_playback_position**() [🔗](class_audiostreamplayer.md)

Returns the position in the [AudioStream](class_audiostream.md) of the latest sound, in seconds. Returns `0.0` if no sounds are playing.

**Note:** The position is not always accurate, as the [AudioServer](class_audioserver.md) does not mix audio every processed frame. To get more accurate results, add [AudioServer.get_time_since_last_mix()](class_audioserver.md) to the returned position.

**Note:** This method always returns `0.0` if the [stream](class_audiostreamplayer.md) is an [AudioStreamInteractive](class_audiostreaminteractive.md), since it can have multiple clips playing at once.

----

[AudioStreamPlayback](class_audiostreamplayback.md) **get_stream_playback**() [🔗](class_audiostreamplayer.md)

Returns the latest [AudioStreamPlayback](class_audiostreamplayback.md) of this node, usually the most recently created by [play()](class_audiostreamplayer.md). If no sounds are playing, this method fails and returns an empty playback.

----

[bool](class_bool.md) **has_stream_playback**() [🔗](class_audiostreamplayer.md)

Returns `true` if any sound is active, even if [stream_paused](class_audiostreamplayer.md) is set to `true`. See also [playing](class_audiostreamplayer.md) and [get_stream_playback()](class_audiostreamplayer.md).

----

|void| **play**(from_position\: [float](class_float.md) = 0.0) [🔗](class_audiostreamplayer.md)

Plays a sound from the beginning, or the given `from_position` in seconds.

----

|void| **seek**(to_position\: [float](class_float.md)) [🔗](class_audiostreamplayer.md)

Restarts all sounds to be played from the given `to_position`, in seconds. Does nothing if no sounds are playing.

----

|void| **stop**() [🔗](class_audiostreamplayer.md)

Stops all sounds from this node.
