---
title: "WebSocketPeer"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_websocketpeer.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_websocketpeer.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_websocketpeer.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6c150d875a9fa1c66aa1f4743506a5d59ec566b08408e1ef22e05d3b3fec9726
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# WebSocketPeer

**Inherits:** [PacketPeer](class_packetpeer.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A WebSocket connection.

## Description

This class represents WebSocket connection, and can be used as a WebSocket client ([RFC 6455](https://datatracker.ietf.org/doc/html/rfc6455)-compliant) or as a remote peer of a WebSocket server.

You can send WebSocket binary frames using [PacketPeer.put_packet()](class_packetpeer.md), and WebSocket text frames using [send()](class_websocketpeer.md) (prefer text frames when interacting with text-based API). You can check the frame type of the last packet via [was_string_packet()](class_websocketpeer.md).

To start a WebSocket client, first call [connect_to_url()](class_websocketpeer.md), then regularly call [poll()](class_websocketpeer.md) (e.g. during [Node](class_node.md) process). You can query the socket state via [get_ready_state()](class_websocketpeer.md), get the number of pending packets using [PacketPeer.get_available_packet_count()](class_packetpeer.md), and retrieve them via [PacketPeer.get_packet()](class_packetpeer.md).

```gdscript
extends Node

var socket = WebSocketPeer.new()

func _ready():
    socket.connect_to_url("wss://example.com")

func _process(delta):
    socket.poll()
    var state = socket.get_ready_state()
    if state == WebSocketPeer.STATE_OPEN:
        while socket.get_available_packet_count():
            print("Packet: ", socket.get_packet())
    elif state == WebSocketPeer.STATE_CLOSING:
        # Keep polling to achieve proper close.
        pass
    elif state == WebSocketPeer.STATE_CLOSED:
        var code = socket.get_close_code()
        var reason = socket.get_close_reason()
        print("WebSocket closed with code: %d, reason %s. Clean: %s" % [code, reason, code != -1])
        set_process(false) # Stop processing.
```

To use the peer as part of a WebSocket server refer to [accept_stream()](class_websocketpeer.md) and the online tutorial.

## Properties

| [PackedStringArray](class_packedstringarray.md) | [handshake_headers](class_websocketpeer.md) | `PackedStringArray()` |
| --- | --- | --- |
| [float](class_float.md) | [heartbeat_interval](class_websocketpeer.md) | `0.0` |
| [int](class_int.md) | [inbound_buffer_size](class_websocketpeer.md) | `65535` |
| [int](class_int.md) | [max_queued_packets](class_websocketpeer.md) | `4096` |
| [int](class_int.md) | [outbound_buffer_size](class_websocketpeer.md) | `65535` |
| [PackedStringArray](class_packedstringarray.md) | [supported_protocols](class_websocketpeer.md) | `PackedStringArray()` |

## Methods

| [Error](class_@globalscope.md) | [accept_stream](class_websocketpeer.md)(stream\: [StreamPeer](class_streampeer.md)) |
| --- | --- |
| \|void\| | [close](class_websocketpeer.md)(code\: [int](class_int.md) = 1000, reason\: [String](class_string.md) = "") |
| [Error](class_@globalscope.md) | [connect_to_url](class_websocketpeer.md)(url\: [String](class_string.md), tls_client_options\: [TLSOptions](class_tlsoptions.md) = null) |
| [int](class_int.md) | [get_close_code](class_websocketpeer.md)() \|const\| |
| [String](class_string.md) | [get_close_reason](class_websocketpeer.md)() \|const\| |
| [String](class_string.md) | [get_connected_host](class_websocketpeer.md)() \|const\| |
| [int](class_int.md) | [get_connected_port](class_websocketpeer.md)() \|const\| |
| [int](class_int.md) | [get_current_outbound_buffered_amount](class_websocketpeer.md)() \|const\| |
| [State](class_websocketpeer.md) | [get_ready_state](class_websocketpeer.md)() \|const\| |
| [String](class_string.md) | [get_requested_url](class_websocketpeer.md)() \|const\| |
| [String](class_string.md) | [get_selected_protocol](class_websocketpeer.md)() \|const\| |
| \|void\| | [poll](class_websocketpeer.md)() |
| [Error](class_@globalscope.md) | [send](class_websocketpeer.md)(message\: [PackedByteArray](class_packedbytearray.md), write_mode\: [WriteMode](class_websocketpeer.md) = 1) |
| [Error](class_@globalscope.md) | [send_text](class_websocketpeer.md)(message\: [String](class_string.md)) |
| \|void\| | [set_no_delay](class_websocketpeer.md)(enabled\: [bool](class_bool.md)) |
| [bool](class_bool.md) | [was_string_packet](class_websocketpeer.md)() \|const\| |

----

## Enumerations

enum **WriteMode**: [🔗](class_websocketpeer.md)

[WriteMode](class_websocketpeer.md) **WRITE_MODE_TEXT** = `0`

Specifies that WebSockets messages should be transferred as text payload (only valid UTF-8 is allowed).

[WriteMode](class_websocketpeer.md) **WRITE_MODE_BINARY** = `1`

Specifies that WebSockets messages should be transferred as binary payload (any byte combination is allowed).

----

enum **State**: [🔗](class_websocketpeer.md)

[State](class_websocketpeer.md) **STATE_CONNECTING** = `0`

Socket has been created. The connection is not yet open.

[State](class_websocketpeer.md) **STATE_OPEN** = `1`

The connection is open and ready to communicate.

[State](class_websocketpeer.md) **STATE_CLOSING** = `2`

The connection is in the process of closing. This means a close request has been sent to the remote peer but confirmation has not been received.

[State](class_websocketpeer.md) **STATE_CLOSED** = `3`

The connection is closed or couldn't be opened.

----

## Property Descriptions

[PackedStringArray](class_packedstringarray.md) **handshake_headers** = `PackedStringArray()` [🔗](class_websocketpeer.md)

- |void| **set_handshake_headers**(value\: [PackedStringArray](class_packedstringarray.md))
- [PackedStringArray](class_packedstringarray.md) **get_handshake_headers**()

The extra HTTP headers to be sent during the WebSocket handshake.

**Note:** Not supported in Web exports due to browser restrictions.

----

[float](class_float.md) **heartbeat_interval** = `0.0` [🔗](class_websocketpeer.md)

- |void| **set_heartbeat_interval**(value\: [float](class_float.md))
- [float](class_float.md) **get_heartbeat_interval**()

The interval (in seconds) at which the peer will automatically send WebSocket "ping" control frames. When set to `0`, no "ping" control frames will be sent.

**Note:** Has no effect in Web exports due to browser restrictions.

----

[int](class_int.md) **inbound_buffer_size** = `65535` [🔗](class_websocketpeer.md)

- |void| **set_inbound_buffer_size**(value\: [int](class_int.md))
- [int](class_int.md) **get_inbound_buffer_size**()

The size of the input buffer in bytes (roughly the maximum amount of memory that will be allocated for the inbound packets).

----

[int](class_int.md) **max_queued_packets** = `4096` [🔗](class_websocketpeer.md)

- |void| **set_max_queued_packets**(value\: [int](class_int.md))
- [int](class_int.md) **get_max_queued_packets**()

The maximum amount of packets that will be allowed in the queues (both inbound and outbound).

----

[int](class_int.md) **outbound_buffer_size** = `65535` [🔗](class_websocketpeer.md)

- |void| **set_outbound_buffer_size**(value\: [int](class_int.md))
- [int](class_int.md) **get_outbound_buffer_size**()

The size of the input buffer in bytes (roughly the maximum amount of memory that will be allocated for the outbound packets).

----

[PackedStringArray](class_packedstringarray.md) **supported_protocols** = `PackedStringArray()` [🔗](class_websocketpeer.md)

- |void| **set_supported_protocols**(value\: [PackedStringArray](class_packedstringarray.md))
- [PackedStringArray](class_packedstringarray.md) **get_supported_protocols**()

The WebSocket sub-protocols allowed during the WebSocket handshake.

----

## Method Descriptions

[Error](class_@globalscope.md) **accept_stream**(stream\: [StreamPeer](class_streampeer.md)) [🔗](class_websocketpeer.md)

Accepts a peer connection performing the HTTP handshake as a WebSocket server. The `stream` must be a valid TCP stream retrieved via [TCPServer.take_connection()](class_tcpserver.md), or a TLS stream accepted via [StreamPeerTLS.accept_stream()](class_streampeertls.md).

**Note:** Not supported in Web exports due to browser restrictions.

----

|void| **close**(code\: [int](class_int.md) = 1000, reason\: [String](class_string.md) = "") [🔗](class_websocketpeer.md)

Closes this WebSocket connection.

`code` is the status code for the closure (see [RFC 6455 section 7.4](https://datatracker.ietf.org/doc/html/rfc6455#section-7.4.1) for a list of valid status codes). If `code` is negative, the connection will be closed immediately without notifying the remote peer.

`reason` is the human-readable reason for closing the connection. It can be any UTF-8 string that's smaller than 123 bytes.

**Note:** To achieve a clean closure, you will need to keep polling until [STATE_CLOSED](class_websocketpeer.md) is reached.

**Note:** The Web export might not support all status codes. Please refer to browser-specific documentation for more details.

----

[Error](class_@globalscope.md) **connect_to_url**(url\: [String](class_string.md), tls_client_options\: [TLSOptions](class_tlsoptions.md) = null) [🔗](class_websocketpeer.md)

Connects to the given URL. TLS certificates will be verified against the hostname when connecting using the `wss://` protocol. You can pass the optional `tls_client_options` parameter to customize the trusted certification authorities, or disable the common name verification. See [TLSOptions.client()](class_tlsoptions.md) and [TLSOptions.client_unsafe()](class_tlsoptions.md).

**Note:** This method is non-blocking, and will return [@GlobalScope.OK](class_@globalscope.md) before the connection is established as long as the provided parameters are valid and the peer is not in an invalid state (e.g. already connected). Regularly call [poll()](class_websocketpeer.md) (e.g. during [Node](class_node.md) process) and check the result of [get_ready_state()](class_websocketpeer.md) to know whether the connection succeeds or fails.

**Note:** To avoid mixed content warnings or errors in Web, you may have to use a `url` that starts with `wss://` (secure) instead of `ws://`. When doing so, make sure to use the fully qualified domain name that matches the one defined in the server's TLS certificate. Do not connect directly via the IP address for `wss://` connections, as it won't match with the TLS certificate.

----

[int](class_int.md) **get_close_code**() |const| [🔗](class_websocketpeer.md)

Returns the received WebSocket close frame status code, or `-1` when the connection was not cleanly closed. Only call this method when [get_ready_state()](class_websocketpeer.md) returns [STATE_CLOSED](class_websocketpeer.md).

----

[String](class_string.md) **get_close_reason**() |const| [🔗](class_websocketpeer.md)

Returns the received WebSocket close frame status reason string. Only call this method when [get_ready_state()](class_websocketpeer.md) returns [STATE_CLOSED](class_websocketpeer.md).

----

[String](class_string.md) **get_connected_host**() |const| [🔗](class_websocketpeer.md)

Returns the IP address of the connected peer.

**Note:** Not available in the Web export.

----

[int](class_int.md) **get_connected_port**() |const| [🔗](class_websocketpeer.md)

Returns the remote port of the connected peer.

**Note:** Not available in the Web export.

----

[int](class_int.md) **get_current_outbound_buffered_amount**() |const| [🔗](class_websocketpeer.md)

Returns the current amount of data in the outbound websocket buffer. **Note:** Web exports use WebSocket.bufferedAmount, while other platforms use an internal buffer.

----

[State](class_websocketpeer.md) **get_ready_state**() |const| [🔗](class_websocketpeer.md)

Returns the ready state of the connection.

----

[String](class_string.md) **get_requested_url**() |const| [🔗](class_websocketpeer.md)

Returns the URL requested by this peer. The URL is derived from the `url` passed to [connect_to_url()](class_websocketpeer.md) or from the HTTP headers when acting as server (i.e. when using [accept_stream()](class_websocketpeer.md)).

----

[String](class_string.md) **get_selected_protocol**() |const| [🔗](class_websocketpeer.md)

Returns the selected WebSocket sub-protocol for this connection or an empty string if the sub-protocol has not been selected yet.

----

|void| **poll**() [🔗](class_websocketpeer.md)

Updates the connection state and receive incoming packets. Call this function regularly to keep it in a clean state.

----

[Error](class_@globalscope.md) **send**(message\: [PackedByteArray](class_packedbytearray.md), write_mode\: [WriteMode](class_websocketpeer.md) = 1) [🔗](class_websocketpeer.md)

Sends the given `message` using the desired `write_mode`. When sending a [String](class_string.md), prefer using [send_text()](class_websocketpeer.md).

----

[Error](class_@globalscope.md) **send_text**(message\: [String](class_string.md)) [🔗](class_websocketpeer.md)

Sends the given `message` using WebSocket text mode. Prefer this method over [PacketPeer.put_packet()](class_packetpeer.md) when interacting with third-party text-based API (e.g. when using [JSON](class_json.md) formatted messages).

----

|void| **set_no_delay**(enabled\: [bool](class_bool.md)) [🔗](class_websocketpeer.md)

Disable Nagle's algorithm on the underlying TCP socket (default). See [StreamPeerTCP.set_no_delay()](class_streampeertcp.md) for more information.

**Note:** Not available in the Web export.

----

[bool](class_bool.md) **was_string_packet**() |const| [🔗](class_websocketpeer.md)

Returns `true` if the last received packet was sent as a text payload. See [WriteMode](class_websocketpeer.md).
