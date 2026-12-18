---
title: "TCPServer"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_tcpserver.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_tcpserver.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_tcpserver.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 250d36b238129428304e6c69aad14818c8830c830fd8c459e9b7f494a9b93d51
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# TCPServer

**Inherits:** [SocketServer](class_socketserver.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A TCP server.

## Description

A TCP server. Listens to connections on a port and returns a [StreamPeerTCP](class_streampeertcp.md) when it gets an incoming connection.

**Note:** When exporting to Android, make sure to enable the `INTERNET` permission in the Android export preset before exporting the project or using remote deploy. Otherwise, network communication of any kind will be blocked by Android.

## Methods

| [int](class_int.md) | [get_local_port](class_tcpserver.md)() \|const\| |
| --- | --- |
| [Error](class_@globalscope.md) | [listen](class_tcpserver.md)(port\: [int](class_int.md), bind_address\: [String](class_string.md) = "*") |
| [StreamPeerTCP](class_streampeertcp.md) | [take_connection](class_tcpserver.md)() |

----

## Method Descriptions

[int](class_int.md) **get_local_port**() |const| [🔗](class_tcpserver.md)

Returns the local port this server is listening to.

----

[Error](class_@globalscope.md) **listen**(port\: [int](class_int.md), bind_address\: [String](class_string.md) = "*") [🔗](class_tcpserver.md)

Listen on the `port` binding to `bind_address`.

If `bind_address` is set as `"*"` (default), the server will listen on all available addresses (both IPv4 and IPv6).

If `bind_address` is set as `"0.0.0.0"` (for IPv4) or `"::"` (for IPv6), the server will listen on all available addresses matching that IP type.

If `bind_address` is set to any valid address (e.g. `"192.168.1.101"`, `"::1"`, etc.), the server will only listen on the interface with that address (or fail if no interface with the given address exists).

----

[StreamPeerTCP](class_streampeertcp.md) **take_connection**() [🔗](class_tcpserver.md)

If a connection is available, returns a StreamPeerTCP with the connection.
