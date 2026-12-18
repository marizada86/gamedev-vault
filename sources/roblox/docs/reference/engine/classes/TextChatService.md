---
title: "TextChatService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/TextChatService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/TextChatService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/TextChatService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c2c74d638c152ecbdf63f5dad1f122698d59bc17fcb9a6ed2a1f69c87123ce72
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TextChatService

A service handling in-experience text chat.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service

## Description

A service handling in-experience text chat, including managing
[`TextChannels`](TextChannel.md), decorating messages, filtering text,
creating [`TextChatCommands`](TextChatCommand.md), and
[developing custom chats interfaces](../../../chat/examples/simple-custom-frontend-ui.md).
To learn more, see
[text chat overview](../../../chat/in-experience-text-chat.md).

`TextChatService` filters chat messages automatically. To learn which text
surfaces count as chat and must use `TextChatService`, see
[chat system guidelines](../../../chat/guidelines.md). For player-written text
that isn't chat, such as sign text or pet names, see
[text filtering](../../../ui/text-filtering.md).

For further customization, `TextChatService` has the following singleton
children:

- [`Class.ChatWindowConfiguration`](ChatWindowConfiguration.md)
- [`Class.ChatInputBarConfiguration`](ChatInputBarConfiguration.md)
- [`Class.BubbleChatConfiguration`](BubbleChatConfiguration.md)
- [`Class.ChannelTabsConfiguration`](ChannelTabsConfiguration.md)

To display content from a [`Class.TextChannel`](TextChannel.md) in a custom location, place a
[`Class.TextChannelWindow`](TextChannelWindow.md) under a [`Class.ScreenGui`](ScreenGui.md) or [`Class.SurfaceGui`](SurfaceGui.md).

## Properties

### TextChatService.ChatTranslationEnabled

Determines whether a user has chat translation enabled.

Determines whether a user has chat translation enabled. If `true`,
messages the user receives will be translated into their preferred
language. Use [`Class.TextChatMessage.Translation`](TextChatMessage.md) to get the message
translation. This property is client-side only and reflects the user's own
preference; read it from a [`Class.LocalScript`](LocalScript.md) to adapt custom chat UIs
when the user toggles translation.

- **Type:** `boolean`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Chat

### TextChatService.ChatVersion

Determines whether to fully enable [`Class.TextChatService`](TextChatService.md) or revert to
the legacy chat system.

Determines whether to fully enable [`Class.TextChatService`](TextChatService.md) or revert to
the legacy chat system. Setting this property to
[`Enum.ChatVersion.LegacyChatService`](../enums/ChatVersion.md) effectively disables
[`Class.TextChatService`](TextChatService.md).

