---
title: "StreamPeerSocket"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_streampeersocket.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_streampeersocket.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_streampeersocket.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8d97820556691fceeb0caa5cd170ea296f28b1ef6cf1b4ec8258e70fde2ed27c
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# StreamPeerSocket

**Inherits:** [StreamPeer](class_streampeer.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [StreamPeerTCP](class_streampeertcp.md), [StreamPeerUDS](class_streampeeruds.md)

Abstract base class for interacting with socket streams.

## Description

StreamPeerSocket is an abstract base class that defines common behavior for socket-based streams.

## Methods

| \|void\| | [disconnect_from_host](class_streampeersocket.md)() |
| --- | --- |
| [Status](class_streampeersocket.md) | [get_status](class_streampeersocket.md)() \|const\| |
| [Error](class_@globalscope.md) | [poll](class_streampeersocket.md)() |

----

## Enumerations

enum **Status**: [🔗](class_streampeersocket.md)

[Status](class_streampeersocket.md) **STATUS_NONE** = `0`

The initial status of the **StreamPeerSocket**. This is also the status after disconnecting.

[Status](class_streampeersocket.md) **STATUS_CONNECTING** = `1`

A status representing a **StreamPeerSocket** that is connecting to a host.

[Status](class_streampeersocket.md) **STATUS_CONNECTED** = `2`

A status representing a **StreamPeerSocket** that is connected to a host.

[Status](class_streampeersocket.md) **STATUS_ERROR** = `3`

A status representing a **StreamPeerSocket** in error state.

----

## Method Descriptions

|void| **disconnect_from_host**() [🔗](class_streampeersocket.md)

Disconnects from host.

----

[Status](class_streampeersocket.md) **get_status**() |const| [🔗](class_streampeersocket.md)

Returns the status of the connection.

----

[Error](class_@globalscope.md) **poll**() [🔗](class_streampeersocket.md)

Polls the socket, updating its state. See [get_status()](class_streampeersocket.md).
