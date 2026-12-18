---
title: "WebRTCPeerConnection"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_webrtcpeerconnection.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_webrtcpeerconnection.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_webrtcpeerconnection.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: bd6347aa5b3aaa51a850eca9101569fa190e0f3825f884b36b65fcaa317c5d58
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# WebRTCPeerConnection

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [WebRTCPeerConnectionExtension](class_webrtcpeerconnectionextension.md)

Interface to a WebRTC peer connection.

## Description

A WebRTC connection between the local computer and a remote peer. Provides an interface to connect, maintain, and monitor the connection.

Setting up a WebRTC connection between two peers may not seem a trivial task, but it can be broken down into 3 main steps:

- The peer that wants to initiate the connection (`A` from now on) creates an offer and sends it to the other peer (`B` from now on).

- `B` receives the offer, generates an answer, and sends it to `A`.

- `A` and `B` then generate and exchange ICE candidates with each other.

After these steps, the connection should be established. Refer to the linked tutorials for details.

## Tutorials

- [WebRTC documentation](../tutorials/networking/webrtc.md)

- [High-level multiplayer](../tutorials/networking/high_level_multiplayer.md)

## Methods

| [Error](class_@globalscope.md) | [add_ice_candidate](class_webrtcpeerconnection.md)(media\: [String](class_string.md), index\: [int](class_int.md), name\: [String](class_string.md)) |
| --- | --- |
| \|void\| | [close](class_webrtcpeerconnection.md)() |
| [WebRTCDataChannel](class_webrtcdatachannel.md) | [create_data_channel](class_webrtcpeerconnection.md)(label\: [String](class_string.md), options\: [Dictionary](class_dictionary.md) = {}) |
| [Error](class_@globalscope.md) | [create_offer](class_webrtcpeerconnection.md)() |
| [ConnectionState](class_webrtcpeerconnection.md) | [get_connection_state](class_webrtcpeerconnection.md)() \|const\| |
| [GatheringState](class_webrtcpeerconnection.md) | [get_gathering_state](class_webrtcpeerconnection.md)() \|const\| |
| [SignalingState](class_webrtcpeerconnection.md) | [get_signaling_state](class_webrtcpeerconnection.md)() \|const\| |
| [Error](class_@globalscope.md) | [initialize](class_webrtcpeerconnection.md)(configuration\: [Dictionary](class_dictionary.md) = {}) |
| [Error](class_@globalscope.md) | [poll](class_webrtcpeerconnection.md)() |
| \|void\| | [set_default_extension](class_webrtcpeerconnection.md)(extension_class\: [StringName](class_stringname.md)) \|static\| |
| [Error](class_@globalscope.md) | [set_local_description](class_webrtcpeerconnection.md)(type\: [String](class_string.md), sdp\: [String](class_string.md)) |
| [Error](class_@globalscope.md) | [set_remote_description](class_webrtcpeerconnection.md)(type\: [String](class_string.md), sdp\: [String](class_string.md)) |

----

## Signals

**data_channel_received**(channel\: [WebRTCDataChannel](class_webrtcdatachannel.md)) [🔗](class_webrtcpeerconnection.md)

Emitted when a new in-band channel is received, i.e. when the channel was created with `negotiated: false` (default).

The object will be an instance of [WebRTCDataChannel](class_webrtcdatachannel.md). You must keep a reference of it or it will be closed automatically. See [create_data_channel()](class_webrtcpeerconnection.md).

----

**ice_candidate_created**(media\: [String](class_string.md), index\: [int](class_int.md), name\: [String](class_string.md)) [🔗](class_webrtcpeerconnection.md)

Emitted when a new ICE candidate has been created. The three parameters are meant to be passed to the remote peer over the signaling server.

----

**session_description_created**(type\: [String](class_string.md), sdp\: [String](class_string.md)) [🔗](class_webrtcpeerconnection.md)

Emitted after a successful call to [create_offer()](class_webrtcpeerconnection.md) or [set_remote_description()](class_webrtcpeerconnection.md) (when it generates an answer). The parameters are meant to be passed to [set_local_description()](class_webrtcpeerconnection.md) on this object, and sent to the remote peer over the signaling server.

----

## Enumerations

enum **ConnectionState**: [🔗](class_webrtcpeerconnection.md)

[ConnectionState](class_webrtcpeerconnection.md) **STATE_NEW** = `0`

The connection is new, data channels and an offer can be created in this state.

[ConnectionState](class_webrtcpeerconnection.md) **STATE_CONNECTING** = `1`

The peer is connecting, ICE is in progress, none of the transports has failed.

