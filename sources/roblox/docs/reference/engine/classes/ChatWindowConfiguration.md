---
title: "ChatWindowConfiguration"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ChatWindowConfiguration.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ChatWindowConfiguration.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ChatWindowConfiguration
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ec2fbb992446e130dc28a6a390f3cf3019f72e527b10890cae3db942767565e5
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ChatWindowConfiguration

Configures properties of the default chat window.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** TextChatConfigurations
- **Tags:** NotCreatable
- **Code samples:** ChatWindowConfiguration-Get-Total-Chat-Bounds

## Description

Configures properties of the default text chat window. It is parented to
[`Class.TextChatService`](TextChatService.md).

###### Chat UI composition

The default chat UI is composed of two separate elements: the **chat window**
(message list) configured by this object, and the **chat input bar**
configured by [`Class.ChatInputBarConfiguration`](ChatInputBarConfiguration.md). Each element reports its own
`AbsoluteSize` and `AbsolutePosition` independently. To determine the total
screen bounds of the entire chat UI, combine values from both configurations
by computing the union of the two rectangles.

## Properties

### ChatWindowConfiguration.AbsolutePosition

Actual screen position of the default chat window, in pixels.

Read-only property that provides the screen position of the default chat
window (message list) in pixels. Behaves similarly to
[`Class.GuiBase2d.AbsolutePosition`](GuiBase2d.md).

This value represents only the message list portion of the chat UI, not
the entire chat interface. To get the total bounds including the input
bar, see [`Class.ChatInputBarConfiguration.AbsolutePosition`](ChatInputBarConfiguration.md) and combine
both regions. See the code example in the class description above.

- **Type:** `Vector2`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** Unsafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Chat

### ChatWindowConfiguration.AbsoluteSize

Actual screen size of the default chat window, in pixels.

Read-only property that provides the screen size of the default chat
window (message list) in pixels. Behaves similarly to
[`Class.GuiBase2d.AbsoluteSize`](GuiBase2d.md).

This value represents only the message list portion of the chat UI, not
the entire chat interface. To get the total bounds including the input
bar, see [`Class.ChatInputBarConfiguration.AbsoluteSize`](ChatInputBarConfiguration.md) and combine both
regions. See the code example in the class description above.

- **Type:** `Vector2`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** Unsafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Chat

### ChatWindowConfiguration.BackgroundColor3

Background color of the default chat window.

Background color of the default chat window. If the background color is
not overridden, this value will respect the user's
[`Class.GuiService.PreferredTransparency`](GuiService.md) by making the menu more gray as
the transparency of the menu decreases. Default value is
[`Color3.new(25, 27, 29)`](../datatypes/Color3.md).

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### ChatWindowConfiguration.BackgroundTransparency

Background transparency of the default chat window.

Background transparency of the default chat window as a number between `0`
and `1`. This value is multiplied with the user's
[`Class.GuiService.PreferredTransparency`](GuiService.md) to create the effective
background transparency used by the chat window, which may be more opaque
than this value set here. Default value is `0.3`.

- **Type:** `double`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### ChatWindowConfiguration.Enabled

Whether to show the default chat window.

Whether to show the default chat window. Set to `false` to hide.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### ChatWindowConfiguration.FontFace

Font used to render text in the default chat window.

Font used to render text in the default chat window. Default is
[`Enum.Font.BuilderSansMedium`](../enums/Font.md). Does not apply to
[`Class.TextChannelWindow`](TextChannelWindow.md).

- **Type:** [`Datatype.Font`](../datatypes/Font.md)
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### ChatWindowConfiguration.HeightScale

Factor by which the height of the default chat window should be scaled.

Factor by which the height of the default chat window should be scaled.
Must be a value between `0.5` and `2`. Defining a value outside of range
clamps the actual value to the closest bound.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### ChatWindowConfiguration.HorizontalAlignment

Horizontal alignment of the chat window.

Horizontal alignment of the chat window. Behaves similarly to
[`Class.UIGridStyleLayout.HorizontalAlignment`](UIGridStyleLayout.md). Setting to
[`Left`](../enums/HorizontalAlignment.md) or [`Right`](../enums/HorizontalAlignment.md) adding
a small padding away from touching the corresponding horizontal edge of
the screen. Setting to [`Center`](../enums/HorizontalAlignment.md) aligns the window
in the horizontal middle of the screen. Default value is
[`Left`](../enums/HorizontalAlignment.md).

