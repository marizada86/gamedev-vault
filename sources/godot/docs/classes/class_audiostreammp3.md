---
title: "AudioStreamMP3"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_audiostreammp3.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_audiostreammp3.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_audiostreammp3.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 395c819e5ae7959f00a9836d6af9f3467be94774d2cedd3d8654c679c60424e1
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AudioStreamMP3

**Inherits:** [AudioStream](class_audiostream.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

MP3 audio stream driver.

## Description

MP3 audio stream driver. See [data](class_audiostreammp3.md) if you want to load an MP3 file at run-time. More info can be found in [ResourceImporterMP3](class_resourceimportermp3.md).

**Note:** This class can optionally support legacy MP1 and MP2 formats, provided that the engine is compiled with the `minimp3_extra_formats=yes` SCons option. These extra formats are not enabled by default.

## Tutorials

- [Audio streams](../tutorials/audio/audio_streams.md)

- [Runtime file loading and saving](../tutorials/io/runtime_file_loading_and_saving.md)

## Properties

| [int](class_int.md) | [bar_beats](class_audiostreammp3.md) | `4` |
| --- | --- | --- |
| [int](class_int.md) | [beat_count](class_audiostreammp3.md) | `0` |
| [float](class_float.md) | [bpm](class_audiostreammp3.md) | `0.0` |
| [PackedByteArray](class_packedbytearray.md) | [data](class_audiostreammp3.md) | `PackedByteArray()` |
| [bool](class_bool.md) | [loop](class_audiostreammp3.md) | `false` |
| [float](class_float.md) | [loop_offset](class_audiostreammp3.md) | `0.0` |

## Methods

| [AudioStreamMP3](class_audiostreammp3.md) | [load_from_buffer](class_audiostreammp3.md)(stream_data\: [PackedByteArray](class_packedbytearray.md)) \|static\| |
| --- | --- |
| [AudioStreamMP3](class_audiostreammp3.md) | [load_from_file](class_audiostreammp3.md)(path\: [String](class_string.md)) \|static\| |

----

## Property Descriptions

[int](class_int.md) **bar_beats** = `4` [🔗](class_audiostreammp3.md)

- |void| **set_bar_beats**(value\: [int](class_int.md))
- [int](class_int.md) **get_bar_beats**()

The number of beats within a single bar in the audio track.

----

[int](class_int.md) **beat_count** = `0` [🔗](class_audiostreammp3.md)

- |void| **set_beat_count**(value\: [int](class_int.md))
- [int](class_int.md) **get_beat_count**()

The length of the audio track, in beats. The actual duration of the audio file might be longer than what is indicated by this property. It defines the end of the audio for looping, [AudioStreamPlaylist](class_audiostreamplaylist.md), and [AudioStreamInteractive](class_audiostreaminteractive.md).

----

[float](class_float.md) **bpm** = `0.0` [🔗](class_audiostreammp3.md)

- |void| **set_bpm**(value\: [float](class_float.md))
- [float](class_float.md) **get_bpm**()

The tempo of the audio track, measured in beats per minute.

----

[PackedByteArray](class_packedbytearray.md) **data** = `PackedByteArray()` [🔗](class_audiostreammp3.md)

- |void| **set_data**(value\: [PackedByteArray](class_packedbytearray.md))
- [PackedByteArray](class_packedbytearray.md) **get_data**()

Contains the audio data in bytes.

You can load a file without having to import it beforehand using the code snippet below. Keep in mind that this snippet loads the whole file into memory and may not be ideal for huge files (hundreds of megabytes or more).

```gdscript
func load_mp3(path):
    var file = FileAccess.open(path, FileAccess.READ)
    var sound = AudioStreamMP3.new()
    sound.data = file.get_buffer(file.get_length())
    return sound
```

```csharp
public AudioStreamMP3 LoadMP3(string path)
{
    using var file = FileAccess.Open(path, FileAccess.ModeFlags.Read);
    var sound = new AudioStreamMP3();
    sound.Data = file.GetBuffer(file.GetLength());
    return sound;
}
```

----

[bool](class_bool.md) **loop** = `false` [🔗](class_audiostreammp3.md)

- |void| **set_loop**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **has_loop**()

If `true`, the stream will play again from the specified [loop_offset](class_audiostreammp3.md) once it reaches the end of the audio track, or once it reaches the end of the last beat according to the amount specified in [beat_count](class_audiostreammp3.md). Useful for ambient sounds and background music.

----

[float](class_float.md) **loop_offset** = `0.0` [🔗](class_audiostreammp3.md)

- |void| **set_loop_offset**(value\: [float](class_float.md))
- [float](class_float.md) **get_loop_offset**()

Time in seconds at which the stream starts after being looped.

----

## Method Descriptions

[AudioStreamMP3](class_audiostreammp3.md) **load_from_buffer**(stream_data\: [PackedByteArray](class_packedbytearray.md)) |static| [🔗](class_audiostreammp3.md)

Creates a new **AudioStreamMP3** instance from the given buffer. The buffer must contain MP3 data.

----

[AudioStreamMP3](class_audiostreammp3.md) **load_from_file**(path\: [String](class_string.md)) |static| [🔗](class_audiostreammp3.md)

Creates a new **AudioStreamMP3** instance from the given file path. The file must be in MP3 format.
