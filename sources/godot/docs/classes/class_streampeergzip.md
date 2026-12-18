---
title: "StreamPeerGZIP"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_streampeergzip.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_streampeergzip.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_streampeergzip.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d2d70a82ed23fb2643f5682ce0b9dae5c25e2c6f72be699772eece55fb6c8241
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# StreamPeerGZIP

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [StreamPeer](class_streampeer.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A stream peer that handles GZIP and deflate compression/decompression.

## Description

This class allows to compress or decompress data using GZIP/deflate in a streaming fashion. This is particularly useful when compressing or decompressing files that have to be sent through the network without needing to allocate them all in memory.

After starting the stream via [start_compression()](class_streampeergzip.md) (or [start_decompression()](class_streampeergzip.md)), calling [StreamPeer.put_partial_data()](class_streampeer.md) on this stream will compress (or decompress) the data, writing it to the internal buffer. Calling [StreamPeer.get_available_bytes()](class_streampeer.md) will return the pending bytes in the internal buffer, and [StreamPeer.get_partial_data()](class_streampeer.md) will retrieve the compressed (or decompressed) bytes from it. When the stream is over, you must call [finish()](class_streampeergzip.md) to ensure the internal buffer is properly flushed (make sure to call [StreamPeer.get_available_bytes()](class_streampeer.md) on last time to check if more data needs to be read after that).

## Methods

| \|void\| | [clear](class_streampeergzip.md)() |
| --- | --- |
| [Error](class_@globalscope.md) | [finish](class_streampeergzip.md)() |
| [Error](class_@globalscope.md) | [start_compression](class_streampeergzip.md)(use_deflate\: [bool](class_bool.md) = false, buffer_size\: [int](class_int.md) = 65535) |
| [Error](class_@globalscope.md) | [start_decompression](class_streampeergzip.md)(use_deflate\: [bool](class_bool.md) = false, buffer_size\: [int](class_int.md) = 65535) |

----

## Method Descriptions

|void| **clear**() [🔗](class_streampeergzip.md)

Clears this stream, resetting the internal state.

----

[Error](class_@globalscope.md) **finish**() [🔗](class_streampeergzip.md)

Finalizes the stream, compressing any buffered chunk left.

You must call it only when you are compressing.

----

[Error](class_@globalscope.md) **start_compression**(use_deflate\: [bool](class_bool.md) = false, buffer_size\: [int](class_int.md) = 65535) [🔗](class_streampeergzip.md)

Start the stream in compression mode with the given `buffer_size`, if `use_deflate` is `true` uses deflate instead of GZIP.

----

[Error](class_@globalscope.md) **start_decompression**(use_deflate\: [bool](class_bool.md) = false, buffer_size\: [int](class_int.md) = 65535) [🔗](class_streampeergzip.md)

Start the stream in decompression mode with the given `buffer_size`, if `use_deflate` is `true` uses deflate instead of GZIP.
