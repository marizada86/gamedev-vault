---
title: "SceneMultiplayer"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_scenemultiplayer.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_scenemultiplayer.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_scenemultiplayer.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 21af00a9e210c7fecf78eec2f871d23daac1d136c48a63e3e1760956d7b46224
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# SceneMultiplayer

**Inherits:** [MultiplayerAPI](class_multiplayerapi.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

High-level multiplayer API implementation.

## Description

This class is the default implementation of [MultiplayerAPI](class_multiplayerapi.md), used to provide multiplayer functionalities in Godot Engine.

This implementation supports RPCs via [Node.rpc()](class_node.md) and [Node.rpc_id()](class_node.md) and requires [MultiplayerAPI.rpc()](class_multiplayerapi.md) to be passed a [Node](class_node.md) (it will fail for other object types).

This implementation additionally provide [SceneTree](class_scenetree.md) replication via the [MultiplayerSpawner](class_multiplayerspawner.md) and [MultiplayerSynchronizer](class_multiplayersynchronizer.md) nodes, and the [SceneReplicationConfig](class_scenereplicationconfig.md) resource.

**Note:** The high-level multiplayer API protocol is an implementation detail and isn't meant to be used by non-Godot servers. It may change without notice.

**Note:** When exporting to Android, make sure to enable the `INTERNET` permission in the Android export preset before exporting the project or using remote deploy. Otherwise, network communication of any kind will be blocked by Android.

## Properties

| [bool](class_bool.md) | [allow_object_decoding](class_scenemultiplayer.md) | `false` |
| --- | --- | --- |
| [Callable](class_callable.md) | [auth_callback](class_scenemultiplayer.md) | `Callable()` |
| [float](class_float.md) | [auth_timeout](class_scenemultiplayer.md) | `3.0` |
| [int](class_int.md) | [max_delta_packet_size](class_scenemultiplayer.md) | `65535` |
| [int](class_int.md) | [max_sync_packet_size](class_scenemultiplayer.md) | `1350` |
| [bool](class_bool.md) | [refuse_new_connections](class_scenemultiplayer.md) | `false` |
| [NodePath](class_nodepath.md) | [root_path](class_scenemultiplayer.md) | `NodePath("")` |
| [bool](class_bool.md) | [server_relay](class_scenemultiplayer.md) | `true` |

## Methods

| \|void\| | [clear](class_scenemultiplayer.md)() |
| --- | --- |
| [Error](class_@globalscope.md) | [complete_auth](class_scenemultiplayer.md)(id\: [int](class_int.md)) |
| \|void\| | [disconnect_peer](class_scenemultiplayer.md)(id\: [int](class_int.md)) |
| [PackedInt32Array](class_packedint32array.md) | [get_authenticating_peers](class_scenemultiplayer.md)() |
| [Error](class_@globalscope.md) | [send_auth](class_scenemultiplayer.md)(id\: [int](class_int.md), data\: [PackedByteArray](class_packedbytearray.md)) |
| [Error](class_@globalscope.md) | [send_bytes](class_scenemultiplayer.md)(bytes\: [PackedByteArray](class_packedbytearray.md), id\: [int](class_int.md) = 0, mode\: [TransferMode](class_multiplayerpeer.md) = 2, channel\: [int](class_int.md) = 0) |

----

## Signals

**peer_authenticating**(id\: [int](class_int.md)) [🔗](class_scenemultiplayer.md)

Emitted when this MultiplayerAPI's [MultiplayerAPI.multiplayer_peer](class_multiplayerapi.md) connects to a new peer and a valid [auth_callback](class_scenemultiplayer.md) is set. In this case, the [MultiplayerAPI.peer_connected](class_multiplayerapi.md) will not be emitted until [complete_auth()](class_scenemultiplayer.md) is called with given peer `id`. While in this state, the peer will not be included in the list returned by [MultiplayerAPI.get_peers()](class_multiplayerapi.md) (but in the one returned by [get_authenticating_peers()](class_scenemultiplayer.md)), and only authentication data will be sent or received. See [send_auth()](class_scenemultiplayer.md) for sending authentication data.

----

**peer_authentication_failed**(id\: [int](class_int.md)) [🔗](class_scenemultiplayer.md)

Emitted when this MultiplayerAPI's [MultiplayerAPI.multiplayer_peer](class_multiplayerapi.md) disconnects from a peer for which authentication had not yet completed. See [peer_authenticating](class_scenemultiplayer.md).

----

**peer_packet**(id\: [int](class_int.md), packet\: [PackedByteArray](class_packedbytearray.md)) [🔗](class_scenemultiplayer.md)

Emitted when this MultiplayerAPI's [MultiplayerAPI.multiplayer_peer](class_multiplayerapi.md) receives a `packet` with custom data (see [send_bytes()](class_scenemultiplayer.md)). ID is the peer ID of the peer that sent the packet.

----

## Property Descriptions

[bool](class_bool.md) **allow_object_decoding** = `false` [🔗](class_scenemultiplayer.md)

- |void| **set_allow_object_decoding**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_object_decoding_allowed**()

If `true`, the MultiplayerAPI will allow encoding and decoding of object during RPCs.

**Warning:** Deserialized objects can contain code which gets executed. Do not use this option if the serialized object comes from untrusted sources to avoid potential security threat such as remote code execution.

----

[Callable](class_callable.md) **auth_callback** = `Callable()` [🔗](class_scenemultiplayer.md)

- |void| **set_auth_callback**(value\: [Callable](class_callable.md))
- [Callable](class_callable.md) **get_auth_callback**()

The callback to execute when receiving authentication data sent via [send_auth()](class_scenemultiplayer.md). If the [Callable](class_callable.md) is empty (default), peers will be automatically accepted as soon as they connect.

----

[float](class_float.md) **auth_timeout** = `3.0` [🔗](class_scenemultiplayer.md)

- |void| **set_auth_timeout**(value\: [float](class_float.md))
- [float](class_float.md) **get_auth_timeout**()

If set to a value greater than `0.0`, the maximum duration in seconds peers can stay in the authenticating state, after which the authentication will automatically fail. See the [peer_authenticating](class_scenemultiplayer.md) and [peer_authentication_failed](class_scenemultiplayer.md) signals.

----

[int](class_int.md) **max_delta_packet_size** = `65535` [🔗](class_scenemultiplayer.md)

- |void| **set_max_delta_packet_size**(value\: [int](class_int.md))
- [int](class_int.md) **get_max_delta_packet_size**()

Maximum size of each delta packet. Higher values increase the chance of receiving full updates in a single frame, but also the chance of causing networking congestion (higher latency, disconnections). See [MultiplayerSynchronizer](class_multiplayersynchronizer.md).

----

[int](class_int.md) **max_sync_packet_size** = `1350` [🔗](class_scenemultiplayer.md)

- |void| **set_max_sync_packet_size**(value\: [int](class_int.md))
- [int](class_int.md) **get_max_sync_packet_size**()

Maximum size of each synchronization packet. Higher values increase the chance of receiving full updates in a single frame, but also the chance of packet loss. See [MultiplayerSynchronizer](class_multiplayersynchronizer.md).

----

[bool](class_bool.md) **refuse_new_connections** = `false` [🔗](class_scenemultiplayer.md)

- |void| **set_refuse_new_connections**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_refusing_new_connections**()

If `true`, the MultiplayerAPI's [MultiplayerAPI.multiplayer_peer](class_multiplayerapi.md) refuses new incoming connections.

----

[NodePath](class_nodepath.md) **root_path** = `NodePath("")` [🔗](class_scenemultiplayer.md)

- |void| **set_root_path**(value\: [NodePath](class_nodepath.md))
- [NodePath](class_nodepath.md) **get_root_path**()

The root path to use for RPCs and replication. Instead of an absolute path, a relative path will be used to find the node upon which the RPC should be executed.

This effectively allows to have different branches of the scene tree to be managed by different MultiplayerAPI, allowing for example to run both client and server in the same scene.

----

[bool](class_bool.md) **server_relay** = `true` [🔗](class_scenemultiplayer.md)

- |void| **set_server_relay_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_server_relay_enabled**()

Enable or disable the server feature that notifies clients of other peers' connection/disconnection, and relays messages between them. When this option is `false`, clients won't be automatically notified of other peers and won't be able to send them packets through the server.

**Note:** Changing this option while other peers are connected may lead to unexpected behaviors.

**Note:** Support for this feature may depend on the current [MultiplayerPeer](class_multiplayerpeer.md) configuration. See [MultiplayerPeer.is_server_relay_supported()](class_multiplayerpeer.md).

----

## Method Descriptions

|void| **clear**() [🔗](class_scenemultiplayer.md)

Clears the current SceneMultiplayer network state (you shouldn't call this unless you know what you are doing).

----

[Error](class_@globalscope.md) **complete_auth**(id\: [int](class_int.md)) [🔗](class_scenemultiplayer.md)

Mark the authentication step as completed for the remote peer identified by `id`. The [MultiplayerAPI.peer_connected](class_multiplayerapi.md) signal will be emitted for this peer once the remote side also completes the authentication. No further authentication messages are expected to be received from this peer.

If a peer disconnects before completing authentication, either due to a network issue, the [auth_timeout](class_scenemultiplayer.md) expiring, or manually calling [disconnect_peer()](class_scenemultiplayer.md), the [peer_authentication_failed](class_scenemultiplayer.md) signal will be emitted instead of [MultiplayerAPI.peer_disconnected](class_multiplayerapi.md).

----

|void| **disconnect_peer**(id\: [int](class_int.md)) [🔗](class_scenemultiplayer.md)

Disconnects the peer identified by `id`, removing it from the list of connected peers, and closing the underlying connection with it.

----

[PackedInt32Array](class_packedint32array.md) **get_authenticating_peers**() [🔗](class_scenemultiplayer.md)

Returns the IDs of the peers currently trying to authenticate with this [MultiplayerAPI](class_multiplayerapi.md).

----

[Error](class_@globalscope.md) **send_auth**(id\: [int](class_int.md), data\: [PackedByteArray](class_packedbytearray.md)) [🔗](class_scenemultiplayer.md)

Sends the specified `data` to the remote peer identified by `id` as part of an authentication message. This can be used to authenticate peers, and control when [MultiplayerAPI.peer_connected](class_multiplayerapi.md) is emitted (and the remote peer accepted as one of the connected peers).

----

[Error](class_@globalscope.md) **send_bytes**(bytes\: [PackedByteArray](class_packedbytearray.md), id\: [int](class_int.md) = 0, mode\: [TransferMode](class_multiplayerpeer.md) = 2, channel\: [int](class_int.md) = 0) [🔗](class_scenemultiplayer.md)

Sends the given raw `bytes` to a specific peer identified by `id` (see [MultiplayerPeer.set_target_peer()](class_multiplayerpeer.md)). Default ID is `0`, i.e. broadcast to all peers.
