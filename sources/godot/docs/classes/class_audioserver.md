---
title: "AudioServer"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_audioserver.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_audioserver.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_audioserver.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 029c49e2c3dc11865e730fbda3f609ed0999cb105eb32a06a5e627a72eada248
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AudioServer

**Inherits:** [Object](class_object.md)

Server interface for low-level audio access.

## Description

**AudioServer** is a low-level server interface for audio access. It is in charge of creating sample data (playable audio) as well as its playback via a voice interface.

## Tutorials

- [Audio buses](../tutorials/audio/audio_buses.md)

- [Audio Device Changer Demo](https://store.godotengine.org/asset/godot-foundation/audio-device-changer-demo/)

- [Audio Microphone Record Demo](https://store.godotengine.org/asset/godot-foundation/audio-mic-record-demo/)

- [Audio Spectrum Visualizer Demo](https://store.godotengine.org/asset/godot-foundation/audio-spectrum-demo/)

## Properties

| [int](class_int.md) | [bus_count](class_audioserver.md) | `1` |
| --- | --- | --- |
| [String](class_string.md) | [input_device](class_audioserver.md) | `"Default"` |
| [String](class_string.md) | [output_device](class_audioserver.md) | `"Default"` |
| [float](class_float.md) | [playback_speed_scale](class_audioserver.md) | `1.0` |

## Methods

| \|void\| | [add_bus](class_audioserver.md)(at_position\: [int](class_int.md) = -1) |
| --- | --- |
| \|void\| | [add_bus_effect](class_audioserver.md)(bus_idx\: [int](class_int.md), effect\: [AudioEffect](class_audioeffect.md), at_position\: [int](class_int.md) = -1) |
| [AudioBusLayout](class_audiobuslayout.md) | [generate_bus_layout](class_audioserver.md)() \|const\| |
| [int](class_int.md) | [get_bus_channels](class_audioserver.md)(bus_idx\: [int](class_int.md)) \|const\| |
| [AudioEffect](class_audioeffect.md) | [get_bus_effect](class_audioserver.md)(bus_idx\: [int](class_int.md), effect_idx\: [int](class_int.md)) |
| [int](class_int.md) | [get_bus_effect_count](class_audioserver.md)(bus_idx\: [int](class_int.md)) |
| [AudioEffectInstance](class_audioeffectinstance.md) | [get_bus_effect_instance](class_audioserver.md)(bus_idx\: [int](class_int.md), effect_idx\: [int](class_int.md), channel\: [int](class_int.md) = 0) |
| [int](class_int.md) | [get_bus_index](class_audioserver.md)(bus_name\: [StringName](class_stringname.md)) \|const\| |
| [String](class_string.md) | [get_bus_name](class_audioserver.md)(bus_idx\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_bus_peak_volume_left_db](class_audioserver.md)(bus_idx\: [int](class_int.md), channel\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_bus_peak_volume_right_db](class_audioserver.md)(bus_idx\: [int](class_int.md), channel\: [int](class_int.md)) \|const\| |
| [StringName](class_stringname.md) | [get_bus_send](class_audioserver.md)(bus_idx\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_bus_volume_db](class_audioserver.md)(bus_idx\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_bus_volume_linear](class_audioserver.md)(bus_idx\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_driver_name](class_audioserver.md)() \|const\| |
| [int](class_int.md) | [get_input_buffer_length_frames](class_audioserver.md)() |
| [PackedStringArray](class_packedstringarray.md) | [get_input_device_list](class_audioserver.md)() |
| [PackedVector2Array](class_packedvector2array.md) | [get_input_frames](class_audioserver.md)(frames\: [int](class_int.md)) |
| [int](class_int.md) | [get_input_frames_available](class_audioserver.md)() |
| [float](class_float.md) | [get_input_mix_rate](class_audioserver.md)() \|const\| |
| [float](class_float.md) | [get_mix_rate](class_audioserver.md)() \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [get_output_device_list](class_audioserver.md)() |
| [float](class_float.md) | [get_output_latency](class_audioserver.md)() \|const\| |
| [SpeakerMode](class_audioserver.md) | [get_speaker_mode](class_audioserver.md)() \|const\| |
| [float](class_float.md) | [get_time_since_last_mix](class_audioserver.md)() \|const\| |
| [float](class_float.md) | [get_time_to_next_mix](class_audioserver.md)() \|const\| |
| [bool](class_bool.md) | [is_bus_bypassing_effects](class_audioserver.md)(bus_idx\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_bus_effect_enabled](class_audioserver.md)(bus_idx\: [int](class_int.md), effect_idx\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_bus_mute](class_audioserver.md)(bus_idx\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_bus_solo](class_audioserver.md)(bus_idx\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_stream_registered_as_sample](class_audioserver.md)(stream\: [AudioStream](class_audiostream.md)) |
| \|void\| | [lock](class_audioserver.md)() |
| \|void\| | [move_bus](class_audioserver.md)(index\: [int](class_int.md), to_index\: [int](class_int.md)) |
| \|void\| | [register_stream_as_sample](class_audioserver.md)(stream\: [AudioStream](class_audiostream.md)) |
| \|void\| | [remove_bus](class_audioserver.md)(index\: [int](class_int.md)) |
| \|void\| | [remove_bus_effect](class_audioserver.md)(bus_idx\: [int](class_int.md), effect_idx\: [int](class_int.md)) |
| \|void\| | [set_bus_bypass_effects](class_audioserver.md)(bus_idx\: [int](class_int.md), enable\: [bool](class_bool.md)) |
| \|void\| | [set_bus_effect_enabled](class_audioserver.md)(bus_idx\: [int](class_int.md), effect_idx\: [int](class_int.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [set_bus_layout](class_audioserver.md)(bus_layout\: [AudioBusLayout](class_audiobuslayout.md)) |
| \|void\| | [set_bus_mute](class_audioserver.md)(bus_idx\: [int](class_int.md), enable\: [bool](class_bool.md)) |
| \|void\| | [set_bus_name](class_audioserver.md)(bus_idx\: [int](class_int.md), name\: [String](class_string.md)) |
| \|void\| | [set_bus_send](class_audioserver.md)(bus_idx\: [int](class_int.md), send\: [StringName](class_stringname.md)) |
| \|void\| | [set_bus_solo](class_audioserver.md)(bus_idx\: [int](class_int.md), enable\: [bool](class_bool.md)) |
| \|void\| | [set_bus_volume_db](class_audioserver.md)(bus_idx\: [int](class_int.md), volume_db\: [float](class_float.md)) |
| \|void\| | [set_bus_volume_linear](class_audioserver.md)(bus_idx\: [int](class_int.md), volume_linear\: [float](class_float.md)) |
| \|void\| | [set_enable_tagging_used_audio_streams](class_audioserver.md)(enable\: [bool](class_bool.md)) |
| [Error](class_@globalscope.md) | [set_input_device_active](class_audioserver.md)(active\: [bool](class_bool.md)) |
| \|void\| | [swap_bus_effects](class_audioserver.md)(bus_idx\: [int](class_int.md), effect_idx\: [int](class_int.md), by_effect_idx\: [int](class_int.md)) |
| \|void\| | [unlock](class_audioserver.md)() |

----

## Signals

**bus_layout_changed**() [🔗](class_audioserver.md)

Emitted when an audio bus is added, deleted, or moved.

----

**bus_renamed**(bus_index\: [int](class_int.md), old_name\: [StringName](class_stringname.md), new_name\: [StringName](class_stringname.md)) [🔗](class_audioserver.md)

Emitted when the audio bus at `bus_index` is renamed from `old_name` to `new_name`.

----

## Enumerations

enum **SpeakerMode**: [🔗](class_audioserver.md)

[SpeakerMode](class_audioserver.md) **SPEAKER_MODE_STEREO** = `0`

Two or fewer speakers were detected.

[SpeakerMode](class_audioserver.md) **SPEAKER_SURROUND_31** = `1`

A 3.1 channel surround setup was detected.

[SpeakerMode](class_audioserver.md) **SPEAKER_SURROUND_51** = `2`

A 5.1 channel surround setup was detected.

[SpeakerMode](class_audioserver.md) **SPEAKER_SURROUND_71** = `3`

A 7.1 channel surround setup was detected.

----

enum **PlaybackType**: [🔗](class_audioserver.md)

[PlaybackType](class_audioserver.md) **PLAYBACK_TYPE_DEFAULT** = `0`

**Experimental:** This constant may be changed or removed in future versions.

The playback will be considered of the type declared at [ProjectSettings.audio/general/default_playback_type](class_projectsettings.md).

[PlaybackType](class_audioserver.md) **PLAYBACK_TYPE_STREAM** = `1`

**Experimental:** This constant may be changed or removed in future versions.

Force the playback to be considered as a stream.

[PlaybackType](class_audioserver.md) **PLAYBACK_TYPE_SAMPLE** = `2`

**Experimental:** This constant may be changed or removed in future versions.

Force the playback to be considered as a sample. This can provide lower latency and more stable playback (with less risk of audio crackling), at the cost of having less flexibility.

**Note:** Only currently supported on the web platform.

**Note:** [AudioEffect](class_audioeffect.md)s are not supported when playback is considered as a sample.

[PlaybackType](class_audioserver.md) **PLAYBACK_TYPE_MAX** = `3`

**Experimental:** This constant may be changed or removed in future versions.

Represents the size of the [PlaybackType](class_audioserver.md) enum.

----

## Property Descriptions

[int](class_int.md) **bus_count** = `1` [🔗](class_audioserver.md)

- |void| **set_bus_count**(value\: [int](class_int.md))
- [int](class_int.md) **get_bus_count**()

Number of available audio buses.

----

[String](class_string.md) **input_device** = `"Default"` [🔗](class_audioserver.md)

- |void| **set_input_device**(value\: [String](class_string.md))
- [String](class_string.md) **get_input_device**()

Name of the current device for audio input (see [get_input_device_list()](class_audioserver.md)). On systems with multiple audio inputs (such as analog, USB and HDMI audio), this can be used to select the audio input device. The value `"Default"` will record audio on the system-wide default audio input. If an invalid device name is set, the value will be reverted back to `"Default"`.

**Note:** [ProjectSettings.audio/driver/enable_input](class_projectsettings.md) must be `true` for audio input to work. See also that setting's description for caveats related to permissions and operating system privacy settings.

----

[String](class_string.md) **output_device** = `"Default"` [🔗](class_audioserver.md)

- |void| **set_output_device**(value\: [String](class_string.md))
- [String](class_string.md) **get_output_device**()

Name of the current device for audio output (see [get_output_device_list()](class_audioserver.md)). On systems with multiple audio outputs (such as analog, USB and HDMI audio), this can be used to select the audio output device. The value `"Default"` will play audio on the system-wide default audio output. If an invalid device name is set, the value will be reverted back to `"Default"`.

----

[float](class_float.md) **playback_speed_scale** = `1.0` [🔗](class_audioserver.md)

- |void| **set_playback_speed_scale**(value\: [float](class_float.md))
- [float](class_float.md) **get_playback_speed_scale**()

Scales the rate at which audio is played (i.e. setting it to `0.5` will make the audio be played at half its speed). See also [Engine.time_scale](class_engine.md) to affect the general simulation speed, which is independent from [playback_speed_scale](class_audioserver.md).

----

## Method Descriptions

|void| **add_bus**(at_position\: [int](class_int.md) = -1) [🔗](class_audioserver.md)

Adds a bus at `at_position`.

----

|void| **add_bus_effect**(bus_idx\: [int](class_int.md), effect\: [AudioEffect](class_audioeffect.md), at_position\: [int](class_int.md) = -1) [🔗](class_audioserver.md)

Adds an [AudioEffect](class_audioeffect.md) effect to the bus `bus_idx` at `at_position`.

----

[AudioBusLayout](class_audiobuslayout.md) **generate_bus_layout**() |const| [🔗](class_audioserver.md)

Generates an [AudioBusLayout](class_audiobuslayout.md) using the available buses and effects.

----

[int](class_int.md) **get_bus_channels**(bus_idx\: [int](class_int.md)) |const| [🔗](class_audioserver.md)

Returns the number of channels of the bus at index `bus_idx`.

----

[AudioEffect](class_audioeffect.md) **get_bus_effect**(bus_idx\: [int](class_int.md), effect_idx\: [int](class_int.md)) [🔗](class_audioserver.md)

Returns the [AudioEffect](class_audioeffect.md) at position `effect_idx` in bus `bus_idx`.

----

[int](class_int.md) **get_bus_effect_count**(bus_idx\: [int](class_int.md)) [🔗](class_audioserver.md)

Returns the number of effects on the bus at `bus_idx`.

----

[AudioEffectInstance](class_audioeffectinstance.md) **get_bus_effect_instance**(bus_idx\: [int](class_int.md), effect_idx\: [int](class_int.md), channel\: [int](class_int.md) = 0) [🔗](class_audioserver.md)

Returns the [AudioEffectInstance](class_audioeffectinstance.md) assigned to the given bus and effect indices (and optionally channel).

----

[int](class_int.md) **get_bus_index**(bus_name\: [StringName](class_stringname.md)) |const| [🔗](class_audioserver.md)

Returns the index of the bus with the name `bus_name`. Returns `-1` if no bus with the specified name exist.

----

[String](class_string.md) **get_bus_name**(bus_idx\: [int](class_int.md)) |const| [🔗](class_audioserver.md)

Returns the name of the bus with the index `bus_idx`.

----

[float](class_float.md) **get_bus_peak_volume_left_db**(bus_idx\: [int](class_int.md), channel\: [int](class_int.md)) |const| [🔗](class_audioserver.md)

Returns the peak volume of the left speaker at bus index `bus_idx` and channel index `channel`.

----

[float](class_float.md) **get_bus_peak_volume_right_db**(bus_idx\: [int](class_int.md), channel\: [int](class_int.md)) |const| [🔗](class_audioserver.md)

Returns the peak volume of the right speaker at bus index `bus_idx` and channel index `channel`.

----

[StringName](class_stringname.md) **get_bus_send**(bus_idx\: [int](class_int.md)) |const| [🔗](class_audioserver.md)

Returns the name of the bus that the bus at index `bus_idx` sends to.

----

[float](class_float.md) **get_bus_volume_db**(bus_idx\: [int](class_int.md)) |const| [🔗](class_audioserver.md)

Returns the volume of the bus at index `bus_idx` in dB.

----

[float](class_float.md) **get_bus_volume_linear**(bus_idx\: [int](class_int.md)) |const| [🔗](class_audioserver.md)

Returns the volume of the bus at index `bus_idx` as a linear value.

**Note:** The returned value is equivalent to the result of [@GlobalScope.db_to_linear()](class_@globalscope.md) on the result of [get_bus_volume_db()](class_audioserver.md).

----

[String](class_string.md) **get_driver_name**() |const| [🔗](class_audioserver.md)

Returns the name of the current audio driver. The default usually depends on the operating system, but may be overridden via the `--audio-driver` [command line argument](../tutorials/editor/command_line_tutorial.md). `--headless` also automatically sets the audio driver to `Dummy`. See also [ProjectSettings.audio/driver/driver](class_projectsettings.md).

----

[int](class_int.md) **get_input_buffer_length_frames**() [🔗](class_audioserver.md)

**Experimental:** This method may be changed or removed in future versions.

Returns the absolute size of the microphone input buffer. This is set to a multiple of the audio latency and can be used to estimate the minimum rate at which the frames need to be fetched.

----

[PackedStringArray](class_packedstringarray.md) **get_input_device_list**() [🔗](class_audioserver.md)

Returns the names of all audio input devices detected on the system.

**Note:** [ProjectSettings.audio/driver/enable_input](class_projectsettings.md) must be `true` for audio input to work. See also that setting's description for caveats related to permissions and operating system privacy settings.

----

[PackedVector2Array](class_packedvector2array.md) **get_input_frames**(frames\: [int](class_int.md)) [🔗](class_audioserver.md)

**Experimental:** This method may be changed or removed in future versions.

Returns a [PackedVector2Array](class_packedvector2array.md) containing exactly `frames` audio samples from the internal microphone buffer if available, otherwise returns an empty [PackedVector2Array](class_packedvector2array.md).

The buffer is filled at the rate of [get_input_mix_rate()](class_audioserver.md) frames per second when [set_input_device_active()](class_audioserver.md) has successfully been set to `true`.

The samples are signed floating-point PCM values between `-1` and `1`.

----

[int](class_int.md) **get_input_frames_available**() [🔗](class_audioserver.md)

**Experimental:** This method may be changed or removed in future versions.

Returns the number of frames available to read using [get_input_frames()](class_audioserver.md).

----

[float](class_float.md) **get_input_mix_rate**() |const| [🔗](class_audioserver.md)

Returns the sample rate at the input of the **AudioServer**.

----

[float](class_float.md) **get_mix_rate**() |const| [🔗](class_audioserver.md)

Returns the sample rate at the output of the **AudioServer**.

----

[PackedStringArray](class_packedstringarray.md) **get_output_device_list**() [🔗](class_audioserver.md)

Returns the names of all audio output devices detected on the system.

----

[float](class_float.md) **get_output_latency**() |const| [🔗](class_audioserver.md)

Returns the audio driver's effective output latency. This is based on [ProjectSettings.audio/driver/output_latency](class_projectsettings.md), but the exact returned value will differ depending on the operating system and audio driver.

**Note:** This can be expensive; it is not recommended to call [get_output_latency()](class_audioserver.md) every frame.

----

[SpeakerMode](class_audioserver.md) **get_speaker_mode**() |const| [🔗](class_audioserver.md)

Returns the speaker configuration.

----

[float](class_float.md) **get_time_since_last_mix**() |const| [🔗](class_audioserver.md)

Returns the relative time since the last mix occurred, in seconds.

----

[float](class_float.md) **get_time_to_next_mix**() |const| [🔗](class_audioserver.md)

Returns the relative time until the next mix occurs, in seconds.

----

[bool](class_bool.md) **is_bus_bypassing_effects**(bus_idx\: [int](class_int.md)) |const| [🔗](class_audioserver.md)

If `true`, the bus at index `bus_idx` is bypassing effects.

----

[bool](class_bool.md) **is_bus_effect_enabled**(bus_idx\: [int](class_int.md), effect_idx\: [int](class_int.md)) |const| [🔗](class_audioserver.md)

If `true`, the effect at index `effect_idx` on the bus at index `bus_idx` is enabled.

----

[bool](class_bool.md) **is_bus_mute**(bus_idx\: [int](class_int.md)) |const| [🔗](class_audioserver.md)

If `true`, the bus at index `bus_idx` is muted.

----

[bool](class_bool.md) **is_bus_solo**(bus_idx\: [int](class_int.md)) |const| [🔗](class_audioserver.md)

If `true`, the bus at index `bus_idx` is in solo mode.

----

[bool](class_bool.md) **is_stream_registered_as_sample**(stream\: [AudioStream](class_audiostream.md)) [🔗](class_audioserver.md)

**Experimental:** This method may be changed or removed in future versions.

If `true`, the stream is registered as a sample. The engine will not have to register it before playing the sample.

If `false`, the stream will have to be registered before playing it. To prevent lag spikes, register the stream as sample with [register_stream_as_sample()](class_audioserver.md).

----

|void| **lock**() [🔗](class_audioserver.md)

Locks the audio driver's main loop.

**Note:** Remember to unlock it afterwards.

----

|void| **move_bus**(index\: [int](class_int.md), to_index\: [int](class_int.md)) [🔗](class_audioserver.md)

Moves the bus from index `index` to index `to_index`.

----

|void| **register_stream_as_sample**(stream\: [AudioStream](class_audiostream.md)) [🔗](class_audioserver.md)

**Experimental:** This method may be changed or removed in future versions.

Forces the registration of a stream as a sample.

**Note:** Lag spikes may occur when calling this method, especially on single-threaded builds. It is suggested to call this method while loading assets, where the lag spike could be masked, instead of registering the sample right before it needs to be played.

----

|void| **remove_bus**(index\: [int](class_int.md)) [🔗](class_audioserver.md)

Removes the bus at index `index`.

----

|void| **remove_bus_effect**(bus_idx\: [int](class_int.md), effect_idx\: [int](class_int.md)) [🔗](class_audioserver.md)

Removes the effect at index `effect_idx` from the bus at index `bus_idx`.

----

|void| **set_bus_bypass_effects**(bus_idx\: [int](class_int.md), enable\: [bool](class_bool.md)) [🔗](class_audioserver.md)

If `true`, the bus at index `bus_idx` is bypassing effects.

----

|void| **set_bus_effect_enabled**(bus_idx\: [int](class_int.md), effect_idx\: [int](class_int.md), enabled\: [bool](class_bool.md)) [🔗](class_audioserver.md)

If `true`, the effect at index `effect_idx` on the bus at index `bus_idx` is enabled.

----

|void| **set_bus_layout**(bus_layout\: [AudioBusLayout](class_audiobuslayout.md)) [🔗](class_audioserver.md)

Overwrites the currently used [AudioBusLayout](class_audiobuslayout.md).

----

|void| **set_bus_mute**(bus_idx\: [int](class_int.md), enable\: [bool](class_bool.md)) [🔗](class_audioserver.md)

If `true`, the bus at index `bus_idx` is muted.

----

|void| **set_bus_name**(bus_idx\: [int](class_int.md), name\: [String](class_string.md)) [🔗](class_audioserver.md)

Sets the name of the bus at index `bus_idx` to `name`.

----

|void| **set_bus_send**(bus_idx\: [int](class_int.md), send\: [StringName](class_stringname.md)) [🔗](class_audioserver.md)

Connects the output of the bus at `bus_idx` to the bus named `send`.

----

|void| **set_bus_solo**(bus_idx\: [int](class_int.md), enable\: [bool](class_bool.md)) [🔗](class_audioserver.md)

If `true`, the bus at index `bus_idx` is in solo mode.

----

|void| **set_bus_volume_db**(bus_idx\: [int](class_int.md), volume_db\: [float](class_float.md)) [🔗](class_audioserver.md)

Sets the volume in decibels of the bus at index `bus_idx` to `volume_db`.

----

|void| **set_bus_volume_linear**(bus_idx\: [int](class_int.md), volume_linear\: [float](class_float.md)) [🔗](class_audioserver.md)

Sets the volume as a linear value of the bus at index `bus_idx` to `volume_linear`.

**Note:** Using this method is equivalent to calling [set_bus_volume_db()](class_audioserver.md) with the result of [@GlobalScope.linear_to_db()](class_@globalscope.md) on a value.

----

|void| **set_enable_tagging_used_audio_streams**(enable\: [bool](class_bool.md)) [🔗](class_audioserver.md)

If set to `true`, all instances of [AudioStreamPlayback](class_audiostreamplayback.md) will call [AudioStreamPlayback._tag_used_streams()](class_audiostreamplayback.md) every mix step.

**Note:** This is enabled by default in the editor, as it is used by editor plugins for the audio stream previews.

----

[Error](class_@globalscope.md) **set_input_device_active**(active\: [bool](class_bool.md)) [🔗](class_audioserver.md)

**Experimental:** This method may be changed or removed in future versions.

If `active` is `true`, starts the microphone input stream specified by [input_device](class_audioserver.md) or returns an error if it failed.

If `active` is `false`, stops the input stream if it is running.

----

|void| **swap_bus_effects**(bus_idx\: [int](class_int.md), effect_idx\: [int](class_int.md), by_effect_idx\: [int](class_int.md)) [🔗](class_audioserver.md)

Swaps the position of two effects in bus `bus_idx`.

----

|void| **unlock**() [🔗](class_audioserver.md)

Unlocks the audio driver's main loop. (After locking it, you should always unlock it.)
