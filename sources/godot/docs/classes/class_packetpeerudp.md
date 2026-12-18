---
title: "PacketPeerUDP"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_packetpeerudp.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_packetpeerudp.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_packetpeerudp.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ef98e914b86e7a8cac29332ab00afe9601847c7986c977adf694a6ae53c322b9
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PacketPeerUDP

**Inherits:** [PacketPeer](class_packetpeer.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

UDP packet peer.

## Description

UDP packet peer. Can be used to send and receive raw UDP packets as well as [Variant](class_variant.md)s.

**Example:** Send a packet:

```
var peer = PacketPeerUDP.new()

# Optionally, you can select the local port used to send the packet.
peer.bind(4444)

peer.set_dest_address("1.1.1.1", 4433)
peer.put_packet("hello".to_utf8_buffer())
```

**Example:** Listen for packets:

```
var peer

func _ready():
    peer = PacketPeerUDP.new()
    peer.bind(4433)

func _process(_delta):
    if peer.get_available_packet_count() > 0:
        var array_bytes = peer.get_packet()
        var packet_string = array_bytes.get_string_from_ascii()
        print("Received message: ", packet_string)
```

**Note:** When exporting to Android, make sure to enable the `INTERNET` permission in the Android export preset before exporting the project or using remote deploy. Otherwise, network communication of any kind will be blocked by Android.

## Methods

| [Error](class_@globalscope.md) | [bind](class_packetpeerudp.md)(port\: [int](class_int.md), bind_address\: [String](class_string.md) = "*", recv_buf_size\: [int](class_int.md) = 65536) |
| --- | --- |
| \|void\| | [close](class_packetpeerudp.md)() |
| [Error](class_@globalscope.md) | [connect_to_host](class_packetpeerudp.md)(host\: [String](class_string.md), port\: [int](class_int.md)) |
| [int](class_int.md) | [get_local_port](class_packetpeerudp.md)() \|const\| |
| [String](class_string.md) | [get_packet_ip](class_packetpeerudp.md)() \|const\| |
| [int](class_int.md) | [get_packet_port](class_packetpeerudp.md)() \|const\| |
| [bool](class_bool.md) | [is_bound](class_packetpeerudp.md)() \|const\| |
| [bool](class_bool.md) | [is_socket_connected](class_packetpeerudp.md)() \|const\| |
| [Error](class_@globalscope.md) | [join_multicast_group](class_packetpeerudp.md)(multicast_address\: [String](class_string.md), interface_name\: [String](class_string.md)) |
| [Error](class_@globalscope.md) | [leave_multicast_group](class_packetpeerudp.md)(multicast_address\: [String](class_string.md), interface_name\: [String](class_string.md)) |
| \|void\| | [set_broadcast_enabled](class_packetpeerudp.md)(enabled\: [bool](class_bool.md)) |
| [Error](class_@globalscope.md) | [set_dest_address](class_packetpeerudp.md)(host\: [String](class_string.md), port\: [int](class_int.md)) |
| [Error](class_@globalscope.md) | [wait](class_packetpeerudp.md)() |

----

## Method Descriptions

[Error](class_@globalscope.md) **bind**(port\: [int](class_int.md), bind_address\: [String](class_string.md) = "*", recv_buf_size\: [int](class_int.md) = 65536) [🔗](class_packetpeerudp.md)

Binds this **PacketPeerUDP** to the specified `port` and `bind_address` with a buffer size `recv_buf_size`, allowing it to receive incoming packets.

If `bind_address` is set to `"*"` (default), the peer will be bound on all available addresses (both IPv4 and IPv6).

If `bind_address` is set to `"0.0.0.0"` (for IPv4) or `"::"` (for IPv6), the peer will be bound to all available addresses matching that IP type.

If `bind_address` is set to any valid address (e.g. `"192.168.1.101"`, `"::1"`, etc.), the peer will only be bound to the interface with that address (or fail if no interface with the given address exists).

----

|void| **close**() [🔗](class_packetpeerudp.md)

Closes the **PacketPeerUDP**'s underlying UDP socket.

----

[Error](class_@globalscope.md) **connect_to_host**(host\: [String](class_string.md), port\: [int](class_int.md)) [🔗](class_packetpeerudp.md)

Calling this method connects this UDP peer to the given `host`/`port` pair. UDP is in reality connectionless, so this option only means that incoming packets from different addresses are automatically discarded, and that outgoing packets are always sent to the connected address (future calls to [set_dest_address()](class_packetpeerudp.md) are not allowed). This method does not send any data to the remote peer, to do that, use [PacketPeer.put_var()](class_packetpeer.md) or [PacketPeer.put_packet()](class_packetpeer.md) as usual. See also [UDPServer](class_udpserver.md).

**Note:** Connecting to the remote peer does not help to protect from malicious attacks like IP spoofing, etc. Think about using an encryption technique like TLS or DTLS if you feel like your application is transferring sensitive information.

----

[int](class_int.md) **get_local_port**() |const| [🔗](class_packetpeerudp.md)

Returns the local port to which this peer is bound.

----

[String](class_string.md) **get_packet_ip**() |const| [🔗](class_packetpeerudp.md)

Returns the IP of the remote peer that sent the last packet(that was received with [PacketPeer.get_packet()](class_packetpeer.md) or [PacketPeer.get_var()](class_packetpeer.md)).

----

[int](class_int.md) **get_packet_port**() |const| [🔗](class_packetpeerudp.md)

Returns the port of the remote peer that sent the last packet(that was received with [PacketPeer.get_packet()](class_packetpeer.md) or [PacketPeer.get_var()](class_packetpeer.md)).

----

[bool](class_bool.md) **is_bound**() |const| [🔗](class_packetpeerudp.md)

Returns whether this **PacketPeerUDP** is bound to an address and can receive packets.

----

[bool](class_bool.md) **is_socket_connected**() |const| [🔗](class_packetpeerudp.md)

Returns `true` if the UDP socket is open and has been connected to a remote address. See [connect_to_host()](class_packetpeerudp.md).

----

[Error](class_@globalscope.md) **join_multicast_group**(multicast_address\: [String](class_string.md), interface_name\: [String](class_string.md)) [🔗](class_packetpeerudp.md)

Joins the multicast group specified by `multicast_address` using the interface identified by `interface_name`.

You can join the same multicast group with multiple interfaces. Use [IP.get_local_interfaces()](class_ip.md) to know which are available.

**Note:** Some Android devices might require the `CHANGE_WIFI_MULTICAST_STATE` permission for multicast to work.

----

[Error](class_@globalscope.md) **leave_multicast_group**(multicast_address\: [String](class_string.md), interface_name\: [String](class_string.md)) [🔗](class_packetpeerudp.md)

Removes the interface identified by `interface_name` from the multicast group specified by `multicast_address`.

----

|void| **set_broadcast_enabled**(enabled\: [bool](class_bool.md)) [🔗](class_packetpeerudp.md)

Enable or disable sending of broadcast packets (e.g. `set_dest_address("255.255.255.255", 4343)`. This option is disabled by default.

**Note:** Some Android devices might require the `CHANGE_WIFI_MULTICAST_STATE` permission and this option to be enabled to receive broadcast packets too.

----

[Error](class_@globalscope.md) **set_dest_address**(host\: [String](class_string.md), port\: [int](class_int.md)) [🔗](class_packetpeerudp.md)

Sets the destination address and port for sending packets and variables. A hostname will be resolved using DNS if needed.

**Note:** [set_broadcast_enabled()](class_packetpeerudp.md) must be enabled before sending packets to a broadcast address (e.g. `255.255.255.255`).

----

[Error](class_@globalscope.md) **wait**() [🔗](class_packetpeerudp.md)

Waits for a packet to arrive on the bound address. See [bind()](class_packetpeerudp.md).

**Note:** [wait()](class_packetpeerudp.md) can't be interrupted once it has been called. This can be worked around by allowing the other party to send a specific "death pill" packet like this:

```gdscript
socket = PacketPeerUDP.new()
# Server
socket.set_dest_address("127.0.0.1", 789)
socket.put_packet("Time to stop".to_ascii_buffer())

# Client
while socket.wait() == OK:
    var data = socket.get_packet().get_string_from_ascii()
    if data == "Time to stop":
        return
```

```csharp
var socket = new PacketPeerUdp();
// Server
socket.SetDestAddress("127.0.0.1", 789);
socket.PutPacket("Time to stop".ToAsciiBuffer());

// Client
while (socket.Wait() == OK)
{
    string data = socket.GetPacket().GetStringFromASCII();
    if (data == "Time to stop")
    {
        return;
    }
}
```
