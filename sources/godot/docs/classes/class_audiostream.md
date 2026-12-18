---
title: "AudioStream"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_audiostream.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_audiostream.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_audiostream.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6b9cb29cca0918a7b2cf8d033cb2fd15d1bf6b1413ba4032cf4b91bf6396417d
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AudioStream

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [AudioStreamGenerator](class_audiostreamgenerator.md), [AudioStreamInteractive](class_audiostreaminteractive.md), [AudioStreamMicrophone](class_audiostreammicrophone.md), [AudioStreamMP3](class_audiostreammp3.md), [AudioStreamOggVorbis](class_audiostreamoggvorbis.md), [AudioStreamPlaylist](class_audiostreamplaylist.md), [AudioStreamPolyphonic](class_audiostreampolyphonic.md), [AudioStreamRandomizer](class_audiostreamrandomizer.md), [AudioStreamSynchronized](class_audiostreamsynchronized.md), [AudioStreamWAV](class_audiostreamwav.md)

Base class for audio streams.

## Description

Base class for audio streams. Audio streams are used for sound effects and music playback, and support WAV (via [AudioStreamWAV](class_audiostreamwav.md)), Ogg (via [AudioStreamOggVorbis](class_audiostreamoggvorbis.md)), and MP3 (via [AudioStreamMP3](class_audiostreammp3.md)) file formats.

## Tutorials

- [Audio streams](../tutorials/audio/audio_streams.md)

