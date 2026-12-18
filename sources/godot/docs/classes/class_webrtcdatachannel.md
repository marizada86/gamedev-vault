---
title: "WebRTCDataChannel"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_webrtcdatachannel.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_webrtcdatachannel.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_webrtcdatachannel.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1746b3f8f670aca4b9c37bfb297f611153360fd87f76759a6190c686f53d6ba8
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# WebRTCDataChannel

**Inherits:** [PacketPeer](class_packetpeer.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [WebRTCDataChannelExtension](class_webrtcdatachannelextension.md)

contribute

There is currently no description for this class. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!

## Properties

| [WriteMode](class_webrtcdatachannel.md) | [write_mode](class_webrtcdatachannel.md) | `1` |
| --- | --- | --- |

## Methods

| \|void\| | [close](class_webrtcdatachannel.md)() |
| --- | --- |
| [int](class_int.md) | [get_buffered_amount](class_webrtcdatachannel.md)() \|const\| |
| [int](class_int.md) | [get_id](class_webrtcdatachannel.md)() \|const\| |
| [String](class_string.md) | [get_label](class_webrtcdatachannel.md)() \|const\| |
| [int](class_int.md) | [get_max_packet_life_time](class_webrtcdatachannel.md)() \|const\| |
| [int](class_int.md) | [get_max_retransmits](class_webrtcdatachannel.md)() \|const\| |
| [String](class_string.md) | [get_protocol](class_webrtcdatachannel.md)() \|const\| |
| [ChannelState](class_webrtcdatachannel.md) | [get_ready_state](class_webrtcdatachannel.md)() \|const\| |
| [bool](class_bool.md) | [is_negotiated](class_webrtcdatachannel.md)() \|const\| |
| [bool](class_bool.md) | [is_ordered](class_webrtcdatachannel.md)() \|const\| |
| [Error](class_@globalscope.md) | [poll](class_webrtcdatachannel.md)() |
| [bool](class_bool.md) | [was_string_packet](class_webrtcdatachannel.md)() \|const\| |

----

## Enumerations

enum **WriteMode**: [🔗](class_webrtcdatachannel.md)

[WriteMode](class_webrtcdatachannel.md) **WRITE_MODE_TEXT** = `0`

Tells the channel to send data over this channel as text. An external peer (non-Godot) would receive this as a string.

[WriteMode](class_webrtcdatachannel.md) **WRITE_MODE_BINARY** = `1`

Tells the channel to send data over this channel as binary. An external peer (non-Godot) would receive this as array buffer or blob.

----

enum **ChannelState**: [🔗](class_webrtcdatachannel.md)

[ChannelState](class_webrtcdatachannel.md) **STATE_CONNECTING** = `0`

The channel was created, but it's still trying to connect.

[ChannelState](class_webrtcdatachannel.md) **STATE_OPEN** = `1`

The channel is currently open, and data can flow over it.

[ChannelState](class_webrtcdatachannel.md) **STATE_CLOSING** = `2`

The channel is being closed, no new messages will be accepted, but those already in queue will be flushed.

[ChannelState](class_webrtcdatachannel.md) **STATE_CLOSED** = `3`

The channel was closed, or connection failed.

----

## Property Descriptions

[WriteMode](class_webrtcdatachannel.md) **write_mode** = `1` [🔗](class_webrtcdatachannel.md)

- |void| **set_write_mode**(value\: [WriteMode](class_webrtcdatachannel.md))
- [WriteMode](class_webrtcdatachannel.md) **get_write_mode**()

The transfer mode to use when sending outgoing packet. Either text or binary.

----

## Method Descriptions

|void| **close**() [🔗](class_webrtcdatachannel.md)

Closes this data channel, notifying the other peer.

----

[int](class_int.md) **get_buffered_amount**() |const| [🔗](class_webrtcdatachannel.md)

Returns the number of bytes currently queued to be sent over this channel.

----

[int](class_int.md) **get_id**() |const| [🔗](class_webrtcdatachannel.md)

Returns the ID assigned to this channel during creation (or auto-assigned during negotiation).

If the channel is not negotiated out-of-band the ID will only be available after the connection is established (will return `65535` until then).

----

[String](class_string.md) **get_label**() |const| [🔗](class_webrtcdatachannel.md)

Returns the label assigned to this channel during creation.

----

[int](class_int.md) **get_max_packet_life_time**() |const| [🔗](class_webrtcdatachannel.md)

Returns the `maxPacketLifeTime` value assigned to this channel during creation.

Will be `65535` if not specified.

----

[int](class_int.md) **get_max_retransmits**() |const| [🔗](class_webrtcdatachannel.md)

Returns the `maxRetransmits` value assigned to this channel during creation.

Will be `65535` if not specified.

----

[String](class_string.md) **get_protocol**() |const| [🔗](class_webrtcdatachannel.md)

Returns the sub-protocol assigned to this channel during creation. An empty string if not specified.

----

[ChannelState](class_webrtcdatachannel.md) **get_ready_state**() |const| [🔗](class_webrtcdatachannel.md)

Returns the current state of this channel.

----

[bool](class_bool.md) **is_negotiated**() |const| [🔗](class_webrtcdatachannel.md)

Returns `true` if this channel was created with out-of-band configuration.

----

[bool](class_bool.md) **is_ordered**() |const| [🔗](class_webrtcdatachannel.md)

Returns `true` if this channel was created with ordering enabled (default).

----

[Error](class_@globalscope.md) **poll**() [🔗](class_webrtcdatachannel.md)

Reserved, but not used for now.

----

[bool](class_bool.md) **was_string_packet**() |const| [🔗](class_webrtcdatachannel.md)

Returns `true` if the last received packet was transferred as text. See [write_mode](class_webrtcdatachannel.md).