- **Type:** `ChatVersion`
- **Deprecated:** This property has been deprecated in newly created Studio experiences.
`TextChatService` is the only allowed chat system and is automatically
enabled.
- **security:** `{"read":"None","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### TextChatService.CreateDefaultCommands

Determines whether [`Class.TextChatService`](TextChatService.md) should create default
[`TextChatCommands`](TextChatCommand.md).

Determines whether [`Class.TextChatService`](TextChatService.md) should create default
[`TextChatCommands`](TextChatCommand.md). If `true`, the following
[`TextChatCommands`](TextChatCommand.md) are created and put in a
[`Class.Folder`](Folder.md) named **TextChatCommands** inside [`Class.TextChatService`](TextChatService.md):

<table>
  <thead>
    <tr>
      <th>Name</th>
      <th>Primary Alias</th>
      <th>Secondary Alias</th>
      <th>Description</th>
      <th>Usage Example</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b>RBXClearCommand</b></td>
      <td>clear</td>
      <td>cls</td>
      <td>Clears the chat log for the local user.</td>
      <td><code>/cls</code></td>
    </tr>
    <tr>
      <td><b>RBXConsoleCommand</b></td>
      <td>console</td>
      <td></td>
      <td>Opens the Developer Console.</td>
      <td><code>/console</code></td>
    </tr>
    <tr>
      <td><b>RBXEmoteCommand</b></td>
      <td>emote</td>
      <td>e</td>
      <td>Plays an avatar emote.</td>
      <td><code>/e dance</code></td>
    </tr>
    <tr>
      <td><b>RBXHelpCommand</b></td>
      <td>help</td>
      <td>?</td>
      <td>Shows a list of chat commands.</td>
      <td><code>/help</code></td>
    </tr>
    <tr>
      <td><b>RBXMuteCommand</b></td>
      <td>mute</td>
      <td>m</td>
      <td>Mutes a user by their <code>Class.Player.Name|Name</code> or <code>Class.Player.DisplayName|DisplayName</code> in all <code>Class.TextChannel|TextChannels</code>.</td>
      <td><code>/m Username</code></td>
    </tr>
    <tr>
      <td><b>RBXTeamCommand</b></td>
      <td>team</td>
      <td>t</td>
      <td>Enters team chat mode where messages are only visible to teammates.</td>
      <td><code>/t</code></td>
    </tr>
    <tr>
      <td><b>RBXUnmuteCommand</b></td>
      <td>unmute</td>
      <td>um</td>
      <td>Unmutes a user by their <code>Class.Player.Name|Name</code> or <code>Class.Player.DisplayName|DisplayName</code> in all <code>Class.TextChannel|TextChannels</code>.</td>
      <td><code>/um Username</code></td>
    </tr>
    <tr>
      <td><b>RBXVersionCommand</b></td>
      <td>version</td>
      <td>v</td>
      <td>Shows the chat version.</td>
      <td><code>/version</code></td>
    </tr>
    <tr>
      <td><b>RBXWhisperCommand</b></td>
      <td>whisper</td>
      <td>w</td>
      <td>Enters whisper mode with another <code>Class.Player</code>.</td>
      <td><code>/w DisplayName</code> or <code>/w @Username</code></td>
    </tr>
  </tbody>
</table>

Note that you can edit, create, and remove
[`TextChatCommands`](TextChatCommand.md) even if
[`CreateDefaultCommands`](TextChatService.md) is
`true`. Also note that mute and unmute commands apply to all
[`TextChannels`](TextChannel.md).

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### TextChatService.CreateDefaultTextChannels

Determines whether [`Class.TextChatService`](TextChatService.md) should create default
[`TextChannels`](TextChannel.md).

Determines whether [`Class.TextChatService`](TextChatService.md) should create default
[`TextChannels`](TextChannel.md). If `true`, a [`Class.Folder`](Folder.md) named
**TextChannels** is created inside [`Class.TextChatService`](TextChatService.md) at runtime to
contain the [`TextChannels`](TextChannel.md) outlined in the table below.
Each of the default channels has the described special behavior applied to
messages using its internally bound [`Class.TextChannel.OnIncomingMessage`](TextChannel.md)
callback function, changing how messages appear when sent through the
channel. The callback is assigned automatically either at runtime (if the
[`Class.TextChannel`](TextChannel.md) exists) or when the [`Class.TextChannel`](TextChannel.md) is created.

<table>
  <thead>
    <tr>
      <th>Channel</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b>RBXGeneral</b></td>
      <td><code>Class.TextChannel</code> for player messages. In the chat window, messages are modified such that <code>Class.TextChatMessage.PrefixText|PrefixText</code> receives a <a href="../../../ui/rich-text.md">rich text</a> font color tag to give chatting players their distinctive name color. If <code>Class.Player.Team</code> exists, that <code>Class.Team.TeamColor</code> is used instead of the default name color.</td>
    </tr>
    <tr>
      <td><b>RBXSystem</b></td>
      <td><code>Class.TextChannel</code> for system messages. In the chat window, messages are modified such that <code>Class.TextChatMessage.Text</code> is given a light grey color tag by default, or a red color tag if <code>Class.TextChatMessage.Metadata</code> contains the word <code>"Error"</code>.</td>
    </tr>
    <tr>
      <td><b>RBXTeam[BrickColor]</b></td>
      <td><code>Class.TextChannel</code> for team-specific player messages, created when a <code>Class.Team.TeamColor|TeamColor</code> is in use by any <code>Class.Team</code> within the <code>Class.Teams</code> service. Name of the created channel is <b>RBXTeam</b> followed by the <code>Class.Team.TeamColor|TeamColor</code> name. For example, <b>RBXTeamCrimson</b> is a <code>Class.TextChannel</code> created when there is an active team whose <code>Class.Team.TeamColor|TeamColor</code> property is the "Crimson" <code>Datatype.BrickColor</code>.<br /><br />In the chat window, messages are modified such that <code>Class.TextChatMessage.PrefixText|PrefixText</code> is colored according to the <code>Class.Player.TeamColor|TeamColor</code> and is prepended with <b>[Team]</b>.<br /><br />Team channels create <code>Class.TextSource|TextSources</code> for all non‑<code>Class.Player.Neutral|Neutral</code> players with the matching <code>Class.Team.TeamColor|TeamColor</code>, allowing them to use team‑only chat. Channels are removed if there are no remaining teams with an associated <code>Class.Team.TeamColor|TeamColor</code>.</td>
    </tr>
    <tr>
      <td><b>RBXWhisper:[UserId1]_[UserId2]</b></td>
      <td><code>Class.TextChannel</code> for whisper messages between two players, created when a player uses the <code>/whisper</code> command on another player. For example <b>RBXWhisper:2276836_505306092</b> is a <code>Class.TextChannel</code> for players with <code>Class.Player.UserId|UserIds</code> <b>2276836</b> and <b>505306092</b>. Inside whisper channels are two <code>Class.TextSource|TextSources</code> associated with the respective <code>Class.Player.UserId|UserIds</code>.<br /><br />In the chat window, messages are colored the same as those in <b>RBXGeneral</b> and <code>Class.TextChatMessage.PrefixText</code> is modified to show whether a message was sent from or received by the local user.<br /><br />Whisper channels are removed when either player leaves the experience.</td>
    </tr>
  </tbody>
</table>

Note that the default [`Class.TextChannel.OnIncomingMessage`](TextChannel.md) callbacks can
be overwritten. Also note that you can edit, create, and remove
[`TextChannels`](TextChannel.md) even if
[`CreateDefaultTextChannels`](TextChatService.md)
is `true`.

Messages from different TextChannels can be separated into different tabs
in the chat window using [`Class.ChannelTabsConfiguration`](ChannelTabsConfiguration.md).

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### TextChatService.PlatformIntegratedChat

Determines whether platform-integrated chat is enabled for the experience.
Requires `RobloxScript` security.

Requires `RobloxScript` security; not accessible from experience scripts.
Controls whether platform-integrated chat is enabled for the experience.
When set to [`Enum.RolloutState.Enabled`](../enums/RolloutState.md),
[`Class.TextChatService.OnIncomingMessage`](TextChatService.md) and
[`Class.TextChannel.OnIncomingMessage`](TextChannel.md) callbacks from developer scripts are
not invoked, and only CoreScripts can set those callbacks. When set to
[`Enum.RolloutState.Disabled`](../enums/RolloutState.md), behavior is explicitly disabled. Defaults to
[`Enum.RolloutState.Default`](../enums/RolloutState.md).

- **Type:** `RolloutState`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

## Methods

### TextChatService:CanUserChatAsync

Determines whether a user has permission to chat in experiences.

Determines whether a user has permission to chat in experiences. Factors
such as parental control settings may prevent the user from sending
messages. Errors if the `userId` is not in the current server. Note that
this method can be used with all current player
[`UserIds`](Player.md) in a [`Class.Script`](Script.md) with
[`RunContext`](Script.md) of [`Enum.RunContext.Server`](../enums/RunContext.md) or
[`Enum.RunContext.Legacy`](../enums/RunContext.md). This method can also be used in a
[`Class.LocalScript`](LocalScript.md) but only with the [`UserId`](Player.md) of the
local player.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Chat

**Parameters**

- `userId` (`User`) — The [`Class.Player.UserId`](Player.md) of the user whose chat permission is being checked.

**Returns**

- `boolean` — A boolean indicating whether the user has permission to chat.

### TextChatService:CanUsersChatAsync

Determines whether or not two users can receive messages from each other.

Determines whether or not two users can receive messages from each other.
Both users must be in the current server, otherwise an error will occur.

Factors such as incompatible parental control settings or blocked status
may prevent the delivery of messages between users
([`TextChannels`](TextChannel.md) internally use this result to determine
whether to deliver messages between users). Note that this method is only
available for use in a [`Class.Script`](Script.md) with
[`RunContext`](Script.md) of [`Enum.RunContext.Server`](../enums/RunContext.md) or
[`Enum.RunContext.Legacy`](../enums/RunContext.md).

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Chat

**Parameters**

- `userIdFrom` (`User`) — The [`Class.Player.UserId`](Player.md) of the potential message sender.
- `userIdTo` (`User`) — The [`Class.Player.UserId`](Player.md) of the potential message receiver.

**Returns**

- `boolean` — A boolean indicating whether the two users can exchange messages.

### TextChatService:CanUsersDirectChatAsync

Determines whether a user has permission to chat directly with other users
in experiences based on factors such as their parental control settings.

Determines whether a user has permission to chat directly with other users
in experiences based on their parental control settings, such as a whisper
channel between two users. To be used when:

- The line of communication is user-initiated (not developer- or
  gameplay-initiated).
- Access to the communication is closed and limited.

You may use this method to gate certain features in your experience
depending on the result.

When creating a [`Class.TextChannel`](TextChannel.md) for a direct chat, use
[`Class.TextChannel:SetDirectChatRequester`](TextChannel.md) to set the `requesterUserId` so
that the channel can determine whether to deliver messages between users.
When [`Class.TextChannel.DirectChatRequester`](TextChannel.md) is non-`nil`,
[`TextChannels`](TextChannel.md) internally use this result to determine
whether to deliver messages between users.

Note that this method is only available for use in a [`Class.Script`](Script.md) with
[`RunContext`](Script.md) of [`Enum.RunContext.Server`](../enums/RunContext.md) or
[`Enum.RunContext.Legacy`](../enums/RunContext.md).

- **Tags:** Yields
- **Code samples:** TextChatService-User-Chat
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Chat

**Parameters**

- `requesterUserId` (`User`) — The user who would have initiated the direct chat request. If the user is not in the current server, this method will error.
- `userIds` (`Array`) — A list of users who the `requesterUserId` would like to chat with directly. Users not in the current server are ignored.

**Returns**

- `Array` — A list of users who could participate in the direct chat request. If none of the users can direct chat with the `requesterUserId`, the result is an empty array.

### TextChatService:DisplayBubble

Displays a chat bubble above the provided part or player character.

Displays a chat bubble above the provided part or player character, and
fires the [`BubbleDisplayed`](TextChatService.md) event
with the parameters specified in this method. Can display bubbles for
non-player characters (NPCs) if you specify a part within the character,
such as its head.

Note that this method is only available for use in [`Class.LocalScript`](LocalScript.md), or
in a [`Class.Script`](Script.md) with [`RunContext`](Script.md) of
[`Enum.RunContext.Client`](../enums/RunContext.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Chat

**Parameters**

- `partOrCharacter` (`Instance`) — The part or character that the bubble to be displayed above.
- `message` (`string`) — The text to be displayed in the chat bubble.

**Returns**

- `()`

### TextChatService:GetChatGroupsAsync

Returns chat group IDs that indicate which players can synchronously text
chat together.

Returns a sorted array of arrays of chat group IDs for the given players.
Each chat group ID is a string that represents a communication-compatible
group within the current universe.

If two or more players share the same chat group ID, those players are
able to synchronously text chat with each other based on their age-check
status and chat settings.

This method is server-side only and intended for real-time use cases such
as matchmaking and teleporting. It is more efficient than calling
[`Class.TextChatService:CanUsersChatAsync()`](TextChatService.md) pairwise when evaluating many
players at once, since pairwise checks scale as N^2 and cannot be merged
across player lists. Chat group IDs are unique to the current universe,
may change over time, and should not be stored once the user has left the
experience. While you can hold onto the data returned for the purposes of
gameplay while the user is in the experience, this data should not be
stored after they've left.

To use this method, you must enable **Chat & Voice Groups APIs** in
**Experience Settings** ⟩ **Communication** in Roblox Studio and agree to
the Roblox Terms of Use.

In Roblox Studio this API is only available when the experience is running
in **Team Test**.

- **Tags:** Yields
- **Code samples:** TextChatService-Chat-Groups-Teleport, TextChatService-GetChatGroupsAsync
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Chat

**Parameters**

- `players` (`Instances`) — A list of [`Players`](Player.md) currently in the experience to evaluate for text chat compatibility.

**Returns**

- `Array` — A sorted array of arrays of chat group ID strings. Players who share a matching chat group ID are eligible to synchronously text chat with each other.

## Events

### TextChatService.BubbleDisplayed

Fires when [`Class.TextChatService:DisplayBubble()`](TextChatService.md) is called.

Fires when [`Class.TextChatService:DisplayBubble()`](TextChatService.md) is called.

- **security:** None
- **capabilities:** Chat

**Parameters**

- `partOrCharacter` (`Instance`) — The part or character that the bubble chat is displayed above.
- `textChatMessage` (`TextChatMessage`) — The [`Class.TextChatMessage`](TextChatMessage.md) associated with the bubble.

### TextChatService.MessageReceived

Fires when [`Class.TextChannel:DisplaySystemMessage()`](TextChannel.md) is invoked on the
client, or when the client receives a valid
[`Class.TextChannel:SendAsync()`](TextChannel.md) response from the server.

Like [`Class.TextChannel.MessageReceived`](TextChannel.md), fires when
[`Class.TextChannel:DisplaySystemMessage()`](TextChannel.md) is invoked on the client, or
when the client receives a valid [`Class.TextChannel:SendAsync()`](TextChannel.md) response
from the server. This event is only fired on the client.

If the server's [`Class.TextChannel.ShouldDeliverCallback`](TextChannel.md) property is
bound and returns `false`, the client will not fire
[`Class.TextChatService.MessageReceived`](TextChatService.md).

Use the [`Class.TextChatMessage`](TextChatMessage.md) parameter to get the [`Class.TextSource`](TextSource.md)
and the text of the message (with [`Class.TextChatMessage.Text`](TextChatMessage.md)).

The [`Class.TextChatMessage`](TextChatMessage.md) parameter is the final result of any functions
bound to [`Class.TextChatService.OnIncomingMessage`](TextChatService.md) or
[`Class.TextChannel.OnIncomingMessage`](TextChannel.md).

- **security:** None
- **capabilities:** Chat

**Parameters**

- `textChatMessage` (`TextChatMessage`) — The received [`Class.TextChatMessage`](TextChatMessage.md).

### TextChatService.SendingMessage

Fires when [`Class.TextChannel:SendAsync()`](TextChannel.md) is called by the sending
client.

Fires when [`Class.TextChannel:SendAsync()`](TextChannel.md) is called by the sending
client. Use this to allow placeholder messages to be shown to the user
while waiting for server response to [`Class.TextChannel:SendAsync()`](TextChannel.md).

- **security:** None
- **capabilities:** Chat

**Parameters**

- `textChatMessage` (`TextChatMessage`) — The [`Class.TextChatMessage`](TextChatMessage.md) from the [`Class.TextChannel:SendAsync()`](TextChannel.md) call.

## Callbacks

### TextChatService.OnBubbleAdded

Called when a bubble chat is about to be displayed.

Called when a bubble chat is about to be displayed. This can only be
implemented on the client.

Use this to customize individual bubble chat messages. If this callback
returns a [`Class.BubbleChatMessageProperties`](BubbleChatMessageProperties.md), those properties will be
applied to the associated bubble, overriding
[`Class.BubbleChatConfiguration`](BubbleChatConfiguration.md) properties. If a [`Class.UICorner`](UICorner.md),
[`Class.UIGradient`](UIGradient.md), or [`Class.ImageLabel`](ImageLabel.md) is parented under
[`Class.BubbleChatMessageProperties`](BubbleChatMessageProperties.md), they will also override their
respective counterparts defined in [`Class.BubbleChatConfiguration`](BubbleChatConfiguration.md).

If the chat message is sent by a player, `message.TextSource` will
correspond to that player, and `adornee` will be `nil`.

If the chat message is sent via [`Class.TextChatService:DisplayBubble`](TextChatService.md),
`adornee` will be the `partOrCharacter` provided, and `message.TextSource`
will be `nil`.

When bound to the client sending a message, this callback is run twice:
first when the message is initially sent and received locally, then again
when the client receives the result of the filtered message from the
server.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Chat

**Parameters**

- `message` (`TextChatMessage`) — The incoming [`Class.TextChatMessage`](TextChatMessage.md).
- `adornee` (`Instance`) — The part or character the bubble chat message is attached to.

**Returns**

- `Tuple` — If a [`Class.BubbleChatMessageProperties`](BubbleChatMessageProperties.md) is returned, its properties override the [`Class.BubbleChatConfiguration`](BubbleChatConfiguration.md) properties.

### TextChatService.OnChatWindowAdded

Called when a new message is about to be displayed in the chat window.
This can only be implemented on the client.

Called when a new message is about to be displayed in the chat window.
This can only be implemented on the client.

Use this to customize individual messages that appear in the chat window.
If this callback returns a [`Class.ChatWindowMessageProperties`](ChatWindowMessageProperties.md), those
properties will be applied to the associated message, overriding
[`Class.ChatWindowConfiguration`](ChatWindowConfiguration.md) properties. If a [`Class.UIGradient`](UIGradient.md) is
parented under [`Class.ChatWindowMessageProperties`](ChatWindowMessageProperties.md), it will also override
the [`TextColor3`](ChatWindowConfiguration.md) property defined
in [`Class.ChatWindowConfiguration`](ChatWindowConfiguration.md).

When bound to the client sending a message, this callback is run twice:
first when the message is initially sent and received locally, then again
when the client receives the result of the filtered message from the
server.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Chat

**Parameters**

- `message` (`TextChatMessage`) — The incoming [`Class.TextChatMessage`](TextChatMessage.md).

**Returns**

- `Tuple` — If a [`Class.ChatWindowMessageProperties`](ChatWindowMessageProperties.md) is returned, its properties override the [`Class.ChatWindowConfiguration`](ChatWindowConfiguration.md) properties.

### TextChatService.OnIncomingMessage

Called when [`Class.TextChatService`](TextChatService.md) is receiving an incoming message.

Called when [`Class.TextChatService`](TextChatService.md) is receiving an incoming message. Can
only be implemented on the client.

Use this to decorate [`TextChatMessages`](TextChatMessage.md). If this
callback returns a [`Class.TextChatMessageProperties`](TextChatMessageProperties.md), those properties are
merged with the [`Class.TextChatMessage`](TextChatMessage.md) parameter to create a new
[`Class.TextChatMessage`](TextChatMessage.md).

When bound to the client sending a message, this callback is run twice;
first when the message is initially sent and received locally, and again
when the client receives the result of the filtered message from the
server.

Note that this [`Class.TextChatService.OnIncomingMessage`](TextChatService.md) callback runs
**before** any [`Class.TextChannel.OnIncomingMessage`](TextChannel.md) callbacks.

This should be defined only once in the source code. Multiple bindings
will override one another in a non‑deterministic manner. This callback is
not invoked when [`Class.TextChatService.PlatformIntegratedChat`](TextChatService.md) is set to
[`Enum.RolloutState.Enabled`](../enums/RolloutState.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Chat

**Parameters**

- `message` (`TextChatMessage`) — The incoming [`Class.TextChatMessage`](TextChatMessage.md).

**Returns**

- `Tuple` — If a [`Class.TextChatMessageProperties`](TextChatMessageProperties.md) is returned, those properties are merged with the [`Class.TextChatMessage`](TextChatMessage.md) parameter to create a new [`Class.TextChatMessage`](TextChatMessage.md) with those properties, otherwise, if `nil` is returned, then [`Class.TextChatMessage`](TextChatMessage.md) is not changed.