- **Type:** `HorizontalAlignment`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** Unsafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### ChatWindowConfiguration.TextChannelDisplayMode

Determines which text channels the default chat window displays.

Determines which [`TextChannels`](TextChannel.md) the default chat window
displays. The default is [`Enum.TextChannelDisplayMode.AllTextChannels`](../enums/TextChannelDisplayMode.md),
which shows messages from every [`Class.TextChannel`](TextChannel.md) in the experience.

Set this to [`Enum.TextChannelDisplayMode.DefaultTextChannels`](../enums/TextChannelDisplayMode.md) to show only
the channels [`Class.TextChatService`](TextChatService.md) creates when
[`Class.TextChatService.CreateDefaultTextChannels`](TextChatService.md) is enabled, including
general, system, team, and whisper channels. Custom channel messages are
then omitted from the default window, so a [`Class.TextChannelWindow`](TextChannelWindow.md) can
display them without also showing them here. When
[`Class.TextChatService.CreateDefaultTextChannels`](TextChatService.md) is `false`, no default
channels exist, so the default window shows no channel messages.

Experience scripts can read this property, but they cannot change it at
runtime.

- **Type:** `TextChannelDisplayMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### ChatWindowConfiguration.TextColor3

Color of the text in default chat window.

Color of the text in default chat window. Default value is
[`Color3.new(255, 255, 255)`](../datatypes/Color3.md).

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### ChatWindowConfiguration.TextSize

Size of the text in default chat window.

Size of the text in default chat window. Default value is `14`.

- **Type:** `int64`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### ChatWindowConfiguration.TextStrokeColor3

Color of the text stroke for text in default chat window.

Color of the text stroke for text in default chat window. Default value is
[`Color3.new(0, 0, 0)`](../datatypes/Color3.md).

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### ChatWindowConfiguration.TextStrokeTransparency

Transparency of the text stroke for text in default chat window.

Transparency of the text stroke for text in default chat window. Default
value is `0.5`.

- **Type:** `double`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### ChatWindowConfiguration.VerticalAlignment

Vertical alignment of the chat window.

Vertical alignment of the chat window. Behaves similarly to
[`Class.UIGridStyleLayout.VerticalAlignment`](UIGridStyleLayout.md). Setting to
[`Top`](../enums/VerticalAlignment.md) or [`Bottom`](../enums/VerticalAlignment.md) adds a
small padding away from touching the corresponding edge of the screen.
Setting to [`Center`](../enums/VerticalAlignment.md) aligns the window in the
vertical middle of the screen. Default value is
[`Top`](../enums/VerticalAlignment.md).

- **Type:** `VerticalAlignment`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** Unsafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### ChatWindowConfiguration.WidthScale

Factor by which the width of the default chat window should be scaled.

Factor by which the width of the default chat window should be scaled.
Must be a value between `0.5` and `2`. Defining a value outside of range
clamps the actual value to the closest bound.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

## Methods

### ChatWindowConfiguration:DeriveNewMessageProperties

Creates a new [`Class.ChatWindowMessageProperties`](ChatWindowMessageProperties.md) instance that can be
used to customize the appearance of messages in the chat window.

Creates a new [`Class.ChatWindowMessageProperties`](ChatWindowMessageProperties.md) instance that can be
used to customize the appearance of messages in the chat window.
[`Class.ChatWindowMessageProperties`](ChatWindowMessageProperties.md) inherits from
[`Class.TextChatMessageProperties`](TextChatMessageProperties.md).

This is intended to be used during custom
[`Class.TextChatService.OnChatWindowAdded`](TextChatService.md) callbacks.

- **Code samples:** TextChatService-User-Chat, ChatWindowConfiguration-DeriveNewMessageProperties
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Chat

**Returns**

- `ChatWindowMessageProperties` — A new [`Class.ChatWindowMessageProperties`](ChatWindowMessageProperties.md) instance whose values you can modify and return from a [`Class.TextChatService.OnChatWindowAdded`](TextChatService.md) callback to customize how individual messages appear in the chat window.
