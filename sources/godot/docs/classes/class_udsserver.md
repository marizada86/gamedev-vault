---
title: "UDSServer"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_udsserver.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_udsserver.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_udsserver.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: eb2f8fe55b50969a6003e6847700033b88e84533cdeb9a4315d194bfaaa277d4
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# UDSServer

**Inherits:** [SocketServer](class_socketserver.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A Unix Domain Socket (UDS) server.

## Description

A Unix Domain Socket (UDS) server. Listens to connections on a socket path and returns a [StreamPeerUDS](class_streampeeruds.md) when it gets an incoming connection. Unix Domain Sockets provide inter-process communication on the same machine using the filesystem namespace.

**Note:** Unix Domain Sockets are only available on Unix-like systems (Linux, macOS, etc.) and are not supported on Windows.

## Methods

| [Error](class_@globalscope.md) | [listen](class_udsserver.md)(path\: [String](class_string.md)) |
| --- | --- |
| [StreamPeerUDS](class_streampeeruds.md) | [take_connection](class_udsserver.md)() |

----

## Method Descriptions

[Error](class_@globalscope.md) **listen**(path\: [String](class_string.md)) [🔗](class_udsserver.md)

Listens on the socket at `path`. The socket file will be created at the specified path.

**Note:** The socket file must not already exist at the specified path. You may need to remove any existing socket file before calling this method.

----

[StreamPeerUDS](class_streampeeruds.md) **take_connection**() [🔗](class_udsserver.md)

If a connection is available, returns a StreamPeerUDS with the connection.
