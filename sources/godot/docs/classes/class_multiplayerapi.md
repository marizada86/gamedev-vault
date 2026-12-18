---
title: "MultiplayerAPI"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_multiplayerapi.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_multiplayerapi.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_multiplayerapi.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: cf3eee1ea34505eab165fd4e3fd7f7ec824b7a97d0e202fb80b4c59562755ff0
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# MultiplayerAPI

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [MultiplayerAPIExtension](class_multiplayerapiextension.md), [SceneMultiplayer](class_scenemultiplayer.md)

High-level multiplayer API interface.

## Description

Base class for high-level multiplayer API implementations. See also [MultiplayerPeer](class_multiplayerpeer.md).

By default, [SceneTree](class_scenetree.md) has a reference to an implementation of this class and uses it to provide multiplayer capabilities (i.e. RPCs) across the whole scene.

It is possible to override the MultiplayerAPI instance used by specific tree branches by calling the [SceneTree.set_multiplayer()](class_scenetree.md) method, effectively allowing to run both client and server in the same scene.

It is also possible to extend or replace the default implementation via scripting or native extensions. See [MultiplayerAPIExtension](class_multiplayerapiextension.md) for details about extensions, [SceneMultiplayer](class_scenemultiplayer.md) for the details about the default implementation.

## Properties

| [MultiplayerPeer](class_multiplayerpeer.md) | [multiplayer_peer](class_multiplayerapi.md) |
| --- | --- |

## Methods

| [MultiplayerAPI](class_multiplayerapi.md) | [create_default_interface](class_multiplayerapi.md)() \|static\| |
| --- | --- |
| [StringName](class_stringname.md) | [get_default_interface](class_multiplayerapi.md)() \|static\| |
| [PackedInt32Array](class_packedint32array.md) | [get_peers](class_multiplayerapi.md)() |
| [int](class_int.md) | [get_remote_sender_id](class_multiplayerapi.md)() |
| [int](class_int.md) | [get_unique_id](class_multiplayerapi.md)() |
| [bool](class_bool.md) | [has_multiplayer_peer](class_multiplayerapi.md)() |
| [bool](class_bool.md) | [is_server](class_multiplayerapi.md)() |
| [Error](class_@globalscope.md) | [object_configuration_add](class_multiplayerapi.md)(object\: [Object](class_object.md), configuration\: [Variant](class_variant.md)) |
| [Error](class_@globalscope.md) | [object_configuration_remove](class_multiplayerapi.md)(object\: [Object](class_object.md), configuration\: [Variant](class_variant.md)) |
| [Error](class_@globalscope.md) | [poll](class_multiplayerapi.md)() |
| [Error](class_@globalscope.md) | [rpc](class_multiplayerapi.md)(peer\: [int](class_int.md), object\: [Object](class_object.md), method\: [StringName](class_stringname.md), arguments\: [Array](class_array.md) = []) |
| \|void\| | [set_default_interface](class_multiplayerapi.md)(interface_name\: [StringName](class_stringname.md)) \|static\| |

----

## Signals

**connected_to_server**() [🔗](class_multiplayerapi.md)

Emitted when this MultiplayerAPI's [multiplayer_peer](class_multiplayerapi.md) successfully connected to a server. Only emitted on clients.

----

**connection_failed**() [🔗](class_multiplayerapi.md)

Emitted when this MultiplayerAPI's [multiplayer_peer](class_multiplayerapi.md) fails to establish a connection to a server. Only emitted on clients.

----

**peer_connected**(id\: [int](class_int.md)) [🔗](class_multiplayerapi.md)

Emitted when this MultiplayerAPI's [multiplayer_peer](class_multiplayerapi.md) connects with a new peer. ID is the peer ID of the new peer. Clients get notified when other clients connect to the same server. Upon connecting to a server, a client also receives this signal for the server (with ID being 1).

----

**peer_disconnected**(id\: [int](class_int.md)) [🔗](class_multiplayerapi.md)

Emitted when this MultiplayerAPI's [multiplayer_peer](class_multiplayerapi.md) disconnects from a peer. Clients get notified when other clients disconnect from the same server.

----

**server_disconnected**() [🔗](class_multiplayerapi.md)

Emitted when this MultiplayerAPI's [multiplayer_peer](class_multiplayerapi.md) disconnects from server. Only emitted on clients.

----

## Enumerations

enum **RPCMode**: [🔗](class_multiplayerapi.md)

[RPCMode](class_multiplayerapi.md) **RPC_MODE_DISABLED** = `0`

Used with [Node.rpc_config()](class_node.md) to disable a method or property for all RPC calls, making it unavailable. Default for all methods.

[RPCMode](class_multiplayerapi.md) **RPC_MODE_ANY_PEER** = `1`

Used with [Node.rpc_config()](class_node.md) to set a method to be callable remotely by any peer. Analogous to the `@rpc("any_peer")` annotation. Calls are accepted from all remote peers, no matter if they are node's authority or not.

[RPCMode](class_multiplayerapi.md) **RPC_MODE_AUTHORITY** = `2`

Used with [Node.rpc_config()](class_node.md) to set a method to be callable remotely only by the current multiplayer authority (which is the server by default). Analogous to the `@rpc("authority")` annotation. See [Node.set_multiplayer_authority()](class_node.md).

----

## Property Descriptions

[MultiplayerPeer](class_multiplayerpeer.md) **multiplayer_peer** [🔗](class_multiplayerapi.md)

