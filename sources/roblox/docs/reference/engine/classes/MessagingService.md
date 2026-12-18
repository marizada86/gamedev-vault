---
title: "MessagingService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/MessagingService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/MessagingService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/MessagingService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: aa6abf07e7028cc7b77dd9ec699ec19cdeeec88086ce40e3ce4b10d908fc72a0
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# MessagingService

Allows servers of the same experience to communicate with each other.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated

## Description

**MessagingService** allows servers of the same experience to communicate with
each other in real time, typically within 1-2 seconds, using topics. Topics
are developer‑defined strings (1–80 characters) that servers use to send and
receive messages.

Delivery is best effort and not guaranteed. Make sure to architect your
experience so delivery failures are not critical.

[Cross-Server Messaging](../../../cloud-services/cross-server-messaging.md)
explores how to communicate between servers in greater detail.

If you want to publish ad-hoc messages to live game servers, or publish across
experiences, you can use the
[Open Cloud APIs](../../../cloud/guides/usage-messaging.md).

###### Limitations

Note that these limits are subject to change.

<table>
	<thead>
		<tr>
			<th>Limit</th>
			<th>Maximum</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td>
				<b>Size of message</b>
			</td>
			<td>
				1kB
			</td>
		</tr>
		<tr>
			<td>
				<b>Messages sent per game server</b>
			</td>
			<td>
				 600 + 240 * (number of players in this game server) per minute
			</td>
		</tr>
		<tr>
			<td>
				<b>Messages received per topic</b>
			</td>
			<td>
				(40 + 80 * number of servers) per minute
			</td>
		</tr>
		<tr>
			<td>
				<b>Messages received for entire game</b>
			</td>
			<td>
				 (400 + 200 * number of servers) per minute
			</td>
		</tr>
    <tr>
			<td>
				<b>Subscriptions allowed per game server</b>
			</td>
			<td>
				 20 + 8 * (number of players in this game server)
			</td>
		</tr>
    <tr>
			<td>
				<b>Subscribe requests per game server</b>
			</td>
			<td>
				 240 requests per minute
			</td>
		</tr>
	</tbody>
</table>

## Methods

### MessagingService:PublishAsync

Invokes the supplied callback whenever a message is pushed to the topic.

This function sends the provided message to all subscribers to the topic,
triggering their registered callbacks to be invoked.

Yields until the message is received by the backend.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** ServerCommunication
- **open_cloud_equivalents:** `[{"path":"POST /cloud/v2/universes/{universeId}:publishMessage","relationship":"equivalent_full","note":"MessagingService:PublishAsync and POST /cloud/v2/universes/{universeId}:publishMessage both publish one message to one topic in an experience's universe; the Engine uses a persistent WebSocket connection while Open Cloud uses an HTTP request."}]`

**Parameters**

- `topic` (`string`) — Determines where the message is sent.
- `message` (`Variant`) — The data to include in the message.

**Returns**

- `()`

### MessagingService:SubscribeAsync

Begins listening to the given topic.

This function registers a callback to begin listening to the given topic.
The callback is invoked when a topic receives a message. It can be called
multiple times for the same topic.

###### Callback

The callback is invoked with a single argument, a table with the following
entries:

<table>
	<thead>
		<tr>
			<th>Field</th>
			<th>Summary</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td>
				<b>Data</b>
			</td>
			<td>
				Developer supplied payload
			</td>
		</tr>
		<tr>
			<td>
				<b>Sent</b>
			</td>
			<td>
				Unix time in seconds at which the message was sent
			</td>
		</tr>
	</tbody>
</table>

It yields until the subscription is properly registered and returns a
connection object.

To unsubscribe, call [`Disconnect()`](../datatypes/RBXScriptConnection.md) on the
returned object. Once called, the callback should never be invoked.
Killing the script containing the connections also causes the underlying
connect to be unsubscribed.

See also [`Class.MessagingService:PublishAsync()`](MessagingService.md) which sends the provided
message to all subscribers to the topic, triggering their registered
callbacks to be invoked.

- **Tags:** Yields
- **Code samples:** subscribing-to-cross-server-messages
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** ServerCommunication

**Parameters**

- `topic` (`string`) — Determines where to listen for messages.
- `callback` (`Function`) — Function to be invoked whenever a message is received.

**Returns**

- `RBXScriptConnection` — Connection that can be used to unsubscribe from the topic.
