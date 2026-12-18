---
title: "UDPServer"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_udpserver.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_udpserver.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_udpserver.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 140c3066a9100b5f1b916167e13fda5eae416e05d59385e06f65ae7c77cfad6b
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# UDPServer

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Helper class to implement a UDP server.

## Description

A simple server that opens a UDP socket and returns connected [PacketPeerUDP](class_packetpeerudp.md) upon receiving new packets. See also [PacketPeerUDP.connect_to_host()](class_packetpeerudp.md).

After starting the server ([listen()](class_udpserver.md)), you will need to [poll()](class_udpserver.md) it at regular intervals (e.g. inside [Node._process()](class_node.md)) for it to process new packets, delivering them to the appropriate [PacketPeerUDP](class_packetpeerudp.md), and taking new connections.

Below a small example of how it can be used:

```gdscript
# server_node.gd
class_name ServerNode
extends Node

var server = UDPServer.new()
var peers = []

func _ready():
    server.listen(4242)

func _process(delta):
    server.poll() # Important!
    if server.is_connection_available():
        var peer = server.take_connection()
        var packet = peer.get_packet()
        print("Accepted peer: %s:%s" % [peer.get_packet_ip(), peer.get_packet_port()])
        print("Received data: %s" % [packet.get_string_from_utf8()])
        # Reply so it knows we received the message.
        peer.put_packet(packet)
        # Keep a reference so we can keep contacting the remote peer.
        peers.append(peer)

    for i in range(0, peers.size()):
        pass # Do something with the connected peers.
```

```csharp
// ServerNode.cs
using Godot;
using System.Collections.Generic;

public partial class ServerNode : Node
{
    private UdpServer _server = new UdpServer();
    private List<PacketPeerUdp> _peers  = new List<PacketPeerUdp>();

    public override void _Ready()
    {
        _server.Listen(4242);
    }

    public override void _Process(double delta)
    {
        _server.Poll(); // Important!
        if (_server.IsConnectionAvailable())
        {
            PacketPeerUdp peer = _server.TakeConnection();
            byte[] packet = peer.GetPacket();
            GD.Print($"Accepted Peer: {peer.GetPacketIP()}:{peer.GetPacketPort()}");
            GD.Print($"Received Data: {packet.GetStringFromUtf8()}");
            // Reply so it knows we received the message.
            peer.PutPacket(packet);
            // Keep a reference so we can keep contacting the remote peer.
            _peers.Add(peer);
        }
        foreach (var peer in _peers)
        {
            // Do something with the peers.
        }
    }
}
```

```gdscript
# client_node.gd
class_name ClientNode
extends Node

var udp = PacketPeerUDP.new()
var connected = false

func _ready():
    udp.connect_to_host("127.0.0.1", 4242)

func _process(delta):
    if !connected:
        # Try to contact server
        udp.put_packet("The answer is... 42!".to_utf8_buffer())
    if udp.get_available_packet_count() > 0:
        print("Connected: %s" % udp.get_packet().get_string_from_utf8())
        connected = true
```

```csharp
// ClientNode.cs
using Godot;

public partial class ClientNode : Node
{
    private PacketPeerUdp _udp = new PacketPeerUdp();
    private bool _connected = false;

    public override void _Ready()
    {
        _udp.ConnectToHost("127.0.0.1", 4242);
    }

    public override void _Process(double delta)
    {
        if (!_connected)
        {
            // Try to contact server
            _udp.PutPacket("The Answer Is..42!".ToUtf8Buffer());
        }
        if (_udp.GetAvailablePacketCount() > 0)
        {
            GD.Print($"Connected: {_udp.GetPacket().GetStringFromUtf8()}");
            _connected = true;
        }
    }
}
```

## Properties

| [int](class_int.md) | [max_pending_connections](class_udpserver.md) | `16` |
| --- | --- | --- |

## Methods

| [int](class_int.md) | [get_local_port](class_udpserver.md)() \|const\| |
| --- | --- |
| [bool](class_bool.md) | [is_connection_available](class_udpserver.md)() \|const\| |
| [bool](class_bool.md) | [is_listening](class_udpserver.md)() \|const\| |
| [Error](class_@globalscope.md) | [listen](class_udpserver.md)(port\: [int](class_int.md), bind_address\: [String](class_string.md) = "*") |
| [Error](class_@globalscope.md) | [poll](class_udpserver.md)() |
| \|void\| | [stop](class_udpserver.md)() |
| [PacketPeerUDP](class_packetpeerudp.md) | [take_connection](class_udpserver.md)() |

----

## Property Descriptions

[int](class_int.md) **max_pending_connections** = `16` [🔗](class_udpserver.md)

- |void| **set_max_pending_connections**(value\: [int](class_int.md))
- [int](class_int.md) **get_max_pending_connections**()

Define the maximum number of pending connections, during [poll()](class_udpserver.md), any new pending connection exceeding that value will be automatically dropped. Setting this value to `0` effectively prevents any new pending connection to be accepted (e.g. when all your players have connected).

----

## Method Descriptions

[int](class_int.md) **get_local_port**() |const| [🔗](class_udpserver.md)

Returns the local port this server is listening to.

----

[bool](class_bool.md) **is_connection_available**() |const| [🔗](class_udpserver.md)

Returns `true` if a packet with a new address/port combination was received on the socket.

----

[bool](class_bool.md) **is_listening**() |const| [🔗](class_udpserver.md)

Returns `true` if the socket is open and listening on a port.

----

[Error](class_@globalscope.md) **listen**(port\: [int](class_int.md), bind_address\: [String](class_string.md) = "*") [🔗](class_udpserver.md)

Starts the server by opening a UDP socket listening on the given `port`. You can optionally specify a `bind_address` to only listen for packets sent to that address. See also [PacketPeerUDP.bind()](class_packetpeerudp.md).

----

[Error](class_@globalscope.md) **poll**() [🔗](class_udpserver.md)

Call this method at regular intervals (e.g. inside [Node._process()](class_node.md)) to process new packets. Any packet from a known address/port pair will be delivered to the appropriate [PacketPeerUDP](class_packetpeerudp.md), while any packet received from an unknown address/port pair will be added as a pending connection (see [is_connection_available()](class_udpserver.md) and [take_connection()](class_udpserver.md)). The maximum number of pending connections is defined via [max_pending_connections](class_udpserver.md).

----

|void| **stop**() [🔗](class_udpserver.md)

Stops the server, closing the UDP socket if open. Will close all connected [PacketPeerUDP](class_packetpeerudp.md) accepted via [take_connection()](class_udpserver.md) (remote peers will not be notified).

----

[PacketPeerUDP](class_packetpeerudp.md) **take_connection**() [🔗](class_udpserver.md)

Returns the first pending connection (connected to the appropriate address/port). Will return `null` if no new connection is available. See also [is_connection_available()](class_udpserver.md), [PacketPeerUDP.connect_to_host()](class_packetpeerudp.md).
