---
title: "TextChatMessage"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/TextChatMessage.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/TextChatMessage.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/TextChatMessage
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: faf376f16a815667609e3c8d8e299185555fe62866232d6656c8a396e65ed081
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TextChatMessage

A data object representing a text chat message.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable

## Description

A data object representing a text chat message.

To learn more about using TextChatMessages, see
[In-Experience Text Chat](../../../chat/in-experience-text-chat.md).

## Properties

### TextChatMessage.BubbleChatMessageProperties

A reference to the [`Class.BubbleChatMessageProperties`](BubbleChatMessageProperties.md) that overrides the
appearance of this message's chat bubble.

A reference to the [`Class.BubbleChatMessageProperties`](BubbleChatMessageProperties.md) instance that
overrides [`Class.BubbleChatConfiguration`](BubbleChatConfiguration.md) properties for this individual
message's chat bubble.

This property is `nil` by default. It is populated when your
[`Class.TextChatService.OnBubbleAdded`](TextChatService.md) callback returns a
[`Class.BubbleChatMessageProperties`](BubbleChatMessageProperties.md) instance: the returned instance is
stored here on the resulting [`Class.TextChatMessage`](TextChatMessage.md). Any properties set
on it take precedence over the shared [`Class.BubbleChatConfiguration`](BubbleChatConfiguration.md) when
the message's bubble is rendered.

- **Type:** `BubbleChatMessageProperties`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### TextChatMessage.ChatWindowMessageProperties

A reference to the [`Class.ChatWindowMessageProperties`](ChatWindowMessageProperties.md) that overrides the
appearance of this message in the chat window.

A reference to the [`Class.ChatWindowMessageProperties`](ChatWindowMessageProperties.md) instance that
overrides [`Class.ChatWindowConfiguration`](ChatWindowConfiguration.md) properties for this individual
message as displayed in the chat window.

This property is `nil` by default. It is populated when your
[`Class.TextChatService.OnChatWindowAdded`](TextChatService.md) callback returns a
[`Class.ChatWindowMessageProperties`](ChatWindowMessageProperties.md) instance, typically created with
[`Class.ChatWindowConfiguration:DeriveNewMessageProperties()`](ChatWindowConfiguration.md): the returned
instance is stored here on the resulting [`Class.TextChatMessage`](TextChatMessage.md). Any
properties set on it take precedence over the shared
[`Class.ChatWindowConfiguration`](ChatWindowConfiguration.md) when the message is rendered.

- **Type:** `ChatWindowMessageProperties`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### TextChatMessage.MessageId

A unique identifier for the [`Class.TextChatMessage`](TextChatMessage.md).

A unique identifier for the [`Class.TextChatMessage`](TextChatMessage.md).

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Chat

### TextChatMessage.Metadata

A general purpose field for storing miscellaneous data about the
[`Class.TextChatMessage`](TextChatMessage.md).

A general purpose field for storing miscellaneous data about the
`TextChatMessage`. The second argument of [`Class.TextChannel:SendAsync()`](TextChannel.md)
and [`Class.TextChannel:DisplaySystemMessage()`](TextChannel.md) is used to populate this
field.

Use this field to apply additional formatting for special messages within
[`Class.TextChatService.OnIncomingMessage`](TextChatService.md) and
[`Class.TextChannel.OnIncomingMessage`](TextChannel.md) callbacks.

```lua
local Players = game:GetService("Players")
local TextChatService = game:GetService("TextChatService")

local customChannel: TextChannel = Instance.new("TextChannel")
customChannel.Parent = TextChatService:WaitForChild("TextChannels")

customChannel.OnIncomingMessage = function(message: TextChatMessage)
  if string.find(message.Metadata, "Error") then
    local overrideProperties = Instance.new("TextChatMessageProperties")
    overrideProperties.Text = string.format("<font color='rgb(255,0,0)'>%s</font>", message.Text)
    return overrideProperties
  elseif string.find(message.Metadata, "Info") then
    local overrideProperties = Instance.new("TextChatMessageProperties")
    overrideProperties.Text = string.format("<font color='rgb(0, 255, 150)'>%s</font>", message.Text)
    return overrideProperties
  end

  return nil
end

Players.LocalPlayer.CharacterAdded:Connect(function()
  customChannel:DisplaySystemMessage("This is an error!", "Game.Error.Generic")
  customChannel:DisplaySystemMessage("Could not find save data!", "Game.Error.SaveDataNotFound")

  customChannel:DisplaySystemMessage("You won the game!", "Game.Info.Win")
  customChannel:DisplaySystemMessage("You lost the game!", "Game.Info.Lose")
end)
```

