---
title: "AudioStreamPlaylist"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_audiostreamplaylist.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_audiostreamplaylist.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_audiostreamplaylist.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6c83bb0defc8a95ac5ae5621ba5488ad42d572a694f28fe5789758222c1f859e
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AudioStreamPlaylist

**Inherits:** [AudioStream](class_audiostream.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

[AudioStream](class_audiostream.md) that includes sub-streams and plays them back like a playlist.

## Description

An audio stream that can play back sub-streams in sequence. Streams can be added to the Playlist with [set_list_stream()](class_audiostreamplaylist.md), and shuffled with [shuffle](class_audiostreamplaylist.md).

## Tutorials

- [Audio streams](../tutorials/audio/audio_streams.md)

## Properties

| [float](class_float.md) | [fade_time](class_audiostreamplaylist.md) | `0.3` |
| --- | --- | --- |
| [bool](class_bool.md) | [loop](class_audiostreamplaylist.md) | `true` |
| [bool](class_bool.md) | [shuffle](class_audiostreamplaylist.md) | `false` |
| [int](class_int.md) | [stream_count](class_audiostreamplaylist.md) | `0` |

## Methods

| [float](class_float.md) | [get_bpm](class_audiostreamplaylist.md)() \|const\| |
| --- | --- |
| [AudioStream](class_audiostream.md) | [get_list_stream](class_audiostreamplaylist.md)(stream_index\: [int](class_int.md)) \|const\| |
| \|void\| | [set_list_stream](class_audiostreamplaylist.md)(stream_index\: [int](class_int.md), audio_stream\: [AudioStream](class_audiostream.md)) |

----

## Constants

**MAX_STREAMS** = `64` [🔗](class_audiostreamplaylist.md)

Maximum amount of streams supported in the playlist.

----

## Property Descriptions

[float](class_float.md) **fade_time** = `0.3` [🔗](class_audiostreamplaylist.md)

- |void| **set_fade_time**(value\: [float](class_float.md))
- [float](class_float.md) **get_fade_time**()

Fade time used when a stream ends, when going to the next one. Streams are expected to have an extra bit of audio after the end to help with fading.

----

[bool](class_bool.md) **loop** = `true` [🔗](class_audiostreamplaylist.md)

- |void| **set_loop**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **has_loop**()

If `true`, the playlist will loop, otherwise the playlist will end when the last stream is finished.

----

[bool](class_bool.md) **shuffle** = `false` [🔗](class_audiostreamplaylist.md)

- |void| **set_shuffle**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_shuffle**()

If `true`, the playlist will shuffle each time playback starts and each time it loops.

----

[int](class_int.md) **stream_count** = `0` [🔗](class_audiostreamplaylist.md)

- |void| **set_stream_count**(value\: [int](class_int.md))
- [int](class_int.md) **get_stream_count**()

Amount of streams in the playlist.

----

## Method Descriptions

[float](class_float.md) **get_bpm**() |const| [🔗](class_audiostreamplaylist.md)

Returns the BPM of the playlist, which can vary depending on the clip being played.

----

[AudioStream](class_audiostream.md) **get_list_stream**(stream_index\: [int](class_int.md)) |const| [🔗](class_audiostreamplaylist.md)

Returns the stream at playback position index.

----

|void| **set_list_stream**(stream_index\: [int](class_int.md), audio_stream\: [AudioStream](class_audiostream.md)) [🔗](class_audiostreamplaylist.md)

Sets the stream at playback position index.
