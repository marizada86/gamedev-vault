---
title: "ENetConnection"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_enetconnection.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_enetconnection.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_enetconnection.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 880b876a1bf2ceb897d62c1db6dd4675486a13326969c8feaf9b6685e71417e7
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ENetConnection

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A wrapper class for an [ENetHost](http://enet.bespin.org/group__host.html).

## Description

ENet's purpose is to provide a relatively thin, simple and robust network communication layer on top of UDP (User Datagram Protocol).

## Tutorials

- [API documentation on the ENet website](http://enet.bespin.org/usergroup0.html)

## Methods

| \|void\| | [bandwidth_limit](class_enetconnection.md)(in_bandwidth\: [int](class_int.md) = 0, out_bandwidth\: [int](class_int.md) = 0) |
| --- | --- |
| \|void\| | [broadcast](class_enetconnection.md)(channel\: [int](class_int.md), packet\: [PackedByteArray](class_packedbytearray.md), flags\: [int](class_int.md)) |
| \|void\| | [channel_limit](class_enetconnection.md)(limit\: [int](class_int.md)) |
| \|void\| | [compress](class_enetconnection.md)(mode\: [CompressionMode](class_enetconnection.md)) |
| [ENetPacketPeer](class_enetpacketpeer.md) | [connect_to_host](class_enetconnection.md)(address\: [String](class_string.md), port\: [int](class_int.md), channels\: [int](class_int.md) = 0, data\: [int](class_int.md) = 0) |
| [Error](class_@globalscope.md) | [create_host](class_enetconnection.md)(max_peers\: [int](class_int.md) = 32, max_channels\: [int](class_int.md) = 0, in_bandwidth\: [int](class_int.md) = 0, out_bandwidth\: [int](class_int.md) = 0) |
| [Error](class_@globalscope.md) | [create_host_bound](class_enetconnection.md)(bind_address\: [String](class_string.md), bind_port\: [int](class_int.md), max_peers\: [int](class_int.md) = 32, max_channels\: [int](class_int.md) = 0, in_bandwidth\: [int](class_int.md) = 0, out_bandwidth\: [int](class_int.md) = 0) |
| \|void\| | [destroy](class_enetconnection.md)() |
| [Error](class_@globalscope.md) | [dtls_client_setup](class_enetconnection.md)(hostname\: [String](class_string.md), client_options\: [TLSOptions](class_tlsoptions.md) = null) |
| [Error](class_@globalscope.md) | [dtls_server_setup](class_enetconnection.md)(server_options\: [TLSOptions](class_tlsoptions.md)) |
| \|void\| | [flush](class_enetconnection.md)() |
| [int](class_int.md) | [get_local_port](class_enetconnection.md)() \|const\| |
| [int](class_int.md) | [get_max_channels](class_enetconnection.md)() \|const\| |
| [Array](class_array.md)\[[ENetPacketPeer](class_enetpacketpeer.md)\] | [get_peers](class_enetconnection.md)() |
| [float](class_float.md) | [pop_statistic](class_enetconnection.md)(statistic\: [HostStatistic](class_enetconnection.md)) |
| \|void\| | [refuse_new_connections](class_enetconnection.md)(refuse\: [bool](class_bool.md)) |
| [Array](class_array.md) | [service](class_enetconnection.md)(timeout\: [int](class_int.md) = 0) |
| \|void\| | [socket_send](class_enetconnection.md)(destination_address\: [String](class_string.md), destination_port\: [int](class_int.md), packet\: [PackedByteArray](class_packedbytearray.md)) |

----

## Enumerations

enum **CompressionMode**: [🔗](class_enetconnection.md)

[CompressionMode](class_enetconnection.md) **COMPRESS_NONE** = `0`

No compression. This uses the most bandwidth, but has the upside of requiring the fewest CPU resources. This option may also be used to make network debugging using tools like Wireshark easier.

[CompressionMode](class_enetconnection.md) **COMPRESS_RANGE_CODER** = `1`

ENet's built-in range encoding. Works well on small packets, but is not the most efficient algorithm on packets larger than 4 KB.

[CompressionMode](class_enetconnection.md) **COMPRESS_FASTLZ** = `2`

[FastLZ](https://fastlz.org/) compression. This option uses less CPU resources compared to [COMPRESS_ZLIB](class_enetconnection.md), at the expense of using more bandwidth.

[CompressionMode](class_enetconnection.md) **COMPRESS_ZLIB** = `3`

[Zlib](https://www.zlib.net/) compression. This option uses less bandwidth compared to [COMPRESS_FASTLZ](class_enetconnection.md), at the expense of using more CPU resources.

[CompressionMode](class_enetconnection.md) **COMPRESS_ZSTD** = `4`

[Zstandard](https://facebook.github.io/zstd/) compression. Note that this algorithm is not very efficient on packets smaller than 4 KB. Therefore, it's recommended to use other compression algorithms in most cases.

----

enum **EventType**: [🔗](class_enetconnection.md)

[EventType](class_enetconnection.md) **EVENT_ERROR** = `-1`

An error occurred during [service()](class_enetconnection.md). You will likely need to [destroy()](class_enetconnection.md) the host and recreate it.

[EventType](class_enetconnection.md) **EVENT_NONE** = `0`

No event occurred within the specified time limit.

[EventType](class_enetconnection.md) **EVENT_CONNECT** = `1`

A connection request initiated by enet_host_connect has completed. The array will contain the peer which successfully connected.

[EventType](class_enetconnection.md) **EVENT_DISCONNECT** = `2`

A peer has disconnected. This event is generated on a successful completion of a disconnect initiated by [ENetPacketPeer.peer_disconnect()](class_enetpacketpeer.md), if a peer has timed out, or if a connection request initialized by [connect_to_host()](class_enetconnection.md) has timed out. The array will contain the peer which disconnected. The data field contains user supplied data describing the disconnection, or 0, if none is available.

[EventType](class_enetconnection.md) **EVENT_RECEIVE** = `3`

A packet has been received from a peer. The array will contain the peer which sent the packet and the channel number upon which the packet was received. The received packet will be queued to the associated [ENetPacketPeer](class_enetpacketpeer.md).

----

enum **HostStatistic**: [🔗](class_enetconnection.md)

[HostStatistic](class_enetconnection.md) **HOST_TOTAL_SENT_DATA** = `0`

Total data sent.

[HostStatistic](class_enetconnection.md) **HOST_TOTAL_SENT_PACKETS** = `1`

Total UDP packets sent.

[HostStatistic](class_enetconnection.md) **HOST_TOTAL_RECEIVED_DATA** = `2`

Total data received.

[HostStatistic](class_enetconnection.md) **HOST_TOTAL_RECEIVED_PACKETS** = `3`

Total UDP packets received.

----

## Method Descriptions

|void| **bandwidth_limit**(in_bandwidth\: [int](class_int.md) = 0, out_bandwidth\: [int](class_int.md) = 0) [🔗](class_enetconnection.md)

Adjusts the bandwidth limits of a host.

----

|void| **broadcast**(channel\: [int](class_int.md), packet\: [PackedByteArray](class_packedbytearray.md), flags\: [int](class_int.md)) [🔗](class_enetconnection.md)

Queues a `packet` to be sent to all peers associated with the host over the specified `channel`. See [ENetPacketPeer](class_enetpacketpeer.md) `FLAG_*` constants for available packet flags.

----

|void| **channel_limit**(limit\: [int](class_int.md)) [🔗](class_enetconnection.md)

Limits the maximum allowed channels of future incoming connections.

----

|void| **compress**(mode\: [CompressionMode](class_enetconnection.md)) [🔗](class_enetconnection.md)

Sets the compression method used for network packets. These have different tradeoffs of compression speed versus bandwidth, you may need to test which one works best for your use case if you use compression at all.

**Note:** Most games' network design involve sending many small packets frequently (smaller than 4 KB each). If in doubt, it is recommended to keep the default compression algorithm as it works best on these small packets.

**Note:** The compression mode must be set to the same value on both the server and all its clients. Clients will fail to connect if the compression mode set on the client differs from the one set on the server.

----

[ENetPacketPeer](class_enetpacketpeer.md) **connect_to_host**(address\: [String](class_string.md), port\: [int](class_int.md), channels\: [int](class_int.md) = 0, data\: [int](class_int.md) = 0) [🔗](class_enetconnection.md)

Initiates a connection to a foreign `address` using the specified `port` and allocating the requested `channels`. Optional `data` can be passed during connection in the form of a 32 bit integer.

**Note:** You must call either [create_host()](class_enetconnection.md) or [create_host_bound()](class_enetconnection.md) on both ends before calling this method.

----

[Error](class_@globalscope.md) **create_host**(max_peers\: [int](class_int.md) = 32, max_channels\: [int](class_int.md) = 0, in_bandwidth\: [int](class_int.md) = 0, out_bandwidth\: [int](class_int.md) = 0) [🔗](class_enetconnection.md)

Creates an ENetHost that allows up to `max_peers` connected peers, each allocating up to `max_channels` channels, optionally limiting bandwidth to `in_bandwidth` and `out_bandwidth` (if greater than zero).

This method binds a random available dynamic UDP port on the host machine at the *unspecified* address. Use [create_host_bound()](class_enetconnection.md) to specify the address and port.

**Note:** It is necessary to create a host in both client and server in order to establish a connection.

----

[Error](class_@globalscope.md) **create_host_bound**(bind_address\: [String](class_string.md), bind_port\: [int](class_int.md), max_peers\: [int](class_int.md) = 32, max_channels\: [int](class_int.md) = 0, in_bandwidth\: [int](class_int.md) = 0, out_bandwidth\: [int](class_int.md) = 0) [🔗](class_enetconnection.md)

Creates an ENetHost bound to the given `bind_address` and `bind_port` that allows up to `max_peers` connected peers, each allocating up to `max_channels` channels, optionally limiting bandwidth to `in_bandwidth` and `out_bandwidth` (if greater than zero).

**Note:** It is necessary to create a host in both client and server in order to establish a connection.

----

|void| **destroy**() [🔗](class_enetconnection.md)

Destroys the host and all resources associated with it.

----

[Error](class_@globalscope.md) **dtls_client_setup**(hostname\: [String](class_string.md), client_options\: [TLSOptions](class_tlsoptions.md) = null) [🔗](class_enetconnection.md)

Configure this ENetHost to use the custom Godot extension allowing DTLS encryption for ENet clients. Call this before [connect_to_host()](class_enetconnection.md) to have ENet connect using DTLS validating the server certificate against `hostname`. You can pass the optional `client_options` parameter to customize the trusted certification authorities, or disable the common name verification. See [TLSOptions.client()](class_tlsoptions.md) and [TLSOptions.client_unsafe()](class_tlsoptions.md).

----

[Error](class_@globalscope.md) **dtls_server_setup**(server_options\: [TLSOptions](class_tlsoptions.md)) [🔗](class_enetconnection.md)

Configure this ENetHost to use the custom Godot extension allowing DTLS encryption for ENet servers. Call this right after [create_host_bound()](class_enetconnection.md) to have ENet expect peers to connect using DTLS. See [TLSOptions.server()](class_tlsoptions.md).

----

|void| **flush**() [🔗](class_enetconnection.md)

Sends any queued packets on the host specified to its designated peers.

----

[int](class_int.md) **get_local_port**() |const| [🔗](class_enetconnection.md)

Returns the local port to which this peer is bound.

----

[int](class_int.md) **get_max_channels**() |const| [🔗](class_enetconnection.md)

Returns the maximum number of channels allowed for connected peers.

----

[Array](class_array.md)\[[ENetPacketPeer](class_enetpacketpeer.md)\] **get_peers**() [🔗](class_enetconnection.md)

Returns the list of peers associated with this host.

**Note:** This list might include some peers that are not fully connected or are still being disconnected.

----

[float](class_float.md) **pop_statistic**(statistic\: [HostStatistic](class_enetconnection.md)) [🔗](class_enetconnection.md)

Returns and resets host statistics.

----

|void| **refuse_new_connections**(refuse\: [bool](class_bool.md)) [🔗](class_enetconnection.md)

Configures the DTLS server to automatically drop new connections.

**Note:** This method is only relevant after calling [dtls_server_setup()](class_enetconnection.md).

----

[Array](class_array.md) **service**(timeout\: [int](class_int.md) = 0) [🔗](class_enetconnection.md)

Waits for events on this connection and shuttles packets between the host and its peers, with the given `timeout` (in milliseconds). The returned [Array](class_array.md) will have 4 elements. An [EventType](class_enetconnection.md), the [ENetPacketPeer](class_enetpacketpeer.md) which generated the event, the event associated data (if any), the event associated channel (if any). If the generated event is [EVENT_RECEIVE](class_enetconnection.md), the received packet will be queued to the associated [ENetPacketPeer](class_enetpacketpeer.md).

Call this function regularly to handle connections, disconnections, and to receive new packets.

**Note:** This method must be called on both ends involved in the event (sending and receiving hosts).

----

|void| **socket_send**(destination_address\: [String](class_string.md), destination_port\: [int](class_int.md), packet\: [PackedByteArray](class_packedbytearray.md)) [🔗](class_enetconnection.md)

Sends a `packet` toward a destination from the address and port currently bound by this ENetConnection instance.

This is useful as it serves to establish entries in NAT routing tables on all devices between this bound instance and the public facing internet, allowing a prospective client's connection packets to be routed backward through the NAT device(s) between the public internet and this host.

This requires forward knowledge of a prospective client's address and communication port as seen by the public internet - after any NAT devices have handled their connection request. This information can be obtained by a [STUN](https://en.wikipedia.org/wiki/STUN) service, and must be handed off to your host by an entity that is not the prospective client. This will never work for a client behind a Symmetric NAT due to the nature of the Symmetric NAT routing algorithm, as their IP and Port cannot be known beforehand.
