---
title: "AudioStreamPlaybackResampled"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_audiostreamplaybackresampled.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_audiostreamplaybackresampled.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_audiostreamplaybackresampled.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0e1058277da93a4c412ae147428a4afacbde466591d0b469cf1d0a58090188a2
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AudioStreamPlaybackResampled

**Inherits:** [AudioStreamPlayback](class_audiostreamplayback.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [AudioStreamGeneratorPlayback](class_audiostreamgeneratorplayback.md), [AudioStreamPlaybackOggVorbis](class_audiostreamplaybackoggvorbis.md)

Playback class used for resampled [AudioStream](class_audiostream.md)s.

## Description

Playback class used to mix an [AudioStream](class_audiostream.md)'s audio samples to [AudioServer.get_mix_rate()](class_audioserver.md) using cubic interpolation.

## Methods

| [float](class_float.md) | [_get_stream_sampling_rate](class_audiostreamplaybackresampled.md)() \|virtual\| \|required\| \|const\| |
| --- | --- |
| [int](class_int.md) | [_mix_resampled](class_audiostreamplaybackresampled.md)(dst_buffer\: `AudioFrame*`, frame_count\: [int](class_int.md)) \|virtual\| \|required\| |
| \|void\| | [begin_resample](class_audiostreamplaybackresampled.md)() |

----

## Method Descriptions

[float](class_float.md) **_get_stream_sampling_rate**() |virtual| |required| |const| [🔗](class_audiostreamplaybackresampled.md)

Returns an [AudioStream](class_audiostream.md)'s sample rate, in Hz. Used to perform resampling.

----

[int](class_int.md) **_mix_resampled**(dst_buffer\: `AudioFrame*`, frame_count\: [int](class_int.md)) |virtual| |required| [🔗](class_audiostreamplaybackresampled.md)

Called by [begin_resample()](class_audiostreamplaybackresampled.md) to mix an [AudioStream](class_audiostream.md) to [AudioServer.get_mix_rate()](class_audioserver.md). Uses [_get_stream_sampling_rate()](class_audiostreamplaybackresampled.md) as the source sample rate. Returns the number of mixed frames.

----

|void| **begin_resample**() [🔗](class_audiostreamplaybackresampled.md)

Called when an [AudioStream](class_audiostream.md) is played. Clears the cubic interpolation history and starts mixing by calling [_mix_resampled()](class_audiostreamplaybackresampled.md).
