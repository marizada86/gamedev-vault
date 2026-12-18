---
title: "TextChannel"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/TextChannel.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/TextChannel.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/TextChannel
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e0f6a686ba1232e37dd5d6a9bef0560d0c58ebd8627b1a3ecff2132d031a0779
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TextChannel

Represents a text chat channel.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

Represents a text chat channel. Contains [`TextSources`](TextSource.md) as
descendants.

To send a chat message to the [`Class.TextChannel`](TextChannel.md), call
[`Class.TextChannel:SendAsync()`](TextChannel.md) from a [`Class.LocalScript`](LocalScript.md). The corresponding
[`Class.TextSource`](TextSource.md) of the user with `TextSource.CanSend = true` must be in
that channel.

Messages from different TextChannels can be separated into different tabs in
the chat window using [`Class.ChannelTabsConfiguration`](ChannelTabsConfiguration.md). Multiple channels with
the same name might cause unexpected behavior with the chat window, even if
the player isn't a member of the other channels.

To learn more, see
[In-Experience Text Chat](../../../chat/in-experience-text-chat.md).

## Properties

### TextChannel.DirectChatRequester

The `TextChannel` will only deliver messages to users that can send direct
messages to the `DirectChatRequester`.

The `TextChannel` will only deliver messages to users that can send direct
messages to the `DirectChatRequester`. This property can only be set using
[`SetDirectChatRequester()`](TextChannel.md).

- **Type:** `Player`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Chat

## Methods

### TextChannel:AddUserAsync

Adds a [`Class.TextSource`](TextSource.md) to the [`Class.TextChannel`](TextChannel.md) given userId of a
[`Class.Player`](Player.md).

Adds a [`Class.TextSource`](TextSource.md) to the [`Class.TextChannel`](TextChannel.md) given userId of the
user (with [`Class.Player.UserId`](Player.md)). Can only be used in a [`Class.Script`](Script.md).

If a [`Class.TextSource`](TextSource.md) representing the user does not exist, this adds a
[`Class.TextSource`](TextSource.md).

If a [`Class.TextSource`](TextSource.md) representing the user does exist, this returns the
[`Class.TextSource`](TextSource.md).

If the user has chat off or isn't in the server, this returns a tuple
`nil`, `false`.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Chat

**Parameters**

- `userId` (`User`) — The userId of the [`Class.Player`](Player.md).

**Returns**

- `Tuple` — Returns [`Class.TextSource`](TextSource.md) and `true` if a new [`Class.TextSource`](TextSource.md) is created for the user, [`Class.TextSource`](TextSource.md) and `false` if there is an existing [`Class.TextSource`](TextSource.md), or `nil` and `false` if the user has chat off or is not in this server.

### TextChannel:DisplaySystemMessage

Displays a system message to the user.

Displays a system message to user. Can only be used in a
[`Class.LocalScript`](LocalScript.md), or in a [`Class.Script`](Script.md) with
[`RunContext`](Script.md) of [`Enum.RunContext.Client`](../enums/RunContext.md). Messages
are only visible to that user and aren't automatically filtered or
localized.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Chat

**Parameters**

- `systemMessage` (`string`) — The system message sent to the [`Class.TextChannel`](TextChannel.md).
- `metadata` (`string`) — Use to identify system message types, such as the default system messages.

**Returns**

- `TextChatMessage` — A [`Class.TextChatMessage`](TextChatMessage.md) with [`Class.TextChatMessage.Status`](TextChatMessage.md) property that indicates the condition of the message.

### TextChannel:SendAsync

Sends a [`Class.TextChatMessage`](TextChatMessage.md) to the server.

Sends a [`Class.TextChatMessage`](TextChatMessage.md) to the server. Can only be used in a
[`Class.LocalScript`](LocalScript.md), or in a [`Class.Script`](Script.md) with
[`RunContext`](Script.md) of [`Enum.RunContext.Client`](../enums/RunContext.md). Please
note that only messages typed and sent by the user will be delivered.

The `metadata` argument has a limit of 200 characters. If this is called
with a `metadata` argument that has more than 200 characters, the message
will not be sent to other users. Instead, the sender will receive a
[`Class.TextChatMessage`](TextChatMessage.md) with the [`Class.TextChatMessage.Metadata`](TextChatMessage.md) and
[`Class.TextChatMessage.Text`](TextChatMessage.md) properties set to empty strings.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Chat

**Parameters**

- `message` (`string`) — The message to send to the [`Class.TextChannel`](TextChannel.md).
- `metadata` (`string`) — Custom metadata to attach to the message.

**Returns**

- `TextChatMessage` — A [`Class.TextChatMessage`](TextChatMessage.md) with [`Class.TextChatMessage.Status`](TextChatMessage.md) property that indicates the condition of the message.

### TextChannel:SetDirectChatRequester

Sets the [`DirectChatRequester`](TextChannel.md) for
the `TextChannel`. The `TextChannel` will only deliver messages to users
that can send direct messages to the `DirectChatRequester`.

Sets the [`DirectChatRequester`](TextChannel.md) for
the `TextChannel`. This method is only available for use in server
scripts.

