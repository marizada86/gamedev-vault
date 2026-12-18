---
title: "PacketPeerDTLS"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_packetpeerdtls.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_packetpeerdtls.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_packetpeerdtls.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2b4264d05040edadd2d631cf446f3cdb8bf47abb01558155cb01059c3a006547
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PacketPeerDTLS

**Inherits:** [PacketPeer](class_packetpeer.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

DTLS packet peer.

## Description

This class represents a DTLS peer connection. It can be used to connect to a DTLS server, and is returned by [DTLSServer.take_connection()](class_dtlsserver.md).

**Note:** When exporting to Android, make sure to enable the `INTERNET` permission in the Android export preset before exporting the project or using remote deploy. Otherwise, network communication of any kind will be blocked by Android.

**Warning:** TLS certificate revocation and certificate pinning are currently not supported. Revoked certificates are accepted as long as they are otherwise valid. If this is a concern, you may want to use automatically managed certificates with a short validity period.

## Methods

| [Error](class_@globalscope.md) | [connect_to_peer](class_packetpeerdtls.md)(packet_peer\: [PacketPeerUDP](class_packetpeerudp.md), hostname\: [String](class_string.md), client_options\: [TLSOptions](class_tlsoptions.md) = null) |
| --- | --- |
| \|void\| | [disconnect_from_peer](class_packetpeerdtls.md)() |
| [Status](class_packetpeerdtls.md) | [get_status](class_packetpeerdtls.md)() \|const\| |
| \|void\| | [poll](class_packetpeerdtls.md)() |

----

## Enumerations

enum **Status**: [🔗](class_packetpeerdtls.md)

[Status](class_packetpeerdtls.md) **STATUS_DISCONNECTED** = `0`

A status representing a **PacketPeerDTLS** that is disconnected.

[Status](class_packetpeerdtls.md) **STATUS_HANDSHAKING** = `1`

A status representing a **PacketPeerDTLS** that is currently performing the handshake with a remote peer.

[Status](class_packetpeerdtls.md) **STATUS_CONNECTED** = `2`

A status representing a **PacketPeerDTLS** that is connected to a remote peer.

[Status](class_packetpeerdtls.md) **STATUS_ERROR** = `3`

A status representing a **PacketPeerDTLS** in a generic error state.

[Status](class_packetpeerdtls.md) **STATUS_ERROR_HOSTNAME_MISMATCH** = `4`

An error status that shows a mismatch in the DTLS certificate domain presented by the host and the domain requested for validation.

----

## Method Descriptions

[Error](class_@globalscope.md) **connect_to_peer**(packet_peer\: [PacketPeerUDP](class_packetpeerudp.md), hostname\: [String](class_string.md), client_options\: [TLSOptions](class_tlsoptions.md) = null) [🔗](class_packetpeerdtls.md)

Connects a `packet_peer` beginning the DTLS handshake using the underlying [PacketPeerUDP](class_packetpeerudp.md) which must be connected (see [PacketPeerUDP.connect_to_host()](class_packetpeerudp.md)). You can optionally specify the `client_options` to be used while verifying the TLS connections. See [TLSOptions.client()](class_tlsoptions.md) and [TLSOptions.client_unsafe()](class_tlsoptions.md).

----

|void| **disconnect_from_peer**() [🔗](class_packetpeerdtls.md)

Disconnects this peer, terminating the DTLS session.

----

[Status](class_packetpeerdtls.md) **get_status**() |const| [🔗](class_packetpeerdtls.md)

Returns the status of the connection.

----

|void| **poll**() [🔗](class_packetpeerdtls.md)

Poll the connection to check for incoming packets. Call this frequently to update the status and keep the connection working.