[ConnectionState](class_webrtcpeerconnection.md) **STATE_CONNECTED** = `2`

The peer is connected, all ICE transports are connected.

[ConnectionState](class_webrtcpeerconnection.md) **STATE_DISCONNECTED** = `3`

At least one ICE transport is disconnected.

[ConnectionState](class_webrtcpeerconnection.md) **STATE_FAILED** = `4`

One or more of the ICE transports failed.

[ConnectionState](class_webrtcpeerconnection.md) **STATE_CLOSED** = `5`

The peer connection is closed (after calling [close()](class_webrtcpeerconnection.md) for example).

----

enum **GatheringState**: [🔗](class_webrtcpeerconnection.md)

[GatheringState](class_webrtcpeerconnection.md) **GATHERING_STATE_NEW** = `0`

The peer connection was just created and hasn't done any networking yet.

[GatheringState](class_webrtcpeerconnection.md) **GATHERING_STATE_GATHERING** = `1`

The ICE agent is in the process of gathering candidates for the connection.

[GatheringState](class_webrtcpeerconnection.md) **GATHERING_STATE_COMPLETE** = `2`

The ICE agent has finished gathering candidates. If something happens that requires collecting new candidates, such as a new interface being added or the addition of a new ICE server, the state will revert to gathering to gather those candidates.

----

enum **SignalingState**: [🔗](class_webrtcpeerconnection.md)

[SignalingState](class_webrtcpeerconnection.md) **SIGNALING_STATE_STABLE** = `0`

There is no ongoing exchange of offer and answer underway. This may mean that the **WebRTCPeerConnection** is new ([STATE_NEW](class_webrtcpeerconnection.md)) or that negotiation is complete and a connection has been established ([STATE_CONNECTED](class_webrtcpeerconnection.md)).

[SignalingState](class_webrtcpeerconnection.md) **SIGNALING_STATE_HAVE_LOCAL_OFFER** = `1`

The local peer has called [set_local_description()](class_webrtcpeerconnection.md), passing in SDP representing an offer (usually created by calling [create_offer()](class_webrtcpeerconnection.md)), and the offer has been applied successfully.

[SignalingState](class_webrtcpeerconnection.md) **SIGNALING_STATE_HAVE_REMOTE_OFFER** = `2`

The remote peer has created an offer and used the signaling server to deliver it to the local peer, which has set the offer as the remote description by calling [set_remote_description()](class_webrtcpeerconnection.md).

[SignalingState](class_webrtcpeerconnection.md) **SIGNALING_STATE_HAVE_LOCAL_PRANSWER** = `3`

The offer sent by the remote peer has been applied and an answer has been created and applied by calling [set_local_description()](class_webrtcpeerconnection.md). This provisional answer describes the supported media formats and so forth, but may not have a complete set of ICE candidates included. Further candidates will be delivered separately later.

[SignalingState](class_webrtcpeerconnection.md) **SIGNALING_STATE_HAVE_REMOTE_PRANSWER** = `4`

A provisional answer has been received and successfully applied in response to an offer previously sent and established by calling [set_local_description()](class_webrtcpeerconnection.md).

[SignalingState](class_webrtcpeerconnection.md) **SIGNALING_STATE_CLOSED** = `5`

The **WebRTCPeerConnection** has been closed.

----

## Method Descriptions

[Error](class_@globalscope.md) **add_ice_candidate**(media\: [String](class_string.md), index\: [int](class_int.md), name\: [String](class_string.md)) [🔗](class_webrtcpeerconnection.md)

Add an ice candidate generated by a remote peer (and received over the signaling server). See [ice_candidate_created](class_webrtcpeerconnection.md).

----

|void| **close**() [🔗](class_webrtcpeerconnection.md)

Close the peer connection and all data channels associated with it.

**Note:** You cannot reuse this object for a new connection unless you call [initialize()](class_webrtcpeerconnection.md).

----

[WebRTCDataChannel](class_webrtcdatachannel.md) **create_data_channel**(label\: [String](class_string.md), options\: [Dictionary](class_dictionary.md) = {}) [🔗](class_webrtcpeerconnection.md)

Returns a new [WebRTCDataChannel](class_webrtcdatachannel.md) (or `null` on failure) with given `label` and optionally configured via the `options` dictionary. This method can only be called when the connection is in state [STATE_NEW](class_webrtcpeerconnection.md).

There are two ways to create a working data channel: either call [create_data_channel()](class_webrtcpeerconnection.md) on only one of the peer and listen to [data_channel_received](class_webrtcpeerconnection.md) on the other, or call [create_data_channel()](class_webrtcpeerconnection.md) on both peers, with the same values, and the `"negotiated"` option set to `true`.