Use this API if you are working with [`Class.TextChatService`](TextChatService.md) and have a
custom implementation of direct chat outside of the default text channels.

When called on a `TextChannel` that is parented to `TextChatService` and
has no existing `TextSources`, `SetDirectChatRequester` adds the requested
users as a `TextSource` and set the `DirectChatRequester` property for the
channel.

When `DirectChatRequester` is set, only messages between users that can
direct chat with the `DirectChatRequester` are delivered.

- **Code samples:** TextChannel-SetDirectChatRequester
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Chat

**Parameters**

- `requester` (`Player`) — The [`Class.Player`](Player.md) whose direct-message permissions gate the channel; only users who can send direct messages to this player are delivered messages on the channel.

**Returns**

- `()`

## Events

### TextChannel.MessageReceived

Fires when [`Class.TextChannel:DisplaySystemMessage()`](TextChannel.md) is invoked on the
client, or when the client receives a valid
[`Class.TextChannel:SendAsync()`](TextChannel.md) response from the server.

Like [`Class.TextChatService.MessageReceived`](TextChatService.md), fires when
[`Class.TextChannel:DisplaySystemMessage()`](TextChannel.md) is invoked on the client, or
when the client receives a valid [`Class.TextChannel:SendAsync()`](TextChannel.md) response
from the server. This event is only fired on the client.

If the server's [`Class.TextChannel.ShouldDeliverCallback`](TextChannel.md) property is
bound and returns `false`, the client will not fire
[`Class.TextChannel.MessageReceived`](TextChannel.md).

Use the [`Class.TextChatMessage`](TextChatMessage.md) parameter to get the [`Class.TextSource`](TextSource.md)
and the text of the message (with [`Class.TextChatMessage.Text`](TextChatMessage.md)).

The [`Class.TextChatMessage`](TextChatMessage.md) parameter is the final result of any functions
bound to [`Class.TextChatService.OnIncomingMessage`](TextChatService.md) or
[`Class.TextChannel.OnIncomingMessage`](TextChannel.md).

- **security:** None
- **capabilities:** Chat

**Parameters**

- `incomingMessage` (`TextChatMessage`) — The received [`Class.TextChatMessage`](TextChatMessage.md).

## Callbacks

### TextChannel.OnIncomingMessage

Called when [`Class.TextChannel`](TextChannel.md) is receiving an incoming message.

Called when [`Class.TextChannel`](TextChannel.md) is receiving an incoming message. Can only
be implemented on the client.

Use this to decorate [`TextChatMessages`](TextChatMessage.md). If this
callback returns a [`Class.TextChatMessageProperties`](TextChatMessageProperties.md), those properties are
merged with the [`Class.TextChatMessage`](TextChatMessage.md) parameter to create a new
[`Class.TextChatMessage`](TextChatMessage.md).

When bound to the client sending a message, this callback is run twice;
first when the message is initially sent and received locally, and again
when the client receives the result of the filtered message from the
server.

[`Class.TextChannel.OnIncomingMessage`](TextChannel.md) callbacks always run **after** the
[`Class.TextChatService.OnIncomingMessage`](TextChatService.md) callback.

This should be defined only once per [`Class.TextChannel`](TextChannel.md) in the source
code. Multiple bindings to the same channel will override one another in a
nondeterministic manner.

When [`Class.TextChatService:CreateDefaultTextChannels()`](TextChatService.md) is true, those
default [`TextChannels`](TextChannel.md) have their
[`Class.TextChannel.OnIncomingMessage`](TextChannel.md) callbacks assigned internally in
order to exhibit special default behavior.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Chat

**Parameters**

- `message` (`TextChatMessage`) — The incoming [`Class.TextChatMessage`](TextChatMessage.md).

**Returns**

- `Tuple` — If a [`Class.TextChatMessageProperties`](TextChatMessageProperties.md) is returned, those properties are merged with the [`Class.TextChatMessage`](TextChatMessage.md) parameter to create a new [`Class.TextChatMessage`](TextChatMessage.md) with those properties.

### TextChannel.ShouldDeliverCallback

Called for each client when [`Class.TextChannel`](TextChannel.md) is receiving an incoming
message to determine whether or not it should be delivered to that client.

Called for each client when [`Class.TextChannel`](TextChannel.md) is receiving an incoming
message to determine whether or not it should be delivered to that client.
Can only be defined on the server.

Once defined, this callback needs to return a truthy value such as `true`,
`1`, or `"hello"` to deliver the message to said client. If the callback
returns anything else (including `nil`), the message won't be delivered to
that client, although the sender will see the message regardless.

The sender can be referenced by [`Class.TextChatMessage.TextSource`](TextChatMessage.md), while
the receiver is the `textSource` argument. Note that the sender and
receiver can be the same, as the callback iterates through all possible
receivers.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Chat

**Parameters**

- `message` (`TextChatMessage`) — The message being sent, which also contains the sender of the message.
- `textSource` (`TextSource`) — The [`Class.TextSource`](TextSource.md) of the user who will be receiving the message.

**Returns**

- `Tuple` — A truthy value (such as `true`, `1`, or a non-empty string) to deliver the message to the given client, or a falsy value (including `nil`) to withhold it from that client.