As follows is a reference of the default system messages emitted by the
chat system:

<table size="small">
<thead>
  <tr>
    <th>Metadata</th>
    <th>Description</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td><code>Roblox.ChatTranslation.ChatWindow.SystemMessage</code></td>
    <td>Indicates that the system may translate chat messages for the player.</td>
  </tr>
  <tr>
    <td><code>Roblox.Notification.Friend.Joined</code></td>
    <td>Displayed when one of the player's friends join the experience.</td>
  </tr>
  <tr>
    <td><code>Roblox.MessageStatus.Warning.Floodchecked</code></td>
    <td>Displayed when the player's sent message was rate limited by the server.</td>
  </tr>
  <tr>
    <td><code>Roblox.MessageStatus.Warning.TextFilterFailed</code></td>
    <td>Displayed when the player's sent message could not be displayed due to a text filtering issue.</td>
  </tr>
  <tr>
    <td><code>Roblox.MessageStatus.Warning.InvalidPrivacySettings</code></td>
    <td>Displayed when the player's privacy settings prevent them from sending a message.</td>
  </tr>
  <tr>
    <td><code>Roblox.MessageStatus.Warning.MessageTooLong</code></td>
    <td>Displayed when the player sends a message with content that is too long.</td>
  </tr>
  <tr>
    <td><code>Roblox.MessageStatus.Warning.Unknown</code></td>
    <td>Displays when the system fails to send the player's message for an unknown reason.</td>
  </tr>
  <tr>
    <td><code>Roblox.Help.Info</code></td>
    <td>Displays the response from the <code>RBXHelpCommand</code> <code>Class.TextChatCommand</code>.</td>
  </tr>
  <tr>
    <td><code>Roblox.Version.Info</code></td>
    <td>Displays the response from the <code>RBXVersionCommand</code> <code>Class.TextChatCommand</code>.</td>
  </tr>
  <tr>
    <td><code>Roblox.Team.Success.NowInTeam</code></td>
    <td>Displayed when the player's team changes.</td>
  </tr>
  <tr>
    <td><code>Roblox.Team.Error.CannotTeamChatIfNotInTeam</code></td>
    <td>Displayed when the player triggers the <code>RBXTeamCommand</code> <code>Class.TextChatCommand</code> without being on a <code>Class.Team</code>.</td>
  </tr>
      <tr>
    <td><code>Roblox.Whisper.Info.Success</code></td>
    <td>Displayed when the player successfully starts a whisper conversation.</td>
  </tr>
  <tr>
    <td><code>Roblox.Whisper.Welcome.Sent</code></td>
    <td>Displayed when entering a whisper <code>Class.TextChannel</code>.</td>
  </tr>
  <tr>
    <td><code>Roblox.Whisper.Error.CannotWhisperToSelf</code></td>
    <td>An error response from the <code>RBXWhisperCommand</code> <code>Class.TextChatCommand</code>.</td>
  </tr>
  <tr>
    <td><code>Roblox.Whisper.Error.TargetDoesNotExist</code></td>
    <td>An error response from the <code>RBXWhisperCommand</code> <code>Class.TextChatCommand</code>.</td>
  </tr>
  <tr>
    <td><code>Roblox.Whisper.Error.TooManyMatches</code></td>
    <td>An error response from the <code>RBXWhisperCommand</code> <code>Class.TextChatCommand</code>.</td>
  </tr>
  <tr>
    <td><code>Roblox.Whisper.Error.Unknown</code></td>
    <td>An error response from the <code>RBXWhisperCommand</code> <code>Class.TextChatCommand</code>.</td>
  </tr>
  <tr>
    <td><code>Roblox.Emote.Error.DoesNotExist</code></td>
    <td>An error response from the <code>RBXEmoteCommand</code> <code>Class.TextChatCommand</code>.</td>
  </tr>
  <tr>
    <td><code>Roblox.Emote.Error.UserEmotesNotEnabled</code></td>
    <td>An error response from the <code>RBXEmoteCommand</code> <code>Class.TextChatCommand</code>.</td>
  </tr>
  <tr>
    <td><code>Roblox.Emote.Error.TemporarilyUnavailable</code></td>
    <td>An error response from the <code>RBXEmoteCommand</code> <code>Class.TextChatCommand</code>.</td>
  </tr>
  <tr>
    <td><code>Roblox.Emote.Error.NotSupported</code></td>
    <td>An error response from the <code>RBXEmoteCommand</code> <code>Class.TextChatCommand</code>.</td>
  </tr>
  <tr>
    <td><code>Roblox.Emote.Error.SwitchToR15</code></td>
    <td>An error response from the <code>RBXEmoteCommand</code> <code>Class.TextChatCommand</code>.</td>
  </tr>
  <tr>
    <td><code>Roblox.Emote.Error.AnimationPlaying</code></td>
    <td>An error response from the <code>RBXEmoteCommand</code> <code>Class.TextChatCommand</code>.</td>
  </tr>
  <tr>
    <td><code>Roblox.Mute.Error.PlayerNotFound</code></td>
    <td>An error response from the <code>RBXMuteCommand</code> <code>Class.TextChatCommand</code>.</td>
  </tr>
  <tr>
    <td><code>Roblox.Mute.Error.MultipleMatches</code></td>
    <td>An error response from the <code>RBXMuteCommand</code> <code>Class.TextChatCommand</code>.</td>
  </tr>
  <tr>
    <td><code>Roblox.Mute.Error.CannotMuteSelf</code></td>
    <td>An error response from the <code>RBXMuteCommand</code> <code>Class.TextChatCommand</code>.</td>
  </tr>
  <tr>
    <td><code>Roblox.Mute.Info.Success</code></td>
    <td>An success response from the <code>RBXMuteCommand</code> <code>Class.TextChatCommand</code>.</td>
  </tr>
  <tr>
    <td><code>Roblox.Unmute.Error.PlayerNotFound</code></td>
    <td>An error response from the <code>RBXUnmuteCommand</code> <code>Class.TextChatCommand</code>.</td>
  </tr>
  <tr>
    <td><code>Roblox.Unmute.Error.MultipleMatches</code></td>
    <td>An error response from the <code>RBXUnmuteCommand</code> <code>Class.TextChatCommand</code>.</td>
  </tr>
  <tr>
    <td><code>Roblox.Unmute.Error.CannotMuteSelf</code></td>
    <td>An error response from the <code>RBXUnmuteCommand</code> <code>Class.TextChatCommand</code>.</td>
  </tr>
  <tr>
    <td><code>Roblox.Unmute.Info.Success</code></td>
    <td>An success response from the <code>RBXUnmuteCommand</code> <code>Class.TextChatCommand</code>.</td>
  </tr>