- [Audio Generator Demo](https://store.godotengine.org/asset/godot-foundation/audio-generator-demo/)

- [Audio Microphone Record Demo](https://store.godotengine.org/asset/godot-foundation/audio-mic-record-demo/)

- [Audio Spectrum Visualizer Demo](https://store.godotengine.org/asset/godot-foundation/audio-spectrum-demo/)

## Methods

| [int](class_int.md) | [_get_bar_beats](class_audiostream.md)() \|virtual\| \|const\| |
| --- | --- |
| [int](class_int.md) | [_get_beat_count](class_audiostream.md)() \|virtual\| \|const\| |
| [float](class_float.md) | [_get_bpm](class_audiostream.md)() \|virtual\| \|const\| |
| [float](class_float.md) | [_get_length](class_audiostream.md)() \|virtual\| \|const\| |
| [Array](class_array.md)\[[Dictionary](class_dictionary.md)\] | [_get_parameter_list](class_audiostream.md)() \|virtual\| \|const\| |
| [String](class_string.md) | [_get_stream_name](class_audiostream.md)() \|virtual\| \|const\| |
| [Dictionary](class_dictionary.md) | [_get_tags](class_audiostream.md)() \|virtual\| \|const\| |
| [bool](class_bool.md) | [_has_loop](class_audiostream.md)() \|virtual\| \|const\| |
| [AudioStreamPlayback](class_audiostreamplayback.md) | [_instantiate_playback](class_audiostream.md)() \|virtual\| \|required\| \|const\| |
| [bool](class_bool.md) | [_is_monophonic](class_audiostream.md)() \|virtual\| \|const\| |
| [bool](class_bool.md) | [can_be_sampled](class_audiostream.md)() \|const\| |
| [AudioSample](class_audiosample.md) | [generate_sample](class_audiostream.md)() \|const\| |
| [float](class_float.md) | [get_length](class_audiostream.md)() \|const\| |
| [AudioStreamPlayback](class_audiostreamplayback.md) | [instantiate_playback](class_audiostream.md)() |
| [bool](class_bool.md) | [is_meta_stream](class_audiostream.md)() \|const\| |
| [bool](class_bool.md) | [is_monophonic](class_audiostream.md)() \|const\| |

----

## Signals

**parameter_list_changed**() [🔗](class_audiostream.md)

Signal to be emitted to notify when the parameter list changed.

----

## Method Descriptions

[int](class_int.md) **_get_bar_beats**() |virtual| |const| [🔗](class_audiostream.md)

Override this method to return the bar beats of this stream.

----

[int](class_int.md) **_get_beat_count**() |virtual| |const| [🔗](class_audiostream.md)

Overridable method. Should return the total number of beats of this audio stream. Used by the engine to determine the position of every beat.

Ideally, the returned value should be based off the stream's sample rate ([AudioStreamWAV.mix_rate](class_audiostreamwav.md), for example).

----

[float](class_float.md) **_get_bpm**() |virtual| |const| [🔗](class_audiostream.md)

Overridable method. Should return the tempo of this audio stream, in beats per minute (BPM). Used by the engine to determine the position of every beat.

Ideally, the returned value should be based off the stream's sample rate ([AudioStreamWAV.mix_rate](class_audiostreamwav.md), for example).

----

[float](class_float.md) **_get_length**() |virtual| |const| [🔗](class_audiostream.md)

Override this method to customize the returned value of [get_length()](class_audiostream.md). Should return the length of this audio stream, in seconds.

----

[Array](class_array.md)\[[Dictionary](class_dictionary.md)\] **_get_parameter_list**() |virtual| |const| [🔗](class_audiostream.md)

Return the controllable parameters of this stream. This array contains dictionaries with a property info description format (see [Object.get_property_list()](class_object.md)). Additionally, the default value for this parameter must be added tho each dictionary in "default_value" field.

----

[String](class_string.md) **_get_stream_name**() |virtual| |const| [🔗](class_audiostream.md)

**Deprecated:** This method is not used by the engine.

Override this method to customize the name assigned to this audio stream.

----

[Dictionary](class_dictionary.md) **_get_tags**() |virtual| |const| [🔗](class_audiostream.md)

Override this method to customize the tags for this audio stream. Should return a [Dictionary](class_dictionary.md) of strings with the tag as the key and its content as the value.

Commonly used tags include `title`, `artist`, `album`, `tracknumber`, and `date`.

----

[bool](class_bool.md) **_has_loop**() |virtual| |const| [🔗](class_audiostream.md)

Override this method to return `true` if this stream has a loop.

----

[AudioStreamPlayback](class_audiostreamplayback.md) **_instantiate_playback**() |virtual| |required| |const| [🔗](class_audiostream.md)

Override this method to customize the returned value of [instantiate_playback()](class_audiostream.md). Should return a new [AudioStreamPlayback](class_audiostreamplayback.md) created when the stream is played (such as by an [AudioStreamPlayer](class_audiostreamplayer.md)).

----

[bool](class_bool.md) **_is_monophonic**() |virtual| |const| [🔗](class_audiostream.md)

Override this method to customize the returned value of [is_monophonic()](class_audiostream.md). Should return `true` if this audio stream only supports one channel.

----

[bool](class_bool.md) **can_be_sampled**() |const| [🔗](class_audiostream.md)

**Experimental:** This method may be changed or removed in future versions.

Returns if the current **AudioStream** can be used as a sample. Only static streams can be sampled.

----

[AudioSample](class_audiosample.md) **generate_sample**() |const| [🔗](class_audiostream.md)

**Experimental:** This method may be changed or removed in future versions.

Generates an [AudioSample](class_audiosample.md) based on the current stream.

----

[float](class_float.md) **get_length**() |const| [🔗](class_audiostream.md)

Returns the length of the audio stream in seconds. If this stream is an [AudioStreamRandomizer](class_audiostreamrandomizer.md), returns the length of the last played stream. If this stream has an indefinite length (such as for [AudioStreamGenerator](class_audiostreamgenerator.md) and [AudioStreamMicrophone](class_audiostreammicrophone.md)), returns `0.0`.

----

[AudioStreamPlayback](class_audiostreamplayback.md) **instantiate_playback**() [🔗](class_audiostream.md)

Returns a newly created [AudioStreamPlayback](class_audiostreamplayback.md) intended to play this audio stream. Useful for when you want to extend [_instantiate_playback()](class_audiostream.md) but call [instantiate_playback()](class_audiostream.md) from an internally held AudioStream subresource. An example of this can be found in the source code for `AudioStreamRandomPitch::instantiate_playback`.

----

[bool](class_bool.md) **is_meta_stream**() |const| [🔗](class_audiostream.md)

Returns `true` if the stream is a collection of other streams, `false` otherwise.

----

[bool](class_bool.md) **is_monophonic**() |const| [🔗](class_audiostream.md)

Returns `true` if this audio stream only supports one channel (*monophony*), or `false` if the audio stream supports two or more channels (*polyphony*).
