---
title: "MultiplayerPeerExtension"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_multiplayerpeerextension.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_multiplayerpeerextension.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_multiplayerpeerextension.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 41ee6f291cd8b52990d501fa49c99dada75b07dee6df6c15822633abec900b8b
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# MultiplayerPeerExtension

**Inherits:** [MultiplayerPeer](class_multiplayerpeer.md) **<** [PacketPeer](class_packetpeer.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Class that can be inherited to implement custom multiplayer API networking layers via GDExtension.

## Description

This class is designed to be inherited from a GDExtension plugin to implement custom networking layers for the multiplayer API (such as WebRTC). All the methods below **must** be implemented to have a working custom multiplayer implementation. See also [MultiplayerAPI](class_multiplayerapi.md).

## Methods

| \|void\| | [_close](class_multiplayerpeerextension.md)() \|virtual\| \|required\| |
| --- | --- |
| \|void\| | [_disconnect_peer](class_multiplayerpeerextension.md)(peer\: [int](class_int.md), force\: [bool](class_bool.md)) \|virtual\| \|required\| |
| [int](class_int.md) | [_get_available_packet_count](class_multiplayerpeerextension.md)() \|virtual\| \|required\| \|const\| |
| [ConnectionStatus](class_multiplayerpeer.md) | [_get_connection_status](class_multiplayerpeerextension.md)() \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_get_max_packet_size](class_multiplayerpeerextension.md)() \|virtual\| \|required\| \|const\| |
| [Error](class_@globalscope.md) | [_get_packet](class_multiplayerpeerextension.md)(r_buffer\: `const uint8_t **`, r_buffer_size\: `int32_t*`) \|virtual\| |
| [int](class_int.md) | [_get_packet_channel](class_multiplayerpeerextension.md)() \|virtual\| \|required\| \|const\| |
| [TransferMode](class_multiplayerpeer.md) | [_get_packet_mode](class_multiplayerpeerextension.md)() \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_get_packet_peer](class_multiplayerpeerextension.md)() \|virtual\| \|required\| \|const\| |
| [PackedByteArray](class_packedbytearray.md) | [_get_packet_script](class_multiplayerpeerextension.md)() \|virtual\| |
| [int](class_int.md) | [_get_transfer_channel](class_multiplayerpeerextension.md)() \|virtual\| \|required\| \|const\| |
| [TransferMode](class_multiplayerpeer.md) | [_get_transfer_mode](class_multiplayerpeerextension.md)() \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_get_unique_id](class_multiplayerpeerextension.md)() \|virtual\| \|required\| \|const\| |
| [bool](class_bool.md) | [_is_refusing_new_connections](class_multiplayerpeerextension.md)() \|virtual\| \|const\| |
| [bool](class_bool.md) | [_is_server](class_multiplayerpeerextension.md)() \|virtual\| \|required\| \|const\| |
| [bool](class_bool.md) | [_is_server_relay_supported](class_multiplayerpeerextension.md)() \|virtual\| \|const\| |
| \|void\| | [_poll](class_multiplayerpeerextension.md)() \|virtual\| \|required\| |
| [Error](class_@globalscope.md) | [_put_packet](class_multiplayerpeerextension.md)(buffer\: `const uint8_t*`, buffer_size\: [int](class_int.md)) \|virtual\| |
| [Error](class_@globalscope.md) | [_put_packet_script](class_multiplayerpeerextension.md)(buffer\: [PackedByteArray](class_packedbytearray.md)) \|virtual\| |
| \|void\| | [_set_refuse_new_connections](class_multiplayerpeerextension.md)(enable\: [bool](class_bool.md)) \|virtual\| |
| \|void\| | [_set_target_peer](class_multiplayerpeerextension.md)(peer\: [int](class_int.md)) \|virtual\| \|required\| |
| \|void\| | [_set_transfer_channel](class_multiplayerpeerextension.md)(channel\: [int](class_int.md)) \|virtual\| \|required\| |
| \|void\| | [_set_transfer_mode](class_multiplayerpeerextension.md)(mode\: [TransferMode](class_multiplayerpeer.md)) \|virtual\| \|required\| |

----

## Method Descriptions

|void| **_close**() |virtual| |required| [🔗](class_multiplayerpeerextension.md)

Called when the multiplayer peer should be immediately closed (see [MultiplayerPeer.close()](class_multiplayerpeer.md)).

----

|void| **_disconnect_peer**(peer\: [int](class_int.md), force\: [bool](class_bool.md)) |virtual| |required| [🔗](class_multiplayerpeerextension.md)

Called when the connected `peer` should be forcibly disconnected (see [MultiplayerPeer.disconnect_peer()](class_multiplayerpeer.md)).

----

[int](class_int.md) **_get_available_packet_count**() |virtual| |required| |const| [🔗](class_multiplayerpeerextension.md)

Called when the available packet count is internally requested by the [MultiplayerAPI](class_multiplayerapi.md).

----

[ConnectionStatus](class_multiplayerpeer.md) **_get_connection_status**() |virtual| |required| |const| [🔗](class_multiplayerpeerextension.md)

Called when the connection status is requested on the [MultiplayerPeer](class_multiplayerpeer.md) (see [MultiplayerPeer.get_connection_status()](class_multiplayerpeer.md)).

----

[int](class_int.md) **_get_max_packet_size**() |virtual| |required| |const| [🔗](class_multiplayerpeerextension.md)

Called when the maximum allowed packet size (in bytes) is requested by the [MultiplayerAPI](class_multiplayerapi.md).

----

[Error](class_@globalscope.md) **_get_packet**(r_buffer\: `const uint8_t **`, r_buffer_size\: `int32_t*`) |virtual| [🔗](class_multiplayerpeerextension.md)

