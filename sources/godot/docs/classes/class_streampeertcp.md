---
title: "StreamPeerTCP"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_streampeertcp.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_streampeertcp.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_streampeertcp.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 561203479801ad698a6c7b4f5aa466a0977f493cc9821b2c118e8328de8cdcf1
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# StreamPeerTCP

**Inherits:** [StreamPeerSocket](class_streampeersocket.md) **<** [StreamPeer](class_streampeer.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A stream peer that handles TCP connections.

## Description

A stream peer that handles TCP connections. This object can be used to connect to TCP servers, or also is returned by a TCP server.

**Note:** When exporting to Android, make sure to enable the `INTERNET` permission in the Android export preset before exporting the project or using remote deploy. Otherwise, network communication of any kind will be blocked by Android.

## Methods

| [Error](class_@globalscope.md) | [bind](class_streampeertcp.md)(port\: [int](class_int.md), host\: [String](class_string.md) = "*") |
| --- | --- |
| [Error](class_@globalscope.md) | [connect_to_host](class_streampeertcp.md)(host\: [String](class_string.md), port\: [int](class_int.md)) |
| [String](class_string.md) | [get_connected_host](class_streampeertcp.md)() \|const\| |
| [int](class_int.md) | [get_connected_port](class_streampeertcp.md)() \|const\| |
| [int](class_int.md) | [get_local_port](class_streampeertcp.md)() \|const\| |
| \|void\| | [set_no_delay](class_streampeertcp.md)(enabled\: [bool](class_bool.md)) |

----

## Method Descriptions

[Error](class_@globalscope.md) **bind**(port\: [int](class_int.md), host\: [String](class_string.md) = "*") [🔗](class_streampeertcp.md)

Opens the TCP socket, and binds it to the specified local address.

This method is generally not needed, and only used to force the subsequent call to [connect_to_host()](class_streampeertcp.md) to use the specified `host` and `port` as source address. This can be desired in some NAT punchthrough techniques, or when forcing the source network interface.

----

[Error](class_@globalscope.md) **connect_to_host**(host\: [String](class_string.md), port\: [int](class_int.md)) [🔗](class_streampeertcp.md)

Connects to the specified `host:port` pair. A hostname will be resolved if valid. Returns [@GlobalScope.OK](class_@globalscope.md) on success.

----

[String](class_string.md) **get_connected_host**() |const| [🔗](class_streampeertcp.md)

Returns the IP of this peer.

----

[int](class_int.md) **get_connected_port**() |const| [🔗](class_streampeertcp.md)

Returns the port of this peer.

----

[int](class_int.md) **get_local_port**() |const| [🔗](class_streampeertcp.md)

Returns the local port to which this peer is bound.

----

|void| **set_no_delay**(enabled\: [bool](class_bool.md)) [🔗](class_streampeertcp.md)

If `enabled` is `true`, packets will be sent immediately. If `enabled` is `false` (the default), packet transfers will be delayed and combined using [Nagle's algorithm](https://en.wikipedia.org/wiki/Nagle%27s_algorithm).

**Note:** It's recommended to leave this disabled for applications that send large packets or need to transfer a lot of data, as enabling this can decrease the total available bandwidth.
