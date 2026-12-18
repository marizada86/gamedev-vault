---
title: "ResourceImporterWAV"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_resourceimporterwav.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_resourceimporterwav.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_resourceimporterwav.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0b79c356a7000f70a9d4df9f2b3c484c04af9eb6d5cce8a586d67b1b15703b6b
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ResourceImporterWAV

**Inherits:** [ResourceImporter](class_resourceimporter.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Imports a WAV audio file for playback.

## Description

WAV is an uncompressed format, which can provide higher quality compared to Ogg Vorbis and MP3. It also has the lowest CPU cost to decode. This means high numbers of WAV sounds can be played at the same time, even on low-end devices.

By default, Godot imports WAV files using the lossy Quite OK Audio compression. You may change this by setting the [compress/mode](class_resourceimporterwav.md) property.

## Tutorials

- [Importing audio samples](../tutorials/assets_pipeline/importing_audio_samples.md)

## Properties

| [int](class_int.md) | [compress/mode](class_resourceimporterwav.md) | `2` |
| --- | --- | --- |
| [int](class_int.md) | [edit/loop_begin](class_resourceimporterwav.md) | `0` |
| [int](class_int.md) | [edit/loop_end](class_resourceimporterwav.md) | `-1` |
| [int](class_int.md) | [edit/loop_mode](class_resourceimporterwav.md) | `0` |
| [bool](class_bool.md) | [edit/normalize](class_resourceimporterwav.md) | `false` |
| [bool](class_bool.md) | [edit/trim](class_resourceimporterwav.md) | `false` |
| [bool](class_bool.md) | [force/8_bit](class_resourceimporterwav.md) | `false` |
| [bool](class_bool.md) | [force/max_rate](class_resourceimporterwav.md) | `false` |
| [float](class_float.md) | [force/max_rate_hz](class_resourceimporterwav.md) | `44100` |
| [bool](class_bool.md) | [force/mono](class_resourceimporterwav.md) | `false` |

----

## Property Descriptions

[int](class_int.md) **compress/mode** = `2` [🔗](class_resourceimporterwav.md)

The compression mode to use on import.

- **PCM (Uncompressed):** Imports audio data without any form of compression, preserving the highest possible quality. It has the lowest CPU cost, but the highest memory usage.

- **IMA ADPCM:** Applies fast, lossy compression during import, noticeably decreasing the quality, but with low CPU cost and memory usage. Does not support seeking and only Forward loop mode is supported.

- **[Quite OK Audio](https://qoaformat.org/):** Also applies lossy compression on import, having a slightly higher CPU cost compared to IMA ADPCM, but much higher quality and the lowest memory usage.

----

[int](class_int.md) **edit/loop_begin** = `0` [🔗](class_resourceimporterwav.md)

The begin loop point to use when [edit/loop_mode](class_resourceimporterwav.md) is **Forward**, **Ping-Pong**, or **Backward**. This is set in samples after the beginning of the audio file.

----

[int](class_int.md) **edit/loop_end** = `-1` [🔗](class_resourceimporterwav.md)

The end loop point to use when [edit/loop_mode](class_resourceimporterwav.md) is **Forward**, **Ping-Pong**, or **Backward**. This is set in samples after the beginning of the audio file. A value of `-1` uses the end of the audio file as the end loop point.

----

[int](class_int.md) **edit/loop_mode** = `0` [🔗](class_resourceimporterwav.md)

Controls how audio should loop.

- **Detect From WAV:** Uses loop information from the WAV metadata.

- **Disabled:** Don't loop audio, even if the metadata indicates the file playback should loop.

- **Forward:** Standard audio looping. Plays the audio forward from the beginning to [edit/loop_end](class_resourceimporterwav.md), then returns to [edit/loop_begin](class_resourceimporterwav.md) and repeats.

- **Ping-Pong:** Plays the audio forward until [edit/loop_end](class_resourceimporterwav.md), then backwards to [edit/loop_begin](class_resourceimporterwav.md), repeating this cycle.

- **Backward:** Plays the audio backwards from [edit/loop_end](class_resourceimporterwav.md) to [edit/loop_begin](class_resourceimporterwav.md), then repeats.

**Note:** In [AudioStreamPlayer](class_audiostreamplayer.md), the [AudioStreamPlayer.finished](class_audiostreamplayer.md) signal won't be emitted for looping audio when it reaches the end of the audio file, as the audio will keep playing indefinitely.

----

[bool](class_bool.md) **edit/normalize** = `false` [🔗](class_resourceimporterwav.md)

If `true`, normalize the audio volume so that its peak volume is equal to 0 dB. When enabled, normalization will make audio sound louder depending on its original peak volume.

----

[bool](class_bool.md) **edit/trim** = `false` [🔗](class_resourceimporterwav.md)

If `true`, automatically trim the beginning and end of the audio if it's lower than -50 dB after normalization (see [edit/normalize](class_resourceimporterwav.md)). This prevents having files with silence at the beginning or end, which increases their size unnecessarily and adds latency to the moment they are played back. A fade-in/fade-out period of 500 samples is also used during trimming to avoid audible pops.

----

[bool](class_bool.md) **force/8_bit** = `false` [🔗](class_resourceimporterwav.md)

If `true`, forces the imported audio to use 8-bit quantization if the source file is 16-bit or higher.

Enabling this is generally not recommended, as 8-bit quantization decreases audio quality significantly. If you need smaller file sizes, consider using Ogg Vorbis or MP3 audio instead.

----

[bool](class_bool.md) **force/max_rate** = `false` [🔗](class_resourceimporterwav.md)

If set to a value greater than `0`, forces the audio's sample rate to be reduced to a value lower than or equal to the value specified in [force/max_rate_hz](class_resourceimporterwav.md).

This can decrease file size noticeably on certain sounds, without impacting quality depending on the actual sound's contents. See [Best practices](../tutorials/assets_pipeline/importing_audio_samples.html#doc-importing-audio-samples-best-practices) for more information.

----

[float](class_float.md) **force/max_rate_hz** = `44100` [🔗](class_resourceimporterwav.md)

The frequency to limit the imported audio sample to (in Hz). Only effective if [force/max_rate](class_resourceimporterwav.md) is `true`.

----

[bool](class_bool.md) **force/mono** = `false` [🔗](class_resourceimporterwav.md)

If `true`, forces the imported audio to be mono if the source file is stereo. This decreases the file size by 50% by merging the two channels into one.
