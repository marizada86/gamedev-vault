---
title: "AudioStreamGeneratorPlayback"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_audiostreamgeneratorplayback.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_audiostreamgeneratorplayback.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_audiostreamgeneratorplayback.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ee5fca74ab2ab66266c5ac556089c305385684ee95599320006a2e25e967663a
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AudioStreamGeneratorPlayback

**Inherits:** [AudioStreamPlaybackResampled](class_audiostreamplaybackresampled.md) **<** [AudioStreamPlayback](class_audiostreamplayback.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Plays back audio generated using [AudioStreamGenerator](class_audiostreamgenerator.md).

## Description

This class is meant to be used with [AudioStreamGenerator](class_audiostreamgenerator.md) to play back the generated audio in real-time.

## Tutorials

- [Audio Generator Demo](https://store.godotengine.org/asset/godot-foundation/audio-generator-demo/)

- [Godot 3.2 will get new audio features](https://godotengine.org/article/godot-32-will-get-new-audio-features)

## Methods

| [bool](class_bool.md) | [can_push_buffer](class_audiostreamgeneratorplayback.md)(amount\: [int](class_int.md)) \|const\| |
| --- | --- |
| \|void\| | [clear_buffer](class_audiostreamgeneratorplayback.md)() |
| [int](class_int.md) | [get_frames_available](class_audiostreamgeneratorplayback.md)() \|const\| |
| [int](class_int.md) | [get_skips](class_audiostreamgeneratorplayback.md)() \|const\| |
| [bool](class_bool.md) | [push_buffer](class_audiostreamgeneratorplayback.md)(frames\: [PackedVector2Array](class_packedvector2array.md)) |
| [bool](class_bool.md) | [push_frame](class_audiostreamgeneratorplayback.md)(frame\: [Vector2](class_vector2.md)) |

----

## Method Descriptions

[bool](class_bool.md) **can_push_buffer**(amount\: [int](class_int.md)) |const| [🔗](class_audiostreamgeneratorplayback.md)

Returns `true` if a buffer of the size `amount` can be pushed to the audio sample data buffer without overflowing it, `false` otherwise.

----

|void| **clear_buffer**() [🔗](class_audiostreamgeneratorplayback.md)

Clears the audio sample data buffer.

----

[int](class_int.md) **get_frames_available**() |const| [🔗](class_audiostreamgeneratorplayback.md)

Returns the number of frames that can be pushed to the audio sample data buffer without overflowing it. If the result is `0`, the buffer is full.

----

[int](class_int.md) **get_skips**() |const| [🔗](class_audiostreamgeneratorplayback.md)

Returns the number of times the playback skipped due to a buffer underrun in the audio sample data. This value is reset at the start of the playback.

----

[bool](class_bool.md) **push_buffer**(frames\: [PackedVector2Array](class_packedvector2array.md)) [🔗](class_audiostreamgeneratorplayback.md)

Pushes several audio data frames to the buffer. This is usually more efficient than [push_frame()](class_audiostreamgeneratorplayback.md) in C# and compiled languages via GDExtension, but [push_buffer()](class_audiostreamgeneratorplayback.md) may be *less* efficient in GDScript.

----

[bool](class_bool.md) **push_frame**(frame\: [Vector2](class_vector2.md)) [🔗](class_audiostreamgeneratorplayback.md)

Pushes a single audio data frame to the buffer. This is usually less efficient than [push_buffer()](class_audiostreamgeneratorplayback.md) in C# and compiled languages via GDExtension, but [push_frame()](class_audiostreamgeneratorplayback.md) may be *more* efficient in GDScript.