Called when a packet needs to be received by the [MultiplayerAPI](class_multiplayerapi.md), with `r_buffer_size` being the size of the binary `r_buffer` in bytes.

----

[int](class_int.md) **_get_packet_channel**() |virtual| |required| |const| [🔗](class_multiplayerpeerextension.md)

Called to get the channel over which the next available packet was received. See [MultiplayerPeer.get_packet_channel()](class_multiplayerpeer.md).

----

[TransferMode](class_multiplayerpeer.md) **_get_packet_mode**() |virtual| |required| |const| [🔗](class_multiplayerpeerextension.md)

Called to get the transfer mode the remote peer used to send the next available packet. See [MultiplayerPeer.get_packet_mode()](class_multiplayerpeer.md).

----

[int](class_int.md) **_get_packet_peer**() |virtual| |required| |const| [🔗](class_multiplayerpeerextension.md)

Called when the ID of the [MultiplayerPeer](class_multiplayerpeer.md) who sent the most recent packet is requested (see [MultiplayerPeer.get_packet_peer()](class_multiplayerpeer.md)).

----

[PackedByteArray](class_packedbytearray.md) **_get_packet_script**() |virtual| [🔗](class_multiplayerpeerextension.md)

Called when a packet needs to be received by the [MultiplayerAPI](class_multiplayerapi.md), if [_get_packet()](class_multiplayerpeerextension.md) isn't implemented. Use this when extending this class via GDScript.

----

[int](class_int.md) **_get_transfer_channel**() |virtual| |required| |const| [🔗](class_multiplayerpeerextension.md)

Called when the transfer channel to use is read on this [MultiplayerPeer](class_multiplayerpeer.md) (see [MultiplayerPeer.transfer_channel](class_multiplayerpeer.md)).

----

[TransferMode](class_multiplayerpeer.md) **_get_transfer_mode**() |virtual| |required| |const| [🔗](class_multiplayerpeerextension.md)

Called when the transfer mode to use is read on this [MultiplayerPeer](class_multiplayerpeer.md) (see [MultiplayerPeer.transfer_mode](class_multiplayerpeer.md)).

----

[int](class_int.md) **_get_unique_id**() |virtual| |required| |const| [🔗](class_multiplayerpeerextension.md)

Called when the unique ID of this [MultiplayerPeer](class_multiplayerpeer.md) is requested (see [MultiplayerPeer.get_unique_id()](class_multiplayerpeer.md)). The value must be between `1` and `2147483647`.

----

[bool](class_bool.md) **_is_refusing_new_connections**() |virtual| |const| [🔗](class_multiplayerpeerextension.md)

Called when the "refuse new connections" status is requested on this [MultiplayerPeer](class_multiplayerpeer.md) (see [MultiplayerPeer.refuse_new_connections](class_multiplayerpeer.md)).

----

[bool](class_bool.md) **_is_server**() |virtual| |required| |const| [🔗](class_multiplayerpeerextension.md)

Called when the "is server" status is requested on the [MultiplayerAPI](class_multiplayerapi.md). See [MultiplayerAPI.is_server()](class_multiplayerapi.md).

----

[bool](class_bool.md) **_is_server_relay_supported**() |virtual| |const| [🔗](class_multiplayerpeerextension.md)

Called to check if the server can act as a relay in the current configuration. See [MultiplayerPeer.is_server_relay_supported()](class_multiplayerpeer.md).

----

|void| **_poll**() |virtual| |required| [🔗](class_multiplayerpeerextension.md)

Called when the [MultiplayerAPI](class_multiplayerapi.md) is polled. See [MultiplayerAPI.poll()](class_multiplayerapi.md).

----

[Error](class_@globalscope.md) **_put_packet**(buffer\: `const uint8_t*`, buffer_size\: [int](class_int.md)) |virtual| [🔗](class_multiplayerpeerextension.md)

Called when a packet needs to be sent by the [MultiplayerAPI](class_multiplayerapi.md), with `buffer_size` being the size of the binary `buffer` in bytes.

----

[Error](class_@globalscope.md) **_put_packet_script**(buffer\: [PackedByteArray](class_packedbytearray.md)) |virtual| [🔗](class_multiplayerpeerextension.md)

Called when a packet needs to be sent by the [MultiplayerAPI](class_multiplayerapi.md), if [_put_packet()](class_multiplayerpeerextension.md) isn't implemented. Use this when extending this class via GDScript.

----

|void| **_set_refuse_new_connections**(enable\: [bool](class_bool.md)) |virtual| [🔗](class_multiplayerpeerextension.md)

Called when the "refuse new connections" status is set on this [MultiplayerPeer](class_multiplayerpeer.md) (see [MultiplayerPeer.refuse_new_connections](class_multiplayerpeer.md)).

----

|void| **_set_target_peer**(peer\: [int](class_int.md)) |virtual| |required| [🔗](class_multiplayerpeerextension.md)

Called when the target peer to use is set for this [MultiplayerPeer](class_multiplayerpeer.md) (see [MultiplayerPeer.set_target_peer()](class_multiplayerpeer.md)).

----

|void| **_set_transfer_channel**(channel\: [int](class_int.md)) |virtual| |required| [🔗](class_multiplayerpeerextension.md)

Called when the channel to use is set for this [MultiplayerPeer](class_multiplayerpeer.md) (see [MultiplayerPeer.transfer_channel](class_multiplayerpeer.md)).

----

|void| **_set_transfer_mode**(mode\: [TransferMode](class_multiplayerpeer.md)) |virtual| |required| [🔗](class_multiplayerpeerextension.md)

Called when the transfer mode is set on this [MultiplayerPeer](class_multiplayerpeer.md) (see [MultiplayerPeer.transfer_mode](class_multiplayerpeer.md)).
