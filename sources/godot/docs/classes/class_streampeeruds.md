---
title: "StreamPeerUDS"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_streampeeruds.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_streampeeruds.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_streampeeruds.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: debb478216b118b2985486e288e3634bf8ec542bde4250b901c707dd4b26c4ea
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# StreamPeerUDS

**Inherits:** [StreamPeerSocket](class_streampeersocket.md) **<** [StreamPeer](class_streampeer.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A stream peer that handles UNIX Domain Socket (UDS) connections.

## Description

A stream peer that handles UNIX Domain Socket (UDS) connections. This object can be used to connect to UDS servers, or also is returned by a UDS server. Unix Domain Sockets provide inter-process communication on the same machine using the filesystem namespace.

**Note:** UNIX Domain Sockets are only available on UNIX-like systems (Linux, macOS, etc.) and are not supported on Windows.

## Methods

| [Error](class_@globalscope.md) | [bind](class_streampeeruds.md)(path\: [String](class_string.md)) |
| --- | --- |
| [Error](class_@globalscope.md) | [connect_to_host](class_streampeeruds.md)(path\: [String](class_string.md)) |
| [String](class_string.md) | [get_connected_path](class_streampeeruds.md)() \|const\| |

----

## Method Descriptions

[Error](class_@globalscope.md) **bind**(path\: [String](class_string.md)) [🔗](class_streampeeruds.md)

Opens the UDS socket, and binds it to the specified socket path.

This method is generally not needed, and only used to force the subsequent call to [connect_to_host()](class_streampeeruds.md) to use the specified `path` as the source address.

----

[Error](class_@globalscope.md) **connect_to_host**(path\: [String](class_string.md)) [🔗](class_streampeeruds.md)

Connects to the specified UNIX Domain Socket path. Returns [@GlobalScope.OK](class_@globalscope.md) on success.

----

[String](class_string.md) **get_connected_path**() |const| [🔗](class_streampeeruds.md)

Returns the socket path of this peer.
