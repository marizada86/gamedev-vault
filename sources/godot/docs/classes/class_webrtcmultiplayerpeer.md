---
title: "WebRTCMultiplayerPeer"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_webrtcmultiplayerpeer.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_webrtcmultiplayerpeer.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_webrtcmultiplayerpeer.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 42271340b7ee27ae92b33f98f3d080855960a114e69db8ee7419bb5f38376bba
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# WebRTCMultiplayerPeer

**Inherits:** [MultiplayerPeer](class_multiplayerpeer.md) **<** [PacketPeer](class_packetpeer.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A simple interface to create a peer-to-peer mesh network composed of [WebRTCPeerConnection](class_webrtcpeerconnection.md) that is compatible with the [MultiplayerAPI](class_multiplayerapi.md).

## Description

This class constructs a full mesh of [WebRTCPeerConnection](class_webrtcpeerconnection.md) (one connection for each peer) that can be used as a [MultiplayerAPI.multiplayer_peer](class_multiplayerapi.md).

You can add each [WebRTCPeerConnection](class_webrtcpeerconnection.md) via [add_peer()](class_webrtcmultiplayerpeer.md) or remove them via [remove_peer()](class_webrtcmultiplayerpeer.md). Peers must be added in [WebRTCPeerConnection.STATE_NEW](class_webrtcpeerconnection.md) state to allow it to create the appropriate channels. This class will not create offers nor set descriptions, it will only poll them, and notify connections and disconnections.

When creating the peer via [create_client()](class_webrtcmultiplayerpeer.md) or [create_server()](class_webrtcmultiplayerpeer.md) the [MultiplayerPeer.is_server_relay_supported()](class_multiplayerpeer.md) method will return `true` enabling peer exchange and packet relaying when supported by the [MultiplayerAPI](class_multiplayerapi.md) implementation.

**Note:** When exporting to Android, make sure to enable the `INTERNET` permission in the Android export preset before exporting the project or using remote deploy. Otherwise, network communication of any kind will be blocked by Android.

## Methods

| [Error](class_@globalscope.md) | [add_peer](class_webrtcmultiplayerpeer.md)(peer\: [WebRTCPeerConnection](class_webrtcpeerconnection.md), peer_id\: [int](class_int.md), unreliable_lifetime\: [int](class_int.md) = 1) |
| --- | --- |
| [Error](class_@globalscope.md) | [create_client](class_webrtcmultiplayerpeer.md)(peer_id\: [int](class_int.md), channels_config\: [Array](class_array.md) = []) |
| [Error](class_@globalscope.md) | [create_mesh](class_webrtcmultiplayerpeer.md)(peer_id\: [int](class_int.md), channels_config\: [Array](class_array.md) = []) |
| [Error](class_@globalscope.md) | [create_server](class_webrtcmultiplayerpeer.md)(channels_config\: [Array](class_array.md) = []) |
| [Dictionary](class_dictionary.md) | [get_peer](class_webrtcmultiplayerpeer.md)(peer_id\: [int](class_int.md)) |
| [Dictionary](class_dictionary.md) | [get_peers](class_webrtcmultiplayerpeer.md)() |
| [bool](class_bool.md) | [has_peer](class_webrtcmultiplayerpeer.md)(peer_id\: [int](class_int.md)) |
| \|void\| | [remove_peer](class_webrtcmultiplayerpeer.md)(peer_id\: [int](class_int.md)) |

----

## Method Descriptions

[Error](class_@globalscope.md) **add_peer**(peer\: [WebRTCPeerConnection](class_webrtcpeerconnection.md), peer_id\: [int](class_int.md), unreliable_lifetime\: [int](class_int.md) = 1) [🔗](class_webrtcmultiplayerpeer.md)

Add a new peer to the mesh with the given `peer_id`. The [WebRTCPeerConnection](class_webrtcpeerconnection.md) must be in state [WebRTCPeerConnection.STATE_NEW](class_webrtcpeerconnection.md).

Three channels will be created for reliable, unreliable, and ordered transport. The value of `unreliable_lifetime` will be passed to the `"maxPacketLifeTime"` option when creating unreliable and ordered channels (see [WebRTCPeerConnection.create_data_channel()](class_webrtcpeerconnection.md)).

----

[Error](class_@globalscope.md) **create_client**(peer_id\: [int](class_int.md), channels_config\: [Array](class_array.md) = []) [🔗](class_webrtcmultiplayerpeer.md)

Initialize the multiplayer peer as a client with the given `peer_id` (must be between 2 and 2147483647). In this mode, you should only call [add_peer()](class_webrtcmultiplayerpeer.md) once and with `peer_id` of `1`. This mode enables [MultiplayerPeer.is_server_relay_supported()](class_multiplayerpeer.md), allowing the upper [MultiplayerAPI](class_multiplayerapi.md) layer to perform peer exchange and packet relaying.

You can optionally specify a `channels_config` array of [TransferMode](class_multiplayerpeer.md) which will be used to create extra channels (WebRTC only supports one transfer mode per channel).

----

[Error](class_@globalscope.md) **create_mesh**(peer_id\: [int](class_int.md), channels_config\: [Array](class_array.md) = []) [🔗](class_webrtcmultiplayerpeer.md)

Initialize the multiplayer peer as a mesh (i.e. all peers connect to each other) with the given `peer_id` (must be between 1 and 2147483647).

----

[Error](class_@globalscope.md) **create_server**(channels_config\: [Array](class_array.md) = []) [🔗](class_webrtcmultiplayerpeer.md)

Initialize the multiplayer peer as a server (with unique ID of `1`). This mode enables [MultiplayerPeer.is_server_relay_supported()](class_multiplayerpeer.md), allowing the upper [MultiplayerAPI](class_multiplayerapi.md) layer to perform peer exchange and packet relaying.

You can optionally specify a `channels_config` array of [TransferMode](class_multiplayerpeer.md) which will be used to create extra channels (WebRTC only supports one transfer mode per channel).

----

[Dictionary](class_dictionary.md) **get_peer**(peer_id\: [int](class_int.md)) [🔗](class_webrtcmultiplayerpeer.md)

Returns a dictionary representation of the peer with given `peer_id` with three keys. `"connection"` containing the [WebRTCPeerConnection](class_webrtcpeerconnection.md) to this peer, `"channels"` an array of three [WebRTCDataChannel](class_webrtcdatachannel.md), and `"connected"` a boolean representing if the peer connection is currently connected (all three channels are open).

----

[Dictionary](class_dictionary.md) **get_peers**() [🔗](class_webrtcmultiplayerpeer.md)

Returns a dictionary which keys are the peer ids and values the peer representation as in [get_peer()](class_webrtcmultiplayerpeer.md).

----

[bool](class_bool.md) **has_peer**(peer_id\: [int](class_int.md)) [🔗](class_webrtcmultiplayerpeer.md)

Returns `true` if the given `peer_id` is in the peers map (it might not be connected though).

----

|void| **remove_peer**(peer_id\: [int](class_int.md)) [🔗](class_webrtcmultiplayerpeer.md)

Remove the peer with given `peer_id` from the mesh. If the peer was connected, and [MultiplayerPeer.peer_connected](class_multiplayerpeer.md) was emitted for it, then [MultiplayerPeer.peer_disconnected](class_multiplayerpeer.md) will be emitted.
