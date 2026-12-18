---
title: "MultiplayerPeer"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_multiplayerpeer.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_multiplayerpeer.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_multiplayerpeer.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6a7fa6a99a2960cca80a6d4b1ec7e2a6f198d93bb8d2e89b1f509ba6e3806da7
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# MultiplayerPeer

**Inherits:** [PacketPeer](class_packetpeer.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [ENetMultiplayerPeer](class_enetmultiplayerpeer.md), [MultiplayerPeerExtension](class_multiplayerpeerextension.md), [OfflineMultiplayerPeer](class_offlinemultiplayerpeer.md), [WebRTCMultiplayerPeer](class_webrtcmultiplayerpeer.md), [WebSocketMultiplayerPeer](class_websocketmultiplayerpeer.md)

Abstract class for specialized [PacketPeer](class_packetpeer.md)s used by the [MultiplayerAPI](class_multiplayerapi.md).

## Description

Manages the connection with one or more remote peers acting as server or client and assigning unique IDs to each of them. See also [MultiplayerAPI](class_multiplayerapi.md).

**Note:** The [MultiplayerAPI](class_multiplayerapi.md) protocol is an implementation detail and isn't meant to be used by non-Godot servers. It may change without notice.

**Note:** When exporting to Android, make sure to enable the `INTERNET` permission in the Android export preset before exporting the project or using remote deploy. Otherwise, network communication of any kind will be blocked by Android.

## Tutorials

- [High-level multiplayer](../tutorials/networking/high_level_multiplayer.md)

## Properties

| [bool](class_bool.md) | [refuse_new_connections](class_multiplayerpeer.md) | `false` |
| --- | --- | --- |
| [int](class_int.md) | [transfer_channel](class_multiplayerpeer.md) | `0` |
| [TransferMode](class_multiplayerpeer.md) | [transfer_mode](class_multiplayerpeer.md) | `2` |

## Methods

| \|void\| | [close](class_multiplayerpeer.md)() |
| --- | --- |
| \|void\| | [disconnect_peer](class_multiplayerpeer.md)(peer\: [int](class_int.md), force\: [bool](class_bool.md) = false) |
| [int](class_int.md) | [generate_unique_id](class_multiplayerpeer.md)() \|const\| |
| [ConnectionStatus](class_multiplayerpeer.md) | [get_connection_status](class_multiplayerpeer.md)() \|const\| |
| [int](class_int.md) | [get_packet_channel](class_multiplayerpeer.md)() \|const\| |
| [TransferMode](class_multiplayerpeer.md) | [get_packet_mode](class_multiplayerpeer.md)() \|const\| |
| [int](class_int.md) | [get_packet_peer](class_multiplayerpeer.md)() \|const\| |
| [int](class_int.md) | [get_unique_id](class_multiplayerpeer.md)() \|const\| |
| [bool](class_bool.md) | [is_server_relay_supported](class_multiplayerpeer.md)() \|const\| |
| \|void\| | [poll](class_multiplayerpeer.md)() |
| \|void\| | [set_target_peer](class_multiplayerpeer.md)(id\: [int](class_int.md)) |

----

## Signals

**peer_connected**(id\: [int](class_int.md)) [🔗](class_multiplayerpeer.md)

Emitted when a remote peer connects.

----

**peer_disconnected**(id\: [int](class_int.md)) [🔗](class_multiplayerpeer.md)

Emitted when a remote peer has disconnected.

----

## Enumerations

enum **ConnectionStatus**: [🔗](class_multiplayerpeer.md)

[ConnectionStatus](class_multiplayerpeer.md) **CONNECTION_DISCONNECTED** = `0`

The MultiplayerPeer is disconnected.

[ConnectionStatus](class_multiplayerpeer.md) **CONNECTION_CONNECTING** = `1`

The MultiplayerPeer is currently connecting to a server.

[ConnectionStatus](class_multiplayerpeer.md) **CONNECTION_CONNECTED** = `2`

This MultiplayerPeer is connected.

----

enum **TransferMode**: [🔗](class_multiplayerpeer.md)

[TransferMode](class_multiplayerpeer.md) **TRANSFER_MODE_UNRELIABLE** = `0`

Packets are not acknowledged, no resend attempts are made for lost packets. Packets may arrive in any order. Potentially faster than [TRANSFER_MODE_UNRELIABLE_ORDERED](class_multiplayerpeer.md). Use for non-critical data, and always consider whether the order matters.

[TransferMode](class_multiplayerpeer.md) **TRANSFER_MODE_UNRELIABLE_ORDERED** = `1`

Packets are not acknowledged, no resend attempts are made for lost packets. Packets are received in the order they were sent in. Potentially faster than [TRANSFER_MODE_RELIABLE](class_multiplayerpeer.md). Use for non-critical data or data that would be outdated if received late due to resend attempt(s) anyway, for example movement and positional data.

[TransferMode](class_multiplayerpeer.md) **TRANSFER_MODE_RELIABLE** = `2`

Packets must be received and resend attempts should be made until the packets are acknowledged. Packets must be received in the order they were sent in. Most reliable transfer mode, but potentially the slowest due to the overhead. Use for critical data that must be transmitted and arrive in order, for example an ability being triggered or a chat message. Consider carefully if the information really is critical, and use sparingly.

----

## Constants

**TARGET_PEER_BROADCAST** = `0` [🔗](class_multiplayerpeer.md)

Packets are sent to all connected peers.

**TARGET_PEER_SERVER** = `1` [🔗](class_multiplayerpeer.md)

Packets are sent to the remote peer acting as server.

----

## Property Descriptions

[bool](class_bool.md) **refuse_new_connections** = `false` [🔗](class_multiplayerpeer.md)

- |void| **set_refuse_new_connections**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_refusing_new_connections**()

If `true`, this **MultiplayerPeer** refuses new connections.

----

[int](class_int.md) **transfer_channel** = `0` [🔗](class_multiplayerpeer.md)

- |void| **set_transfer_channel**(value\: [int](class_int.md))
- [int](class_int.md) **get_transfer_channel**()

The channel to use to send packets. Many network APIs such as ENet and WebRTC allow the creation of multiple independent channels which behaves, in a way, like separate connections. This means that reliable data will only block delivery of other packets on that channel, and ordering will only be in respect to the channel the packet is being sent on. Using different channels to send **different and independent** state updates is a common way to optimize network usage and decrease latency in fast-paced games.

**Note:** The default channel (`0`) actually works as 3 separate channels (one for each [TransferMode](class_multiplayerpeer.md)) so that [TRANSFER_MODE_RELIABLE](class_multiplayerpeer.md) and [TRANSFER_MODE_UNRELIABLE_ORDERED](class_multiplayerpeer.md) does not interact with each other by default. Refer to the specific network API documentation (e.g. ENet or WebRTC) to learn how to set up channels correctly.

----

[TransferMode](class_multiplayerpeer.md) **transfer_mode** = `2` [🔗](class_multiplayerpeer.md)

- |void| **set_transfer_mode**(value\: [TransferMode](class_multiplayerpeer.md))
- [TransferMode](class_multiplayerpeer.md) **get_transfer_mode**()

The manner in which to send packets to the target peer. See the [set_target_peer()](class_multiplayerpeer.md) method.

----

## Method Descriptions

|void| **close**() [🔗](class_multiplayerpeer.md)

Immediately close the multiplayer peer returning to the state [CONNECTION_DISCONNECTED](class_multiplayerpeer.md). Connected peers will be dropped without emitting [peer_disconnected](class_multiplayerpeer.md).

----

|void| **disconnect_peer**(peer\: [int](class_int.md), force\: [bool](class_bool.md) = false) [🔗](class_multiplayerpeer.md)

Disconnects the given `peer` from this host. If `force` is `true` the [peer_disconnected](class_multiplayerpeer.md) signal will not be emitted for this peer.

----

[int](class_int.md) **generate_unique_id**() |const| [🔗](class_multiplayerpeer.md)

Returns a randomly generated integer that can be used as a network unique ID.

----

[ConnectionStatus](class_multiplayerpeer.md) **get_connection_status**() |const| [🔗](class_multiplayerpeer.md)

Returns the current state of the connection.

----

[int](class_int.md) **get_packet_channel**() |const| [🔗](class_multiplayerpeer.md)

Returns the channel over which the next available packet was received. See [PacketPeer.get_available_packet_count()](class_packetpeer.md).

----

[TransferMode](class_multiplayerpeer.md) **get_packet_mode**() |const| [🔗](class_multiplayerpeer.md)

Returns the transfer mode the remote peer used to send the next available packet. See [PacketPeer.get_available_packet_count()](class_packetpeer.md).

----

[int](class_int.md) **get_packet_peer**() |const| [🔗](class_multiplayerpeer.md)

Returns the ID of the **MultiplayerPeer** who sent the next available packet. See [PacketPeer.get_available_packet_count()](class_packetpeer.md).

----

[int](class_int.md) **get_unique_id**() |const| [🔗](class_multiplayerpeer.md)

Returns the ID of this **MultiplayerPeer**.

----

[bool](class_bool.md) **is_server_relay_supported**() |const| [🔗](class_multiplayerpeer.md)

Returns `true` if the server can act as a relay in the current configuration. That is, if the higher level [MultiplayerAPI](class_multiplayerapi.md) should notify connected clients of other peers, and implement a relay protocol to allow communication between them.

----

|void| **poll**() [🔗](class_multiplayerpeer.md)

Waits up to 1 second to receive a new network event.

----

|void| **set_target_peer**(id\: [int](class_int.md)) [🔗](class_multiplayerpeer.md)

Sets the peer to which packets will be sent.

The `id` can be one of: [TARGET_PEER_BROADCAST](class_multiplayerpeer.md) to send to all connected peers, [TARGET_PEER_SERVER](class_multiplayerpeer.md) to send to the peer acting as server, a valid peer ID to send to that specific peer, a negative peer ID to send to all peers except that one. By default, the target peer is [TARGET_PEER_BROADCAST](class_multiplayerpeer.md).
