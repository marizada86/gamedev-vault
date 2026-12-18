---
title: "AudioStreamWAV"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_audiostreamwav.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_audiostreamwav.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_audiostreamwav.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 333a5f863a994fe486c6bf13bbac02c8ae400def23a433653322e35e06f905e8
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AudioStreamWAV

**Inherits:** [AudioStream](class_audiostream.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Stores audio data loaded from WAV files.

## Description

AudioStreamWAV stores sound samples loaded from WAV files. To play the stored sound, use an [AudioStreamPlayer](class_audiostreamplayer.md) (for non-positional audio) or [AudioStreamPlayer2D](class_audiostreamplayer2d.md)/[AudioStreamPlayer3D](class_audiostreamplayer3d.md) (for positional audio). The sound can be looped.

This class can also be used to store dynamically-generated PCM audio data. See also [AudioStreamGenerator](class_audiostreamgenerator.md) for procedural audio generation.

## Tutorials

- [Audio streams](../tutorials/audio/audio_streams.md)

- [Runtime file loading and saving](../tutorials/io/runtime_file_loading_and_saving.md)

## Properties

| [PackedByteArray](class_packedbytearray.md) | [data](class_audiostreamwav.md) | `PackedByteArray()` |
| --- | --- | --- |
| [Format](class_audiostreamwav.md) | [format](class_audiostreamwav.md) | `0` |
| [int](class_int.md) | [loop_begin](class_audiostreamwav.md) | `0` |
| [int](class_int.md) | [loop_end](class_audiostreamwav.md) | `0` |
| [LoopMode](class_audiostreamwav.md) | [loop_mode](class_audiostreamwav.md) | `0` |
| [int](class_int.md) | [mix_rate](class_audiostreamwav.md) | `44100` |
| [bool](class_bool.md) | [stereo](class_audiostreamwav.md) | `false` |
| [Dictionary](class_dictionary.md) | [tags](class_audiostreamwav.md) | `{}` |

## Methods

| [AudioStreamWAV](class_audiostreamwav.md) | [load_from_buffer](class_audiostreamwav.md)(stream_data\: [PackedByteArray](class_packedbytearray.md), options\: [Dictionary](class_dictionary.md) = {}) \|static\| |
| --- | --- |
| [AudioStreamWAV](class_audiostreamwav.md) | [load_from_file](class_audiostreamwav.md)(path\: [String](class_string.md), options\: [Dictionary](class_dictionary.md) = {}) \|static\| |
| [Error](class_@globalscope.md) | [save_to_wav](class_audiostreamwav.md)(path\: [String](class_string.md)) |

----

## Enumerations

enum **Format**: [🔗](class_audiostreamwav.md)

[Format](class_audiostreamwav.md) **FORMAT_8_BITS** = `0`

8-bit PCM audio codec.

[Format](class_audiostreamwav.md) **FORMAT_16_BITS** = `1`

16-bit PCM audio codec.

[Format](class_audiostreamwav.md) **FORMAT_IMA_ADPCM** = `2`

Audio is lossily compressed as IMA ADPCM.

[Format](class_audiostreamwav.md) **FORMAT_QOA** = `3`

Audio is lossily compressed as [Quite OK Audio](https://qoaformat.org/).

----

enum **LoopMode**: [🔗](class_audiostreamwav.md)

[LoopMode](class_audiostreamwav.md) **LOOP_DISABLED** = `0`

Audio does not loop.

[LoopMode](class_audiostreamwav.md) **LOOP_FORWARD** = `1`

Audio loops the data between [loop_begin](class_audiostreamwav.md) and [loop_end](class_audiostreamwav.md), playing forward only.

[LoopMode](class_audiostreamwav.md) **LOOP_PINGPONG** = `2`

Audio loops the data between [loop_begin](class_audiostreamwav.md) and [loop_end](class_audiostreamwav.md), playing back and forth.

[LoopMode](class_audiostreamwav.md) **LOOP_BACKWARD** = `3`

Audio loops the data between [loop_begin](class_audiostreamwav.md) and [loop_end](class_audiostreamwav.md), playing backward only.

----

## Property Descriptions

[PackedByteArray](class_packedbytearray.md) **data** = `PackedByteArray()` [🔗](class_audiostreamwav.md)

- |void| **set_data**(value\: [PackedByteArray](class_packedbytearray.md))
- [PackedByteArray](class_packedbytearray.md) **get_data**()

Contains the audio data in bytes.

**Note:** If [format](class_audiostreamwav.md) is set to [FORMAT_8_BITS](class_audiostreamwav.md), this property expects signed 8-bit PCM data. To convert from unsigned 8-bit PCM, subtract 128 from each byte.

**Note:** If [format](class_audiostreamwav.md) is set to [FORMAT_QOA](class_audiostreamwav.md), this property expects data from a full QOA file.

----

[Format](class_audiostreamwav.md) **format** = `0` [🔗](class_audiostreamwav.md)

- |void| **set_format**(value\: [Format](class_audiostreamwav.md))
- [Format](class_audiostreamwav.md) **get_format**()

Audio format.

----

[int](class_int.md) **loop_begin** = `0` [🔗](class_audiostreamwav.md)

- |void| **set_loop_begin**(value\: [int](class_int.md))
- [int](class_int.md) **get_loop_begin**()

The loop start point (in number of samples, relative to the beginning of the stream).

----

[int](class_int.md) **loop_end** = `0` [🔗](class_audiostreamwav.md)

- |void| **set_loop_end**(value\: [int](class_int.md))
- [int](class_int.md) **get_loop_end**()

The loop end point (in number of samples, relative to the beginning of the stream).

----

[LoopMode](class_audiostreamwav.md) **loop_mode** = `0` [🔗](class_audiostreamwav.md)

- |void| **set_loop_mode**(value\: [LoopMode](class_audiostreamwav.md))
- [LoopMode](class_audiostreamwav.md) **get_loop_mode**()

The loop mode.

----

[int](class_int.md) **mix_rate** = `44100` [🔗](class_audiostreamwav.md)

- |void| **set_mix_rate**(value\: [int](class_int.md))
- [int](class_int.md) **get_mix_rate**()

The sample rate for mixing this audio. Higher values require more storage space, but result in better quality.

In games, common sample rates in use are `11025`, `16000`, `22050`, `32000`, `44100`, and `48000`.

According to the [Nyquist-Shannon sampling theorem](https://en.wikipedia.org/wiki/Nyquist%E2%80%93Shannon_sampling_theorem), there is no quality difference to human hearing when going past 40,000 Hz (since most humans can only hear up to ~20,000 Hz, often less). If you are using lower-pitched sounds such as voices, lower sample rates such as `32000` or `22050` may be usable with no loss in quality.

----

[bool](class_bool.md) **stereo** = `false` [🔗](class_audiostreamwav.md)

- |void| **set_stereo**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_stereo**()

If `true`, audio is stereo.

----

[Dictionary](class_dictionary.md) **tags** = `{}` [🔗](class_audiostreamwav.md)

- |void| **set_tags**(value\: [Dictionary](class_dictionary.md))
- [Dictionary](class_dictionary.md) **get_tags**()

Contains user-defined tags if found in the WAV data.

Commonly used tags include `title`, `artist`, `album`, `tracknumber`, and `date` (`date` does not have a standard date format).

**Note:** No tag is *guaranteed* to be present in every file, so make sure to account for the keys not always existing.

**Note:** Only WAV files using a `LIST` chunk with an identifier of `INFO` to encode the tags are currently supported.

----

## Method Descriptions

[AudioStreamWAV](class_audiostreamwav.md) **load_from_buffer**(stream_data\: [PackedByteArray](class_packedbytearray.md), options\: [Dictionary](class_dictionary.md) = {}) |static| [🔗](class_audiostreamwav.md)

Creates a new **AudioStreamWAV** instance from the given buffer. The buffer must contain WAV data.

The keys and values of `options` match the properties of [ResourceImporterWAV](class_resourceimporterwav.md). The usage of `options` is identical to [load_from_file()](class_audiostreamwav.md).

----

[AudioStreamWAV](class_audiostreamwav.md) **load_from_file**(path\: [String](class_string.md), options\: [Dictionary](class_dictionary.md) = {}) |static| [🔗](class_audiostreamwav.md)

Creates a new **AudioStreamWAV** instance from the given file path. The file must be in WAV format.

The keys and values of `options` match the properties of [ResourceImporterWAV](class_resourceimporterwav.md).

**Example:** Load the first file dropped as a WAV and play it:

```
@onready var audio_player = $AudioStreamPlayer

func _ready():
    get_window().files_dropped.connect(_on_files_dropped)

func _on_files_dropped(files):
    if files[0].get_extension() == "wav":
        audio_player.stream = AudioStreamWAV.load_from_file(files[0], {
                "force/max_rate": true,
                "force/max_rate_hz": 11025
            })
        audio_player.play()
```

----

[Error](class_@globalscope.md) **save_to_wav**(path\: [String](class_string.md)) [🔗](class_audiostreamwav.md)

Saves the AudioStreamWAV as a WAV file to `path`. Samples with IMA ADPCM or Quite OK Audio formats can't be saved.

**Note:** A `.wav` extension is automatically appended to `path` if it is missing.
