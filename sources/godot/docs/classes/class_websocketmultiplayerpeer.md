---
title: "WebSocketMultiplayerPeer"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_websocketmultiplayerpeer.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_websocketmultiplayerpeer.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_websocketmultiplayerpeer.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 41fe0b845761df9c803e4585f72ee04c6ae2b1333997604de5b1aac71e52b62f
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# WebSocketMultiplayerPeer

**Inherits:** [MultiplayerPeer](class_multiplayerpeer.md) **<** [PacketPeer](class_packetpeer.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Base class for WebSocket server and client.

## Description

Base class for WebSocket server and client, allowing them to be used as multiplayer peer for the [MultiplayerAPI](class_multiplayerapi.md).

**Note:** When exporting to Android, make sure to enable the `INTERNET` permission in the Android export preset before exporting the project or using remote deploy. Otherwise, network communication of any kind will be blocked by Android.

## Properties

| [PackedStringArray](class_packedstringarray.md) | [handshake_headers](class_websocketmultiplayerpeer.md) | `PackedStringArray()` |
| --- | --- | --- |
| [float](class_float.md) | [handshake_timeout](class_websocketmultiplayerpeer.md) | `3.0` |
| [int](class_int.md) | [inbound_buffer_size](class_websocketmultiplayerpeer.md) | `65535` |
| [int](class_int.md) | [max_queued_packets](class_websocketmultiplayerpeer.md) | `4096` |
| [int](class_int.md) | [outbound_buffer_size](class_websocketmultiplayerpeer.md) | `65535` |
| [PackedStringArray](class_packedstringarray.md) | [supported_protocols](class_websocketmultiplayerpeer.md) | `PackedStringArray()` |

## Methods

| [Error](class_@globalscope.md) | [create_client](class_websocketmultiplayerpeer.md)(url\: [String](class_string.md), tls_client_options\: [TLSOptions](class_tlsoptions.md) = null) |
| --- | --- |
| [Error](class_@globalscope.md) | [create_server](class_websocketmultiplayerpeer.md)(port\: [int](class_int.md), bind_address\: [String](class_string.md) = "*", tls_server_options\: [TLSOptions](class_tlsoptions.md) = null) |
| [WebSocketPeer](class_websocketpeer.md) | [get_peer](class_websocketmultiplayerpeer.md)(peer_id\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_peer_address](class_websocketmultiplayerpeer.md)(id\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_peer_port](class_websocketmultiplayerpeer.md)(id\: [int](class_int.md)) \|const\| |

----

## Property Descriptions

[PackedStringArray](class_packedstringarray.md) **handshake_headers** = `PackedStringArray()` [🔗](class_websocketmultiplayerpeer.md)

- |void| **set_handshake_headers**(value\: [PackedStringArray](class_packedstringarray.md))
- [PackedStringArray](class_packedstringarray.md) **get_handshake_headers**()

The extra headers to use during handshake. See [WebSocketPeer.handshake_headers](class_websocketpeer.md) for more details.

----

[float](class_float.md) **handshake_timeout** = `3.0` [🔗](class_websocketmultiplayerpeer.md)

- |void| **set_handshake_timeout**(value\: [float](class_float.md))
- [float](class_float.md) **get_handshake_timeout**()

The maximum time each peer can stay in a connecting state before being dropped.

----

[int](class_int.md) **inbound_buffer_size** = `65535` [🔗](class_websocketmultiplayerpeer.md)

- |void| **set_inbound_buffer_size**(value\: [int](class_int.md))
- [int](class_int.md) **get_inbound_buffer_size**()

The inbound buffer size for connected peers. See [WebSocketPeer.inbound_buffer_size](class_websocketpeer.md) for more details.

----

[int](class_int.md) **max_queued_packets** = `4096` [🔗](class_websocketmultiplayerpeer.md)

- |void| **set_max_queued_packets**(value\: [int](class_int.md))
- [int](class_int.md) **get_max_queued_packets**()

The maximum number of queued packets for connected peers. See [WebSocketPeer.max_queued_packets](class_websocketpeer.md) for more details.

----

[int](class_int.md) **outbound_buffer_size** = `65535` [🔗](class_websocketmultiplayerpeer.md)

- |void| **set_outbound_buffer_size**(value\: [int](class_int.md))
- [int](class_int.md) **get_outbound_buffer_size**()

The outbound buffer size for connected peers. See [WebSocketPeer.outbound_buffer_size](class_websocketpeer.md) for more details.

----

[PackedStringArray](class_packedstringarray.md) **supported_protocols** = `PackedStringArray()` [🔗](class_websocketmultiplayerpeer.md)

- |void| **set_supported_protocols**(value\: [PackedStringArray](class_packedstringarray.md))
- [PackedStringArray](class_packedstringarray.md) **get_supported_protocols**()

The supported WebSocket sub-protocols. See [WebSocketPeer.supported_protocols](class_websocketpeer.md) for more details.

----

## Method Descriptions

[Error](class_@globalscope.md) **create_client**(url\: [String](class_string.md), tls_client_options\: [TLSOptions](class_tlsoptions.md) = null) [🔗](class_websocketmultiplayerpeer.md)

Starts a new multiplayer client connecting to the given `url`. TLS certificates will be verified against the hostname when connecting using the `wss://` protocol. You can pass the optional `tls_client_options` parameter to customize the trusted certification authorities, or disable the common name verification. See [TLSOptions.client()](class_tlsoptions.md) and [TLSOptions.client_unsafe()](class_tlsoptions.md).

**Note:** It is recommended to specify the scheme part of the URL, i.e. the `url` should start with either `ws://` or `wss://`.

----

[Error](class_@globalscope.md) **create_server**(port\: [int](class_int.md), bind_address\: [String](class_string.md) = "*", tls_server_options\: [TLSOptions](class_tlsoptions.md) = null) [🔗](class_websocketmultiplayerpeer.md)

Starts a new multiplayer server listening on the given `port`. You can optionally specify a `bind_address`, and provide valid `tls_server_options` to use TLS. See [TLSOptions.server()](class_tlsoptions.md).

----

[WebSocketPeer](class_websocketpeer.md) **get_peer**(peer_id\: [int](class_int.md)) |const| [🔗](class_websocketmultiplayerpeer.md)

Returns the [WebSocketPeer](class_websocketpeer.md) associated to the given `peer_id`.

----

[String](class_string.md) **get_peer_address**(id\: [int](class_int.md)) |const| [🔗](class_websocketmultiplayerpeer.md)

Returns the IP address of the given peer.

----

[int](class_int.md) **get_peer_port**(id\: [int](class_int.md)) |const| [🔗](class_websocketmultiplayerpeer.md)

Returns the remote port of the given peer.
