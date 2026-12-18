---
title: "ENetMultiplayerPeer"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_enetmultiplayerpeer.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_enetmultiplayerpeer.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_enetmultiplayerpeer.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 62ceb7b87bf98958961b2f7d22141f2821a762f0fe61e7d50e0696fb797f7653
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ENetMultiplayerPeer

**Inherits:** [MultiplayerPeer](class_multiplayerpeer.md) **<** [PacketPeer](class_packetpeer.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A MultiplayerPeer implementation using the [ENet](http://enet.bespin.org/index.html) library.

## Description

A MultiplayerPeer implementation that should be passed to [MultiplayerAPI.multiplayer_peer](class_multiplayerapi.md) after being initialized as either a client, server, or mesh. Events can then be handled by connecting to [MultiplayerAPI](class_multiplayerapi.md) signals. See [ENetConnection](class_enetconnection.md) for more information on the ENet library wrapper.

**Note:** ENet only uses UDP, not TCP. When forwarding the server port to make your server accessible on the public Internet, you only need to forward the server port in UDP. You can use the [UPNP](class_upnp.md) class to try to forward the server port automatically when starting the server.

## Tutorials

- [High-level multiplayer](../tutorials/networking/high_level_multiplayer.md)

- [API documentation on the ENet website](http://enet.bespin.org/usergroup0.html)

## Properties

| [ENetConnection](class_enetconnection.md) | [host](class_enetmultiplayerpeer.md) |
| --- | --- |

## Methods

| [Error](class_@globalscope.md) | [add_mesh_peer](class_enetmultiplayerpeer.md)(peer_id\: [int](class_int.md), host\: [ENetConnection](class_enetconnection.md)) |
| --- | --- |
| [Error](class_@globalscope.md) | [create_client](class_enetmultiplayerpeer.md)(address\: [String](class_string.md), port\: [int](class_int.md), channel_count\: [int](class_int.md) = 0, in_bandwidth\: [int](class_int.md) = 0, out_bandwidth\: [int](class_int.md) = 0, local_port\: [int](class_int.md) = 0) |
| [Error](class_@globalscope.md) | [create_mesh](class_enetmultiplayerpeer.md)(unique_id\: [int](class_int.md)) |
| [Error](class_@globalscope.md) | [create_server](class_enetmultiplayerpeer.md)(port\: [int](class_int.md), max_clients\: [int](class_int.md) = 32, max_channels\: [int](class_int.md) = 0, in_bandwidth\: [int](class_int.md) = 0, out_bandwidth\: [int](class_int.md) = 0) |
| [ENetPacketPeer](class_enetpacketpeer.md) | [get_peer](class_enetmultiplayerpeer.md)(id\: [int](class_int.md)) \|const\| |
| \|void\| | [set_bind_ip](class_enetmultiplayerpeer.md)(ip\: [String](class_string.md)) |

----

## Property Descriptions

[ENetConnection](class_enetconnection.md) **host** [🔗](class_enetmultiplayerpeer.md)

- [ENetConnection](class_enetconnection.md) **get_host**()

The underlying [ENetConnection](class_enetconnection.md) created after [create_client()](class_enetmultiplayerpeer.md) and [create_server()](class_enetmultiplayerpeer.md).

----

## Method Descriptions

[Error](class_@globalscope.md) **add_mesh_peer**(peer_id\: [int](class_int.md), host\: [ENetConnection](class_enetconnection.md)) [🔗](class_enetmultiplayerpeer.md)

Add a new remote peer with the given `peer_id` connected to the given `host`.

**Note:** The `host` must have exactly one peer in the [ENetPacketPeer.STATE_CONNECTED](class_enetpacketpeer.md) state.

----

[Error](class_@globalscope.md) **create_client**(address\: [String](class_string.md), port\: [int](class_int.md), channel_count\: [int](class_int.md) = 0, in_bandwidth\: [int](class_int.md) = 0, out_bandwidth\: [int](class_int.md) = 0, local_port\: [int](class_int.md) = 0) [🔗](class_enetmultiplayerpeer.md)

Create client that connects to a server at `address` using specified `port`. The given address needs to be either a fully qualified domain name (e.g. `"www.example.com"`) or an IP address in IPv4 or IPv6 format (e.g. `"192.168.1.1"`). The `port` is the port the server is listening on. The `channel_count` parameter can be used to specify the number of ENet channels allocated for the connection. The `in_bandwidth` and `out_bandwidth` parameters can be used to limit the incoming and outgoing bandwidth to the given number of bytes per second. The default of 0 means unlimited bandwidth. Note that ENet will strategically drop packets on specific sides of a connection between peers to ensure the peer's bandwidth is not overwhelmed. The bandwidth parameters also determine the window size of a connection which limits the amount of reliable packets that may be in transit at any given time. Returns [@GlobalScope.OK](class_@globalscope.md) if a client was created, [@GlobalScope.ERR_ALREADY_IN_USE](class_@globalscope.md) if this ENetMultiplayerPeer instance already has an open connection (in which case you need to call [MultiplayerPeer.close()](class_multiplayerpeer.md) first) or [@GlobalScope.ERR_CANT_CREATE](class_@globalscope.md) if the client could not be created. If `local_port` is specified, the client will also listen to the given port; this is useful for some NAT traversal techniques.

----

[Error](class_@globalscope.md) **create_mesh**(unique_id\: [int](class_int.md)) [🔗](class_enetmultiplayerpeer.md)

Initialize this [MultiplayerPeer](class_multiplayerpeer.md) in mesh mode. The provided `unique_id` will be used as the local peer network unique ID once assigned as the [MultiplayerAPI.multiplayer_peer](class_multiplayerapi.md). In the mesh configuration you will need to set up each new peer manually using [ENetConnection](class_enetconnection.md) before calling [add_mesh_peer()](class_enetmultiplayerpeer.md). While this technique is more advanced, it allows for better control over the connection process (e.g. when dealing with NAT punch-through) and for better distribution of the network load (which would otherwise be more taxing on the server).

----

[Error](class_@globalscope.md) **create_server**(port\: [int](class_int.md), max_clients\: [int](class_int.md) = 32, max_channels\: [int](class_int.md) = 0, in_bandwidth\: [int](class_int.md) = 0, out_bandwidth\: [int](class_int.md) = 0) [🔗](class_enetmultiplayerpeer.md)

Create server that listens to connections via `port`. The port needs to be an available, unused port between 0 and 65535. Note that ports below 1024 are privileged and may require elevated permissions depending on the platform. To change the interface the server listens on, use [set_bind_ip()](class_enetmultiplayerpeer.md). The default IP is the wildcard `"*"`, which listens on all available interfaces. `max_clients` is the maximum number of clients that are allowed at once, any number up to 4095 may be used, although the achievable number of simultaneous clients may be far lower and depends on the application. For additional details on the bandwidth parameters, see [create_client()](class_enetmultiplayerpeer.md). Returns [@GlobalScope.OK](class_@globalscope.md) if a server was created, [@GlobalScope.ERR_ALREADY_IN_USE](class_@globalscope.md) if this ENetMultiplayerPeer instance already has an open connection (in which case you need to call [MultiplayerPeer.close()](class_multiplayerpeer.md) first) or [@GlobalScope.ERR_CANT_CREATE](class_@globalscope.md) if the server could not be created.

----

[ENetPacketPeer](class_enetpacketpeer.md) **get_peer**(id\: [int](class_int.md)) |const| [🔗](class_enetmultiplayerpeer.md)

Returns the [ENetPacketPeer](class_enetpacketpeer.md) associated to the given `id`.

----

|void| **set_bind_ip**(ip\: [String](class_string.md)) [🔗](class_enetmultiplayerpeer.md)

The IP used when creating a server. This is set to the wildcard `"*"` by default, which binds to all available interfaces. The given IP needs to be in IPv4 or IPv6 address format, for example: `"192.168.1.1"`.