</tbody>
</table>

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Chat

### TextChatMessage.PrefixText

A prefix to add to a user's message.

A prefix to add to a user's message. This supports Rich Text, so
developers can set custom properties for this text to support chat tags.

By default, [`Class.TextChatMessage.PrefixText`](TextChatMessage.md) is the name of the
[`Class.TextSource`](TextSource.md), which is the [`Class.Player.DisplayName`](Player.md) of the user
associated with the [`Class.TextSource`](TextSource.md) via [`Class.TextSource.UserId`](TextSource.md).

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Chat

### TextChatMessage.Status

Indicates the status of the [`Class.TextChatMessage`](TextChatMessage.md).

Indicates the status of the [`Class.TextChatMessage`](TextChatMessage.md).

- **Type:** `TextChatMessageStatus`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Chat

### TextChatMessage.Text

The filtered text message for the user.

The filtered text message for the user. Different users may receive
different strings from this property based on filtering rules. It can be
an empty string.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Chat

### TextChatMessage.TextChannel

A reference to the origin [`Class.TextChannel`](TextChannel.md).

A reference to the origin [`Class.TextChannel`](TextChannel.md).

- **Type:** `TextChannel`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### TextChatMessage.TextSource

A reference to the origin [`Class.TextSource`](TextSource.md).

A reference to the origin [`Class.TextSource`](TextSource.md).

- **Type:** `TextSource`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### TextChatMessage.Timestamp

A timestamp of when the message was originally sent.

A timestamp of when the message was originally sent.

- **Type:** `DateTime`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Chat

### TextChatMessage.Translation

Translated and filtered text message.

Represents translated and filtered text messages based on users'
localization settings. The system doesn't translate messages between users
with the same localization settings or using languages without the text
filter support, so this property can be an empty string if no translation
happens. For customization, see
[Customizing Translated Messages](../../../chat/chat-window.md).

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Chat
