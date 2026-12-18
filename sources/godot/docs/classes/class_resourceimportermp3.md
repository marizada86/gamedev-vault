---
title: "ResourceImporterMP3"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_resourceimportermp3.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_resourceimportermp3.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_resourceimportermp3.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: bc3053d76e0e4c2bad398eb2c068707a5ac1ce6dd5ad9f158f8fb52b0147bfc4
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ResourceImporterMP3

**Inherits:** [ResourceImporter](class_resourceimporter.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Imports an MP3 audio file for playback.

## Description

MP3 is a lossy audio format, with worse audio quality compared to [ResourceImporterOggVorbis](class_resourceimporteroggvorbis.md) at a given bitrate.

In most cases, it's recommended to use Ogg Vorbis over MP3. However, if you're using an MP3 sound source with no higher quality source available, then it's recommended to use the MP3 file directly to avoid double lossy compression.

MP3 requires more CPU to decode than [ResourceImporterWAV](class_resourceimporterwav.md). If you need to play a lot of simultaneous sounds, it's recommended to use WAV for those sounds instead, especially if targeting low-end devices.

## Tutorials

- [Importing audio samples](../tutorials/assets_pipeline/importing_audio_samples.md)

## Properties

| [int](class_int.md) | [bar_beats](class_resourceimportermp3.md) | `4` |
| --- | --- | --- |
| [int](class_int.md) | [beat_count](class_resourceimportermp3.md) | `0` |
| [float](class_float.md) | [bpm](class_resourceimportermp3.md) | `0` |
| [bool](class_bool.md) | [loop](class_resourceimportermp3.md) | `false` |
| [float](class_float.md) | [loop_offset](class_resourceimportermp3.md) | `0` |

----

## Property Descriptions

[int](class_int.md) **bar_beats** = `4` [🔗](class_resourceimportermp3.md)

The number of beats within a single bar in the audio track. This is only relevant for music that wishes to make use of interactive music functionality, not sound effects.

A more convenient editor for [bar_beats](class_resourceimportermp3.md) is provided in the **Advanced Import Settings** dialog, as it lets you preview your changes without having to reimport the audio.

----

[int](class_int.md) **beat_count** = `0` [🔗](class_resourceimportermp3.md)

The length of the audio track, in beats. The actual duration of the audio file might be longer than what is indicated by this property. This is only relevant for music that wishes to make use of interactive music functionality, not sound effects.

A more convenient editor for [beat_count](class_resourceimportermp3.md) is provided in the **Advanced Import Settings** dialog, as it lets you preview your changes without having to reimport the audio.

----

[float](class_float.md) **bpm** = `0` [🔗](class_resourceimportermp3.md)

The tempo of the audio track, measured in beats per minute. This should match the BPM measure that was used to compose the track. This is only relevant for music that wishes to make use of interactive music functionality, not sound effects.

A more convenient editor for [bpm](class_resourceimportermp3.md) is provided in the **Advanced Import Settings** dialog, as it lets you preview your changes without having to reimport the audio.

----

[bool](class_bool.md) **loop** = `false` [🔗](class_resourceimportermp3.md)

If enabled, the audio will begin playing either from the beginning or from [loop_offset](class_resourceimportermp3.md), after playback ends by either reaching the end of the audio or reaching the end of the last beat according to the amount specified in [beat_count](class_resourceimportermp3.md).

**Note:** In [AudioStreamPlayer](class_audiostreamplayer.md), the [AudioStreamPlayer.finished](class_audiostreamplayer.md) signal won't be emitted for looping audio when it reaches the end of the audio file, as the audio will keep playing indefinitely.

----

[float](class_float.md) **loop_offset** = `0` [🔗](class_resourceimportermp3.md)

Determines where audio will start to loop after playback reaches the end of the audio. This can be used to only loop a part of the audio file, which is useful for some ambient sounds or music. The value is determined in seconds relative to the beginning of the audio. A value of `0.0` will loop the entire audio file.

Only has an effect if [loop](class_resourceimportermp3.md) is `true`.

A more convenient editor for [loop_offset](class_resourceimportermp3.md) is provided in the **Advanced Import Settings** dialog, as it lets you preview your changes without having to reimport the audio.
