---
title: "PacketPeerStream"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_packetpeerstream.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_packetpeerstream.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_packetpeerstream.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5f1848d0e4ba811270b24e4c6358bb03dce43354a6974582be47cf7098a5ae81
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PacketPeerStream

**Inherits:** [PacketPeer](class_packetpeer.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Wrapper to use a PacketPeer over a StreamPeer.

## Description

PacketStreamPeer provides a wrapper for working using packets over a stream. This allows for using packet based code with StreamPeers. PacketPeerStream implements a custom protocol over the StreamPeer, so the user should not read or write to the wrapped StreamPeer directly.

**Note:** When exporting to Android, make sure to enable the `INTERNET` permission in the Android export preset before exporting the project or using remote deploy. Otherwise, network communication of any kind will be blocked by Android.

## Properties

| [int](class_int.md) | [input_buffer_max_size](class_packetpeerstream.md) | `65532` |
| --- | --- | --- |
| [int](class_int.md) | [output_buffer_max_size](class_packetpeerstream.md) | `65532` |
| [StreamPeer](class_streampeer.md) | [stream_peer](class_packetpeerstream.md) |  |

----

## Property Descriptions

[int](class_int.md) **input_buffer_max_size** = `65532` [🔗](class_packetpeerstream.md)

- |void| **set_input_buffer_max_size**(value\: [int](class_int.md))
- [int](class_int.md) **get_input_buffer_max_size**()

contribute

There is currently no description for this property. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[int](class_int.md) **output_buffer_max_size** = `65532` [🔗](class_packetpeerstream.md)

- |void| **set_output_buffer_max_size**(value\: [int](class_int.md))
- [int](class_int.md) **get_output_buffer_max_size**()

contribute

There is currently no description for this property. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[StreamPeer](class_streampeer.md) **stream_peer** [🔗](class_packetpeerstream.md)

- |void| **set_stream_peer**(value\: [StreamPeer](class_streampeer.md))
- [StreamPeer](class_streampeer.md) **get_stream_peer**()

The wrapped [StreamPeer](class_streampeer.md) object.
