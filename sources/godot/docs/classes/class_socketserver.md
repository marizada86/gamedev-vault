---
title: "SocketServer"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_socketserver.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_socketserver.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_socketserver.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5d0661b5d8b4ed4509089e1a911b3782703b97248a060c37660ac5a90ebd96da
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# SocketServer

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [TCPServer](class_tcpserver.md), [UDSServer](class_udsserver.md)

An abstract class for servers based on sockets.

## Description

A socket server.

## Methods

| [bool](class_bool.md) | [is_connection_available](class_socketserver.md)() \|const\| |
| --- | --- |
| [bool](class_bool.md) | [is_listening](class_socketserver.md)() \|const\| |
| \|void\| | [stop](class_socketserver.md)() |
| [StreamPeerSocket](class_streampeersocket.md) | [take_socket_connection](class_socketserver.md)() |

----

## Method Descriptions

[bool](class_bool.md) **is_connection_available**() |const| [🔗](class_socketserver.md)

Returns `true` if a connection is available for taking.

----

[bool](class_bool.md) **is_listening**() |const| [🔗](class_socketserver.md)

Returns `true` if the server is currently listening for connections.

----

|void| **stop**() [🔗](class_socketserver.md)

Stops listening.

----

[StreamPeerSocket](class_streampeersocket.md) **take_socket_connection**() [🔗](class_socketserver.md)

If a connection is available, returns a StreamPeerSocket with the connection.
