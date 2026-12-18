---
title: "StreamPeerTLS"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_streampeertls.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_streampeertls.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_streampeertls.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 959ab1e4d42609e8509d94ce62ecef7dd8cd8994888a77b7bb37f8c771429e2b
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# StreamPeerTLS

**Inherits:** [StreamPeer](class_streampeer.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A stream peer that handles TLS connections.

## Description

A stream peer that handles TLS connections. This object can be used to connect to a TLS server or accept a single TLS client connection.

**Note:** When exporting to Android, make sure to enable the `INTERNET` permission in the Android export preset before exporting the project or using remote deploy. Otherwise, network communication of any kind will be blocked by Android.

## Tutorials

- [TLS certificates](../tutorials/networking/ssl_certificates.md)

## Methods

| [Error](class_@globalscope.md) | [accept_stream](class_streampeertls.md)(stream\: [StreamPeer](class_streampeer.md), server_options\: [TLSOptions](class_tlsoptions.md)) |
| --- | --- |
| [Error](class_@globalscope.md) | [connect_to_stream](class_streampeertls.md)(stream\: [StreamPeer](class_streampeer.md), common_name\: [String](class_string.md), client_options\: [TLSOptions](class_tlsoptions.md) = null) |
| \|void\| | [disconnect_from_stream](class_streampeertls.md)() |
| [Status](class_streampeertls.md) | [get_status](class_streampeertls.md)() \|const\| |
| [StreamPeer](class_streampeer.md) | [get_stream](class_streampeertls.md)() \|const\| |
| \|void\| | [poll](class_streampeertls.md)() |

----

## Enumerations

enum **Status**: [🔗](class_streampeertls.md)

[Status](class_streampeertls.md) **STATUS_DISCONNECTED** = `0`

A status representing a **StreamPeerTLS** that is disconnected.

[Status](class_streampeertls.md) **STATUS_HANDSHAKING** = `1`

A status representing a **StreamPeerTLS** during handshaking.

[Status](class_streampeertls.md) **STATUS_CONNECTED** = `2`

A status representing a **StreamPeerTLS** that is connected to a host.

[Status](class_streampeertls.md) **STATUS_ERROR** = `3`

A status representing a **StreamPeerTLS** in error state.

[Status](class_streampeertls.md) **STATUS_ERROR_HOSTNAME_MISMATCH** = `4`

An error status that shows a mismatch in the TLS certificate domain presented by the host and the domain requested for validation.

----

## Method Descriptions

[Error](class_@globalscope.md) **accept_stream**(stream\: [StreamPeer](class_streampeer.md), server_options\: [TLSOptions](class_tlsoptions.md)) [🔗](class_streampeertls.md)

Accepts a peer connection as a server using the given `server_options`. See [TLSOptions.server()](class_tlsoptions.md).

----

[Error](class_@globalscope.md) **connect_to_stream**(stream\: [StreamPeer](class_streampeer.md), common_name\: [String](class_string.md), client_options\: [TLSOptions](class_tlsoptions.md) = null) [🔗](class_streampeertls.md)

Connects to a peer using an underlying [StreamPeer](class_streampeer.md) `stream` and verifying the remote certificate is correctly signed for the given `common_name`. You can pass the optional `client_options` parameter to customize the trusted certification authorities, or disable the common name verification. See [TLSOptions.client()](class_tlsoptions.md) and [TLSOptions.client_unsafe()](class_tlsoptions.md).

----

|void| **disconnect_from_stream**() [🔗](class_streampeertls.md)

Disconnects from host.

----

[Status](class_streampeertls.md) **get_status**() |const| [🔗](class_streampeertls.md)

Returns the status of the connection.

----

[StreamPeer](class_streampeer.md) **get_stream**() |const| [🔗](class_streampeertls.md)

Returns the underlying [StreamPeer](class_streampeer.md) connection, used in [accept_stream()](class_streampeertls.md) or [connect_to_stream()](class_streampeertls.md).

----

|void| **poll**() [🔗](class_streampeertls.md)

Poll the connection to check for incoming bytes. Call this right before [StreamPeer.get_available_bytes()](class_streampeer.md) for it to work properly.
