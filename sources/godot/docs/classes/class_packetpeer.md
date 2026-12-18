---
title: "PacketPeer"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_packetpeer.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_packetpeer.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_packetpeer.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1735ae521803b190cf600d8770e38cede6853fb7ce7bef3f16f25fc3f97d5fc8
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PacketPeer

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [ENetPacketPeer](class_enetpacketpeer.md), [MultiplayerPeer](class_multiplayerpeer.md), [PacketPeerDTLS](class_packetpeerdtls.md), [PacketPeerExtension](class_packetpeerextension.md), [PacketPeerStream](class_packetpeerstream.md), [PacketPeerUDP](class_packetpeerudp.md), [WebRTCDataChannel](class_webrtcdatachannel.md), [WebSocketPeer](class_websocketpeer.md)

Abstraction and base class for packet-based protocols.

## Description

PacketPeer is an abstraction and base class for packet-based protocols (such as UDP). It provides an API for sending and receiving packets both as raw data or variables. This makes it easy to transfer data over a protocol, without having to encode data as low-level bytes or having to worry about network ordering.

**Note:** When exporting to Android, make sure to enable the `INTERNET` permission in the Android export preset before exporting the project or using remote deploy. Otherwise, network communication of any kind will be blocked by Android.

## Properties

| [int](class_int.md) | [encode_buffer_max_size](class_packetpeer.md) | `8388608` |
| --- | --- | --- |

## Methods

| [int](class_int.md) | [get_available_packet_count](class_packetpeer.md)() \|const\| |
| --- | --- |
| [PackedByteArray](class_packedbytearray.md) | [get_packet](class_packetpeer.md)() |
| [Error](class_@globalscope.md) | [get_packet_error](class_packetpeer.md)() \|const\| |
| [Variant](class_variant.md) | [get_var](class_packetpeer.md)(allow_objects\: [bool](class_bool.md) = false) |
| [Error](class_@globalscope.md) | [put_packet](class_packetpeer.md)(buffer\: [PackedByteArray](class_packedbytearray.md)) |
| [Error](class_@globalscope.md) | [put_var](class_packetpeer.md)(var\: [Variant](class_variant.md), full_objects\: [bool](class_bool.md) = false) |

----

## Property Descriptions

[int](class_int.md) **encode_buffer_max_size** = `8388608` [🔗](class_packetpeer.md)

- |void| **set_encode_buffer_max_size**(value\: [int](class_int.md))
- [int](class_int.md) **get_encode_buffer_max_size**()

Maximum buffer size allowed when encoding [Variant](class_variant.md)s. Raise this value to support heavier memory allocations.

The [put_var()](class_packetpeer.md) method allocates memory on the stack, and the buffer used will grow automatically to the closest power of two to match the size of the [Variant](class_variant.md). If the [Variant](class_variant.md) is bigger than [encode_buffer_max_size](class_packetpeer.md), the method will error out with [@GlobalScope.ERR_OUT_OF_MEMORY](class_@globalscope.md).

----

## Method Descriptions

[int](class_int.md) **get_available_packet_count**() |const| [🔗](class_packetpeer.md)

Returns the number of packets currently available in the ring-buffer.

----

[PackedByteArray](class_packedbytearray.md) **get_packet**() [🔗](class_packetpeer.md)

Gets a raw packet.

----

[Error](class_@globalscope.md) **get_packet_error**() |const| [🔗](class_packetpeer.md)

Returns the error state of the last packet received (via [get_packet()](class_packetpeer.md) and [get_var()](class_packetpeer.md)).

----

[Variant](class_variant.md) **get_var**(allow_objects\: [bool](class_bool.md) = false) [🔗](class_packetpeer.md)

Gets a Variant. If `allow_objects` is `true`, decoding objects is allowed.

Internally, this uses the same decoding mechanism as the [@GlobalScope.bytes_to_var()](class_@globalscope.md) method.

**Warning:** Deserialized objects can contain code which gets executed. Do not use this option if the serialized object comes from untrusted sources to avoid potential security threats such as remote code execution.

----

[Error](class_@globalscope.md) **put_packet**(buffer\: [PackedByteArray](class_packedbytearray.md)) [🔗](class_packetpeer.md)

Sends a raw packet.

----

[Error](class_@globalscope.md) **put_var**(var\: [Variant](class_variant.md), full_objects\: [bool](class_bool.md) = false) [🔗](class_packetpeer.md)

Sends a [Variant](class_variant.md) as a packet. If `full_objects` is `true`, encoding objects is allowed (and can potentially include code).

Internally, this uses the same encoding mechanism as the [@GlobalScope.var_to_bytes()](class_@globalscope.md) method.