Valid `options` are:

```
{
    "negotiated": true, # When set to true (default off), means the channel is negotiated out of band. "id" must be set too. "data_channel_received" will not be called.
    "id": 1, # When "negotiated" is true this value must also be set to the same value on both peer.

    # Only one of maxRetransmits and maxPacketLifeTime can be specified, not both. They make the channel unreliable (but also better at real time).
    "maxRetransmits": 1, # Specify the maximum number of attempt the peer will make to retransmits packets if they are not acknowledged.
    "maxPacketLifeTime": 100, # Specify the maximum amount of time before giving up retransmitions of unacknowledged packets (in milliseconds).
    "ordered": true, # When in unreliable mode (i.e. either "maxRetransmits" or "maxPacketLifeTime" is set), "ordered" (true by default) specify if packet ordering is to be enforced.

    "protocol": "my-custom-protocol", # A custom sub-protocol string for this channel.
}
```

**Note:** You must keep a reference to channels created this way, or it will be closed.

----

[Error](class_@globalscope.md) **create_offer**() [🔗](class_webrtcpeerconnection.md)

Creates a new SDP offer to start a WebRTC connection with a remote peer. At least one [WebRTCDataChannel](class_webrtcdatachannel.md) must have been created before calling this method.

If this functions returns [@GlobalScope.OK](class_@globalscope.md), [session_description_created](class_webrtcpeerconnection.md) will be called when the session is ready to be sent.

----

[ConnectionState](class_webrtcpeerconnection.md) **get_connection_state**() |const| [🔗](class_webrtcpeerconnection.md)

Returns the connection state.

----

[GatheringState](class_webrtcpeerconnection.md) **get_gathering_state**() |const| [🔗](class_webrtcpeerconnection.md)

Returns the ICE [GatheringState](class_webrtcpeerconnection.md) of the connection. This lets you detect, for example, when collection of ICE candidates has finished.

----

[SignalingState](class_webrtcpeerconnection.md) **get_signaling_state**() |const| [🔗](class_webrtcpeerconnection.md)

Returns the signaling state on the local end of the connection while connecting or reconnecting to another peer.

----

[Error](class_@globalscope.md) **initialize**(configuration\: [Dictionary](class_dictionary.md) = {}) [🔗](class_webrtcpeerconnection.md)

Re-initialize this peer connection, closing any previously active connection, and going back to state [STATE_NEW](class_webrtcpeerconnection.md). A dictionary of `configuration` options can be passed to configure the peer connection.

Valid `configuration` options are:

```
{
    "iceServers": [
        {
            "urls": [ "stun:stun.example.com:3478" ], # One or more STUN servers.
        },
        {
            "urls": [ "turn:turn.example.com:3478" ], # One or more TURN servers.
            "username": "a_username", # Optional username for the TURN server.
            "credential": "a_password", # Optional password for the TURN server.
        }
    ]
}
```

----

[Error](class_@globalscope.md) **poll**() [🔗](class_webrtcpeerconnection.md)

Call this method frequently (e.g. in [Node._process()](class_node.md) or [Node._physics_process()](class_node.md)) to properly receive signals.

----

|void| **set_default_extension**(extension_class\: [StringName](class_stringname.md)) |static| [🔗](class_webrtcpeerconnection.md)

Sets the `extension_class` as the default [WebRTCPeerConnectionExtension](class_webrtcpeerconnectionextension.md) returned when creating a new **WebRTCPeerConnection**.

----

[Error](class_@globalscope.md) **set_local_description**(type\: [String](class_string.md), sdp\: [String](class_string.md)) [🔗](class_webrtcpeerconnection.md)

Sets the SDP description of the local peer. This should be called in response to [session_description_created](class_webrtcpeerconnection.md).

After calling this function the peer will start emitting [ice_candidate_created](class_webrtcpeerconnection.md) (unless an [Error](class_@globalscope.md) different from [@GlobalScope.OK](class_@globalscope.md) is returned).

----

[Error](class_@globalscope.md) **set_remote_description**(type\: [String](class_string.md), sdp\: [String](class_string.md)) [🔗](class_webrtcpeerconnection.md)

Sets the SDP description of the remote peer. This should be called with the values generated by a remote peer and received over the signaling server.

If `type` is `"offer"` the peer will emit [session_description_created](class_webrtcpeerconnection.md) with the appropriate answer.

If `type` is `"answer"` the peer will start emitting [ice_candidate_created](class_webrtcpeerconnection.md).
