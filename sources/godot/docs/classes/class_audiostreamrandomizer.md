---
title: "AudioStreamRandomizer"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_audiostreamrandomizer.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_audiostreamrandomizer.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_audiostreamrandomizer.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ae1e57877e5341f0357351cded6793059b0485b378b3ca612c366d083107c7bc
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AudioStreamRandomizer

**Inherits:** [AudioStream](class_audiostream.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Wraps a pool of audio streams with pitch and volume shifting.

## Description

Picks a random AudioStream from the pool, depending on the playback mode, and applies random pitch shifting and volume shifting during playback.

## Tutorials

- [Audio streams](../tutorials/audio/audio_streams.md)

## Properties

| [PlaybackMode](class_audiostreamrandomizer.md) | [playback_mode](class_audiostreamrandomizer.md) | `0` |
| --- | --- | --- |
| [float](class_float.md) | [random_pitch](class_audiostreamrandomizer.md) | `1.0` |
| [float](class_float.md) | [random_pitch_semitones](class_audiostreamrandomizer.md) | `0.0` |
| [float](class_float.md) | [random_volume_offset_db](class_audiostreamrandomizer.md) | `0.0` |
| [AudioStream](class_audiostream.md) | [stream_{index}/stream](class_audiostreamrandomizer.md) |  |
| [float](class_float.md) | [stream_{index}/weight](class_audiostreamrandomizer.md) | `1.0` |
| [int](class_int.md) | [streams_count](class_audiostreamrandomizer.md) | `0` |

## Methods

| \|void\| | [add_stream](class_audiostreamrandomizer.md)(index\: [int](class_int.md), stream\: [AudioStream](class_audiostream.md), weight\: [float](class_float.md) = 1.0) |
| --- | --- |
| [AudioStream](class_audiostream.md) | [get_stream](class_audiostreamrandomizer.md)(index\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_stream_probability_weight](class_audiostreamrandomizer.md)(index\: [int](class_int.md)) \|const\| |
| \|void\| | [move_stream](class_audiostreamrandomizer.md)(index_from\: [int](class_int.md), index_to\: [int](class_int.md)) |
| \|void\| | [remove_stream](class_audiostreamrandomizer.md)(index\: [int](class_int.md)) |
| \|void\| | [set_stream](class_audiostreamrandomizer.md)(index\: [int](class_int.md), stream\: [AudioStream](class_audiostream.md)) |
| \|void\| | [set_stream_probability_weight](class_audiostreamrandomizer.md)(index\: [int](class_int.md), weight\: [float](class_float.md)) |

----

## Enumerations

enum **PlaybackMode**: [🔗](class_audiostreamrandomizer.md)

[PlaybackMode](class_audiostreamrandomizer.md) **PLAYBACK_RANDOM_NO_REPEATS** = `0`

Pick a stream at random according to the probability weights chosen for each stream, but avoid playing the same stream twice in a row whenever possible. If only 1 sound is present in the pool, the same sound will always play, effectively allowing repeats to occur.

[PlaybackMode](class_audiostreamrandomizer.md) **PLAYBACK_RANDOM** = `1`

Pick a stream at random according to the probability weights chosen for each stream. If only 1 sound is present in the pool, the same sound will always play.

[PlaybackMode](class_audiostreamrandomizer.md) **PLAYBACK_SEQUENTIAL** = `2`

Play streams in the order they appear in the stream pool. If only 1 sound is present in the pool, the same sound will always play.

----

## Property Descriptions

[PlaybackMode](class_audiostreamrandomizer.md) **playback_mode** = `0` [🔗](class_audiostreamrandomizer.md)

- |void| **set_playback_mode**(value\: [PlaybackMode](class_audiostreamrandomizer.md))
- [PlaybackMode](class_audiostreamrandomizer.md) **get_playback_mode**()

Controls how this AudioStreamRandomizer picks which AudioStream to play next.

----

[float](class_float.md) **random_pitch** = `1.0` [🔗](class_audiostreamrandomizer.md)

- |void| **set_random_pitch**(value\: [float](class_float.md))
- [float](class_float.md) **get_random_pitch**()

The largest possible frequency multiplier of the random pitch variation. Pitch will be randomly chosen within a range of `1.0 / random_pitch` and `random_pitch`. A value of `1.0` means no variation. A value of `2.0` means pitch will be randomized between double and half.

**Note:** Setting this property also sets [random_pitch_semitones](class_audiostreamrandomizer.md).

----

[float](class_float.md) **random_pitch_semitones** = `0.0` [🔗](class_audiostreamrandomizer.md)

- |void| **set_random_pitch_semitones**(value\: [float](class_float.md))
- [float](class_float.md) **get_random_pitch_semitones**()

The largest possible distance, in semitones, of the random pitch variation. A value of `0.0` means no variation.

**Note:** Setting this property also sets [random_pitch](class_audiostreamrandomizer.md).

----

[float](class_float.md) **random_volume_offset_db** = `0.0` [🔗](class_audiostreamrandomizer.md)

- |void| **set_random_volume_offset_db**(value\: [float](class_float.md))
- [float](class_float.md) **get_random_volume_offset_db**()

The intensity of random volume variation. Volume will be increased or decreased by a random value up to `random_volume_offset_db`. A value of `0.0` means no variation. A value of `3.0` means volume will be randomized between `-3.0 dB` and `+3.0 dB`.

----

[AudioStream](class_audiostream.md) **stream_{index}/stream** [🔗](class_audiostreamrandomizer.md)

The [AudioStream](class_audiostream.md) at `index`.

**Note:** `index` is a value in the `0 .. streams_count - 1` range.

----

[float](class_float.md) **stream_{index}/weight** = `1.0` [🔗](class_audiostreamrandomizer.md)

The probability weight of the [AudioStream](class_audiostream.md) at `index`.

**Note:** `index` is a value in the `0 .. streams_count - 1` range.

----

[int](class_int.md) **streams_count** = `0` [🔗](class_audiostreamrandomizer.md)

- |void| **set_streams_count**(value\: [int](class_int.md))
- [int](class_int.md) **get_streams_count**()

The number of streams in the stream pool.

----

## Method Descriptions

|void| **add_stream**(index\: [int](class_int.md), stream\: [AudioStream](class_audiostream.md), weight\: [float](class_float.md) = 1.0) [🔗](class_audiostreamrandomizer.md)

Insert a stream at the specified index. If the index is less than zero, the insertion occurs at the end of the underlying pool.

----

[AudioStream](class_audiostream.md) **get_stream**(index\: [int](class_int.md)) |const| [🔗](class_audiostreamrandomizer.md)

Returns the stream at the specified index.

----

[float](class_float.md) **get_stream_probability_weight**(index\: [int](class_int.md)) |const| [🔗](class_audiostreamrandomizer.md)

Returns the probability weight associated with the stream at the given index.

----

|void| **move_stream**(index_from\: [int](class_int.md), index_to\: [int](class_int.md)) [🔗](class_audiostreamrandomizer.md)

Move a stream from one index to another.

----

|void| **remove_stream**(index\: [int](class_int.md)) [🔗](class_audiostreamrandomizer.md)

Remove the stream at the specified index.

----

|void| **set_stream**(index\: [int](class_int.md), stream\: [AudioStream](class_audiostream.md)) [🔗](class_audiostreamrandomizer.md)

Set the AudioStream at the specified index.

----

|void| **set_stream_probability_weight**(index\: [int](class_int.md), weight\: [float](class_float.md)) [🔗](class_audiostreamrandomizer.md)

Set the probability weight of the stream at the specified index. The higher this value, the more likely that the randomizer will choose this stream during random playback modes.