- |void| **set_multiplayer_peer**(value\: [MultiplayerPeer](class_multiplayerpeer.md))
- [MultiplayerPeer](class_multiplayerpeer.md) **get_multiplayer_peer**()

The peer object to handle the RPC system (effectively enabling networking when set). Depending on the peer itself, the MultiplayerAPI will become a network server (check with [is_server()](class_multiplayerapi.md)) and will set root node's network mode to authority, or it will become a regular client peer. All child nodes are set to inherit the network mode by default. Handling of networking-related events (connection, disconnection, new clients) is done by connecting to MultiplayerAPI's signals.

----

## Method Descriptions

[MultiplayerAPI](class_multiplayerapi.md) **create_default_interface**() |static| [🔗](class_multiplayerapi.md)

Returns a new instance of the default MultiplayerAPI.

----

[StringName](class_stringname.md) **get_default_interface**() |static| [🔗](class_multiplayerapi.md)

Returns the default MultiplayerAPI implementation class name. This is usually `"SceneMultiplayer"` when [SceneMultiplayer](class_scenemultiplayer.md) is available. See [set_default_interface()](class_multiplayerapi.md).

----

[PackedInt32Array](class_packedint32array.md) **get_peers**() [🔗](class_multiplayerapi.md)

Returns the peer IDs of all connected peers of this MultiplayerAPI's [multiplayer_peer](class_multiplayerapi.md).

----

[int](class_int.md) **get_remote_sender_id**() [🔗](class_multiplayerapi.md)

Returns the sender's peer ID for the RPC currently being executed.

**Note:** This method returns `0` when called outside of an RPC. As such, the original peer ID may be lost when code execution is delayed (such as with GDScript's `await` keyword).

----

[int](class_int.md) **get_unique_id**() [🔗](class_multiplayerapi.md)

Returns the unique peer ID of this MultiplayerAPI's [multiplayer_peer](class_multiplayerapi.md).

----

[bool](class_bool.md) **has_multiplayer_peer**() [🔗](class_multiplayerapi.md)

Returns `true` if there is a [multiplayer_peer](class_multiplayerapi.md) set.

----

[bool](class_bool.md) **is_server**() [🔗](class_multiplayerapi.md)

Returns `true` if this MultiplayerAPI's [multiplayer_peer](class_multiplayerapi.md) is valid and in server mode (listening for connections).

----

[Error](class_@globalscope.md) **object_configuration_add**(object\: [Object](class_object.md), configuration\: [Variant](class_variant.md)) [🔗](class_multiplayerapi.md)

Notifies the MultiplayerAPI of a new `configuration` for the given `object`. This method is used internally by [SceneTree](class_scenetree.md) to configure the root path for this MultiplayerAPI (passing `null` and a valid [NodePath](class_nodepath.md) as `configuration`). This method can be further used by MultiplayerAPI implementations to provide additional features, refer to specific implementation (e.g. [SceneMultiplayer](class_scenemultiplayer.md)) for details on how they use it.

**Note:** This method is mostly relevant when extending or overriding the MultiplayerAPI behavior via [MultiplayerAPIExtension](class_multiplayerapiextension.md).

----

[Error](class_@globalscope.md) **object_configuration_remove**(object\: [Object](class_object.md), configuration\: [Variant](class_variant.md)) [🔗](class_multiplayerapi.md)

Notifies the MultiplayerAPI to remove a `configuration` for the given `object`. This method is used internally by [SceneTree](class_scenetree.md) to configure the root path for this MultiplayerAPI (passing `null` and an empty [NodePath](class_nodepath.md) as `configuration`). This method can be further used by MultiplayerAPI implementations to provide additional features, refer to specific implementation (e.g. [SceneMultiplayer](class_scenemultiplayer.md)) for details on how they use it.

**Note:** This method is mostly relevant when extending or overriding the MultiplayerAPI behavior via [MultiplayerAPIExtension](class_multiplayerapiextension.md).

----

[Error](class_@globalscope.md) **poll**() [🔗](class_multiplayerapi.md)

Method used for polling the MultiplayerAPI. You only need to worry about this if you set [SceneTree.multiplayer_poll](class_scenetree.md) to `false`. By default, [SceneTree](class_scenetree.md) will poll its MultiplayerAPI(s) for you.

**Note:** This method results in RPCs being called, so they will be executed in the same context of this function (e.g. `_process`, `physics`, [Thread](class_thread.md)).

----

[Error](class_@globalscope.md) **rpc**(peer\: [int](class_int.md), object\: [Object](class_object.md), method\: [StringName](class_stringname.md), arguments\: [Array](class_array.md) = []) [🔗](class_multiplayerapi.md)

Sends an RPC to the target `peer`. The given `method` will be called on the remote `object` with the provided `arguments`. The RPC may also be called locally depending on the implementation and RPC configuration. See [Node.rpc()](class_node.md) and [Node.rpc_config()](class_node.md).

**Note:** Prefer using [Node.rpc()](class_node.md), [Node.rpc_id()](class_node.md), or `my_method.rpc(peer, arg1, arg2, ...)` (in GDScript), since they are faster. This method is mostly useful in conjunction with [MultiplayerAPIExtension](class_multiplayerapiextension.md) when extending or replacing the multiplayer capabilities.

----

|void| **set_default_interface**(interface_name\: [StringName](class_stringname.md)) |static| [🔗](class_multiplayerapi.md)

Sets the default MultiplayerAPI implementation class. This method can be used by modules and extensions to configure which implementation will be used by [SceneTree](class_scenetree.md) when the engine starts.
