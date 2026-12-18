---
title: "StreamPeerBuffer"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_streampeerbuffer.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_streampeerbuffer.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_streampeerbuffer.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: eb816f15c5b218b130ad8a2ead84e2fa4c3fc5f173f236b485d74da9b1dd5868
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# StreamPeerBuffer

**Inherits:** [StreamPeer](class_streampeer.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A stream peer used to handle binary data streams.

## Description

A data buffer stream peer that uses a byte array as the stream. This object can be used to handle binary data from network sessions. To handle binary data stored in files, [FileAccess](class_fileaccess.md) can be used directly.

A **StreamPeerBuffer** object keeps an internal cursor which is the offset in bytes to the start of the buffer. Get and put operations are performed at the cursor position and will move the cursor accordingly.

## Properties

| [PackedByteArray](class_packedbytearray.md) | [data_array](class_streampeerbuffer.md) | `PackedByteArray()` |
| --- | --- | --- |

## Methods

| \|void\| | [clear](class_streampeerbuffer.md)() |
| --- | --- |
| [StreamPeerBuffer](class_streampeerbuffer.md) | [duplicate](class_streampeerbuffer.md)() \|const\| |
| [int](class_int.md) | [get_position](class_streampeerbuffer.md)() \|const\| |
| [int](class_int.md) | [get_size](class_streampeerbuffer.md)() \|const\| |
| \|void\| | [resize](class_streampeerbuffer.md)(size\: [int](class_int.md)) |
| \|void\| | [seek](class_streampeerbuffer.md)(position\: [int](class_int.md)) |

----

## Property Descriptions

[PackedByteArray](class_packedbytearray.md) **data_array** = `PackedByteArray()` [🔗](class_streampeerbuffer.md)

- |void| **set_data_array**(value\: [PackedByteArray](class_packedbytearray.md))
- [PackedByteArray](class_packedbytearray.md) **get_data_array**()

The underlying data buffer. Setting this value resets the cursor.

----

## Method Descriptions

|void| **clear**() [🔗](class_streampeerbuffer.md)

Clears the [data_array](class_streampeerbuffer.md) and resets the cursor.

----

[StreamPeerBuffer](class_streampeerbuffer.md) **duplicate**() |const| [🔗](class_streampeerbuffer.md)

Returns a new **StreamPeerBuffer** with the same [data_array](class_streampeerbuffer.md) content.

----

[int](class_int.md) **get_position**() |const| [🔗](class_streampeerbuffer.md)

Returns the current cursor position.

----

[int](class_int.md) **get_size**() |const| [🔗](class_streampeerbuffer.md)

Returns the size of [data_array](class_streampeerbuffer.md).

----

|void| **resize**(size\: [int](class_int.md)) [🔗](class_streampeerbuffer.md)

Resizes the [data_array](class_streampeerbuffer.md). This *doesn't* update the cursor.

----

|void| **seek**(position\: [int](class_int.md)) [🔗](class_streampeerbuffer.md)

Moves the cursor to the specified position. `position` must be a valid index of [data_array](class_streampeerbuffer.md).
