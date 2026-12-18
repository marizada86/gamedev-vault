---
title: "AudioStreamOggVorbis"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_audiostreamoggvorbis.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_audiostreamoggvorbis.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_audiostreamoggvorbis.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ed0cca17b273596402c4f3a924bec1122ce7a07f9ea2b9f403b55af7404dd445
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AudioStreamOggVorbis

**Inherits:** [AudioStream](class_audiostream.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A class representing an Ogg Vorbis audio stream.

## Description

The AudioStreamOggVorbis class is a specialized [AudioStream](class_audiostream.md) for handling Ogg Vorbis file formats. It offers functionality for loading and playing back Ogg Vorbis files, as well as managing looping and other playback properties. More info can be found in [ResourceImporterOggVorbis](class_resourceimporteroggvorbis.md).

This class is part of the audio stream system, which also supports WAV files through the [AudioStreamWAV](class_audiostreamwav.md) class, and MP3 files through the [AudioStreamMP3](class_audiostreammp3.md) class.

## Tutorials

- [Audio streams](../tutorials/audio/audio_streams.md)

- [Runtime file loading and saving](../tutorials/io/runtime_file_loading_and_saving.md)

## Properties

| [int](class_int.md) | [bar_beats](class_audiostreamoggvorbis.md) | `4` |
| --- | --- | --- |
| [int](class_int.md) | [beat_count](class_audiostreamoggvorbis.md) | `0` |
| [float](class_float.md) | [bpm](class_audiostreamoggvorbis.md) | `0.0` |
| [bool](class_bool.md) | [loop](class_audiostreamoggvorbis.md) | `false` |
| [float](class_float.md) | [loop_offset](class_audiostreamoggvorbis.md) | `0.0` |
| [OggPacketSequence](class_oggpacketsequence.md) | [packet_sequence](class_audiostreamoggvorbis.md) |  |
| [Dictionary](class_dictionary.md) | [tags](class_audiostreamoggvorbis.md) | `{}` |

## Methods

| [AudioStreamOggVorbis](class_audiostreamoggvorbis.md) | [load_from_buffer](class_audiostreamoggvorbis.md)(stream_data\: [PackedByteArray](class_packedbytearray.md)) \|static\| |
| --- | --- |
| [AudioStreamOggVorbis](class_audiostreamoggvorbis.md) | [load_from_file](class_audiostreamoggvorbis.md)(path\: [String](class_string.md)) \|static\| |

----

## Property Descriptions

[int](class_int.md) **bar_beats** = `4` [🔗](class_audiostreamoggvorbis.md)

- |void| **set_bar_beats**(value\: [int](class_int.md))
- [int](class_int.md) **get_bar_beats**()

The number of beats within a single bar in the audio track.

----

[int](class_int.md) **beat_count** = `0` [🔗](class_audiostreamoggvorbis.md)

- |void| **set_beat_count**(value\: [int](class_int.md))
- [int](class_int.md) **get_beat_count**()

The length of the audio track, in beats. The actual duration of the audio file might be longer than what is indicated by this property. It defines the end of the audio for looping, [AudioStreamPlaylist](class_audiostreamplaylist.md), and [AudioStreamInteractive](class_audiostreaminteractive.md).

----

[float](class_float.md) **bpm** = `0.0` [🔗](class_audiostreamoggvorbis.md)

- |void| **set_bpm**(value\: [float](class_float.md))
- [float](class_float.md) **get_bpm**()

The tempo of the audio track, measured in beats per minute.

----

[bool](class_bool.md) **loop** = `false` [🔗](class_audiostreamoggvorbis.md)

- |void| **set_loop**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **has_loop**()

If `true`, the stream will play again from the specified [loop_offset](class_audiostreamoggvorbis.md) once it reaches the end of the audio track, or once it reaches the end of the last beat according to the amount specified in [beat_count](class_audiostreamoggvorbis.md). Useful for ambient sounds and background music.

----

[float](class_float.md) **loop_offset** = `0.0` [🔗](class_audiostreamoggvorbis.md)

- |void| **set_loop_offset**(value\: [float](class_float.md))
- [float](class_float.md) **get_loop_offset**()

Time in seconds at which the stream starts after being looped.

----

[OggPacketSequence](class_oggpacketsequence.md) **packet_sequence** [🔗](class_audiostreamoggvorbis.md)

- |void| **set_packet_sequence**(value\: [OggPacketSequence](class_oggpacketsequence.md))
- [OggPacketSequence](class_oggpacketsequence.md) **get_packet_sequence**()

Contains the raw Ogg data for this stream.

----

[Dictionary](class_dictionary.md) **tags** = `{}` [🔗](class_audiostreamoggvorbis.md)

- |void| **set_tags**(value\: [Dictionary](class_dictionary.md))
- [Dictionary](class_dictionary.md) **get_tags**()

Contains user-defined tags if found in the Ogg Vorbis data.

Commonly used tags include `title`, `artist`, `album`, `tracknumber`, and `date` (`date` does not have a standard date format).

**Note:** No tag is *guaranteed* to be present in every file, so make sure to account for the keys not always existing.

----

## Method Descriptions

[AudioStreamOggVorbis](class_audiostreamoggvorbis.md) **load_from_buffer**(stream_data\: [PackedByteArray](class_packedbytearray.md)) |static| [🔗](class_audiostreamoggvorbis.md)

Creates a new **AudioStreamOggVorbis** instance from the given buffer. The buffer must contain Ogg Vorbis data.

----

[AudioStreamOggVorbis](class_audiostreamoggvorbis.md) **load_from_file**(path\: [String](class_string.md)) |static| [🔗](class_audiostreamoggvorbis.md)

Creates a new **AudioStreamOggVorbis** instance from the given file path. The file must be in Ogg Vorbis format.
