---
title: "TextChatCommand"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/TextChatCommand.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/TextChatCommand.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/TextChatCommand
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 705b1008d0d3b55b02acdbf6164ad6bf06064fa296370291e0d50394636e2faf
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TextChatCommand

Represents a text chat command.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

Represents a text chat command. Can be used to create custom text chat
commands when a descendant of [`Class.TextChatService`](TextChatService.md) or [`Class.TextChannel`](TextChannel.md).

A command that is a descendant of a [`Class.TextChannel`](TextChannel.md) only triggers for
messages sent in that channel, so commands can be scoped per channel. The
sender must be a [`Class.TextSource`](TextSource.md) in that channel with permission to send
messages. Other commands that are descendants of [`Class.TextChatService`](TextChatService.md)
trigger in every channel.

Custom commands can have up to two aliases, and the Triggered event fires when
a user's message matches the value of either the
[`PrimaryAlias`](TextChatCommand.md) or
[`SecondaryAlias`](TextChatCommand.md). Matching is
case-insensitive and controlled by
[`MatchMode`](TextChatCommand.md). When
[`DeliverMessage`](TextChatCommand.md) is `false`, a match
sinks the message. For an example of custom commands, see
[Custom text chat commands](../../../chat/examples/custom-text-chat-commands.md).

To learn more about using [`Class.TextChatService`](TextChatService.md), see
[In-experience text chat](../../../chat/in-experience-text-chat.md).

## Properties

### TextChatCommand.MatchMode

How a message is compared to this command's aliases.

How a message is compared to
[`PrimaryAlias`](TextChatCommand.md) and
[`SecondaryAlias`](TextChatCommand.md). Defaults to
[`Enum.TextChatCommandMatchMode.StartsWith`](../enums/TextChatCommandMatchMode.md).

The primary alias is tested before the secondary alias. For
[`Enum.TextChatCommandMatchMode.Exact`](../enums/TextChatCommandMatchMode.md) and
[`Enum.TextChatCommandMatchMode.WholeWord`](../enums/TextChatCommandMatchMode.md), aliases shorter than the
minimum length never match.

See [`Enum.TextChatCommandMatchMode`](../enums/TextChatCommandMatchMode.md) for available options.

- **Type:** `TextChatCommandMatchMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### TextChatCommand.AutocompleteVisible

Determines whether the [`Class.TextChatCommand`](TextChatCommand.md) is shown as a suggestion in
the chat autocomplete menu.

Whether this [`Class.TextChatCommand`](TextChatCommand.md) appears as a suggestion in the chat
autocomplete menu. Defaults to `true`.

When `true`, [`PrimaryAlias`](TextChatCommand.md) is offered
in the autocomplete list. Set to `false` to hide it from suggestions; the
command still works when typed in full via
[`PrimaryAlias`](TextChatCommand.md) or
[`SecondaryAlias`](TextChatCommand.md).

Autocomplete itself is controlled by
[`Class.ChatInputBarConfiguration.AutocompleteEnabled`](ChatInputBarConfiguration.md).

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### TextChatCommand.DeliverMessage

Whether a match is also sent as a chat message.

Whether a match is also sent as a chat message. Defaults to `false`.

When `false`, [`Class.TextChatCommand.Triggered`](TextChatCommand.md) receives the full message
text, [`Class.TextChatService.SendingMessage`](TextChatService.md) does not fire, and other
users do not receive the message. When `true`,
[`Triggered`](TextChatCommand.md) receives the matched alias as
it was authored, and the message continues through the normal send and
delivery path, including [`Class.TextChatService.SendingMessage`](TextChatService.md).

[`Triggered`](TextChatCommand.md) still runs only on the sending
client and the server. If any matching command has `DeliverMessage` set to
`false`, only those commands fire and the message is sunk.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### TextChatCommand.Enabled

Determines whether the [`Class.TextChatCommand`](TextChatCommand.md) is enabled.

Determines whether the [`Class.TextChatCommand`](TextChatCommand.md) is enabled.

When disabled, messages that match the value of
[`PrimaryAlias`](TextChatCommand.md) or
[`SecondaryAlias`](TextChatCommand.md) are not sunk and is
sent to other users.

Use this to disable default commands on a case-by-case basis.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### TextChatCommand.PrimaryAlias

A primary alias used to trigger the [`Class.TextChatCommand`](TextChatCommand.md).

A primary alias used to trigger the [`Class.TextChatCommand`](TextChatCommand.md).

If a user sends a message with [`Class.TextChannel:SendAsync()`](TextChannel.md) that
matches the [`PrimaryAlias`](TextChatCommand.md),
[`Class.TextChatCommand.Triggered`](TextChatCommand.md) fires. Whether the message is also
delivered depends on
[`DeliverMessage`](TextChatCommand.md).

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### TextChatCommand.SecondaryAlias

A secondary alias used to trigger the [`Class.TextChatCommand`](TextChatCommand.md).

A secondary alias used to trigger the [`Class.TextChatCommand`](TextChatCommand.md), in addition
to its [`PrimaryAlias`](TextChatCommand.md).

If a user sends a message with [`Class.TextChannel:SendAsync()`](TextChannel.md) that
matches the [`SecondaryAlias`](TextChatCommand.md),
[`Class.TextChatCommand.Triggered`](TextChatCommand.md) fires, exactly as it is for the
[`PrimaryAlias`](TextChatCommand.md). The primary alias wins
when both match. Matching is case-insensitive. With the default
[`Enum.TextChatCommandMatchMode.StartsWith`](../enums/TextChatCommandMatchMode.md), the alias must be followed by
the end of the message or a space, so a
[`SecondaryAlias`](TextChatCommand.md) of `"/e"` matches
`"/e"` and `"/e dance"` but not `"/emote"`.

Defaults to an empty string, in which case only the
[`PrimaryAlias`](TextChatCommand.md) triggers the command.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

## Events

### TextChatCommand.Triggered

An event that developers can bind to execute commands.

An event that developers can bind to execute commands.

When a user sends a message to the server via
[`Class.TextChannel:SendAsync()`](TextChannel.md), a matching [`Class.TextChatCommand`](TextChatCommand.md) fires
`Triggered` on the sending client and the server. Other clients do not
fire `Triggered`. The message is not replicated to other users when
[`DeliverMessage`](TextChatCommand.md) is `false`.

For example, for a [`Class.TextChatCommand`](TextChatCommand.md) with
[`Class.TextChatCommand.PrimaryAlias`](TextChatCommand.md) as "mute", if a user sends "/mute
SomeUserName", then the relevant [`Class.TextChatCommand`](TextChatCommand.md) for mute will
fire its [`Class.TextChatCommand.Triggered`](TextChatCommand.md). The message "/mute
SomeUserName" is not replicated to other users.

- **security:** None
- **capabilities:** Chat

**Parameters**

- `originTextSource` (`TextSource`) — A reference to the [`Class.TextSource`](TextSource.md) responsible for triggering the command via [`Class.TextChannel:SendAsync()`](TextChannel.md).
- `unfilteredText` (`string`) — The text passed to the command. When [`DeliverMessage`](TextChatCommand.md) is `false`, this is the full unfiltered message. When it is `true`, this is the matched alias as authored.
