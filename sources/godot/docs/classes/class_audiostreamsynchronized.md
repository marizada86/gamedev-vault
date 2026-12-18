---
title: "AudioStreamSynchronized"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_audiostreamsynchronized.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_audiostreamsynchronized.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_audiostreamsynchronized.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c7ee5acf9f466488f0b3f57f249cd30ff071e2d1b3d8c2d791a307469e899080
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AudioStreamSynchronized

**Inherits:** [AudioStream](class_audiostream.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Stream that can be fitted with sub-streams, which will be played in-sync.

## Description

This is a stream that can be fitted with sub-streams, which will be played in-sync. The streams begin at exactly the same time when play is pressed, and will end when the last of them ends. If one of the sub-streams loops, then playback will continue.

## Tutorials

- [Audio streams](../tutorials/audio/audio_streams.md)

## Properties

| [int](class_int.md) | [stream_count](class_audiostreamsynchronized.md) | `0` |
| --- | --- | --- |

## Methods

| [AudioStream](class_audiostream.md) | [get_sync_stream](class_audiostreamsynchronized.md)(stream_index\: [int](class_int.md)) \|const\| |
| --- | --- |
| [float](class_float.md) | [get_sync_stream_volume](class_audiostreamsynchronized.md)(stream_index\: [int](class_int.md)) \|const\| |
| \|void\| | [set_sync_stream](class_audiostreamsynchronized.md)(stream_index\: [int](class_int.md), audio_stream\: [AudioStream](class_audiostream.md)) |
| \|void\| | [set_sync_stream_volume](class_audiostreamsynchronized.md)(stream_index\: [int](class_int.md), volume_db\: [float](class_float.md)) |

----

## Constants

**MAX_STREAMS** = `32` [🔗](class_audiostreamsynchronized.md)

Maximum amount of streams that can be synchronized.

----

## Property Descriptions

[int](class_int.md) **stream_count** = `0` [🔗](class_audiostreamsynchronized.md)

- |void| **set_stream_count**(value\: [int](class_int.md))
- [int](class_int.md) **get_stream_count**()

Set the total amount of streams that will be played back synchronized.

----

## Method Descriptions

[AudioStream](class_audiostream.md) **get_sync_stream**(stream_index\: [int](class_int.md)) |const| [🔗](class_audiostreamsynchronized.md)

Get one of the synchronized streams, by index.

----

[float](class_float.md) **get_sync_stream_volume**(stream_index\: [int](class_int.md)) |const| [🔗](class_audiostreamsynchronized.md)

Get the volume of one of the synchronized streams, by index.

----

|void| **set_sync_stream**(stream_index\: [int](class_int.md), audio_stream\: [AudioStream](class_audiostream.md)) [🔗](class_audiostreamsynchronized.md)

Set one of the synchronized streams, by index.

----

|void| **set_sync_stream_volume**(stream_index\: [int](class_int.md), volume_db\: [float](class_float.md)) [🔗](class_audiostreamsynchronized.md)

Set the volume of one of the synchronized streams, by index.
