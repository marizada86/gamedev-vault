---
title: "ChatInputBarConfiguration"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ChatInputBarConfiguration.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ChatInputBarConfiguration.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ChatInputBarConfiguration
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 07ee987a9705d5dd3338acac2dd6a5d5c7191a9a976723b5265832c7c72fea65
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ChatInputBarConfiguration

Configures properties of the default chat input bar.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** TextChatConfigurations
- **Tags:** NotCreatable
- **Code samples:** ChatWindowConfiguration-Get-Total-Chat-Bounds

## Description

Configures properties of the default text chat input bar. It is parented to
[`Class.TextChatService`](TextChatService.md).

###### Chat UI composition

The default chat UI is composed of two separate elements: the **chat window**
(message list) configured by [`Class.ChatWindowConfiguration`](ChatWindowConfiguration.md), and the **chat
input bar** configured by this object. Each element reports its own
`AbsoluteSize` and `AbsolutePosition` independently. To determine the total
screen bounds of the entire chat UI, combine values from both configurations
by computing the union of the two rectangles.

## Properties

### ChatInputBarConfiguration.AbsolutePosition

Actual screen position of the default chat input bar in pixels.

Read-only property that provides the screen position of the default chat
input bar in pixels. Behaves similarly to
[`Class.GuiBase2d.AbsolutePosition`](GuiBase2d.md).

This value represents only the input bar portion of the chat UI, not the
entire chat interface. To get the total bounds including the message list,
see [`Class.ChatWindowConfiguration.AbsolutePosition`](ChatWindowConfiguration.md) and combine both
regions.

- **Type:** `Vector2`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** Unsafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Chat

### ChatInputBarConfiguration.AbsoluteSize

Actual screen size of the default chat input bar in pixels.

Read-only property that provides the screen size of the default chat input
bar in pixels. Behaves similarly to [`Class.GuiBase2d.AbsoluteSize`](GuiBase2d.md).

This value represents only the input bar portion of the chat UI, not the
entire chat interface. To get the total bounds including the message list,
see [`Class.ChatWindowConfiguration.AbsoluteSize`](ChatWindowConfiguration.md) and combine both regions.

- **Type:** `Vector2`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** Unsafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Chat

### ChatInputBarConfiguration.AutocompleteEnabled

Whether to enable autocomplete for the chat input bar.

Whether to enable autocomplete for the chat input bar. Set to `false` to
disable autocomplete.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### ChatInputBarConfiguration.BackgroundColor3

Background color of the default chat input bar.

Background color of the default chat input bar. Default value is
[`Color3.new(25, 27, 29)`](../datatypes/Color3.md).

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### ChatInputBarConfiguration.BackgroundTransparency

Background transparency of the default chat input bar.

Background transparency of the default chat input bar as a number between
`0` and `1`. This value is multiplied with the user's
[`Class.GuiService.PreferredTransparency`](GuiService.md) to create the effective
background transparency used by the chat input bar, which may be more
opaque than this value set here. Default value is `0.2`.

- **Type:** `double`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### ChatInputBarConfiguration.Enabled

Whether to show the default chat input bar.

Whether to show the default chat input bar. Set to `false` to hide.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### ChatInputBarConfiguration.FontFace

Font used to render text in the default chat input bar.

Font used to render text in the default chat input bar. Default is
[`Enum.Font.BuilderSansMedium`](../enums/Font.md). Does not apply to [`Class.TextChannelWindow`](TextChannelWindow.md)
instances.

- **Type:** [`Datatype.Font`](../datatypes/Font.md)
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### ChatInputBarConfiguration.IsFocused

Whether the default chat input bar is focused or not.

Indicates whether the default chat input bar is focused or not. Useful for
firing property changed events so you can implement callback functions
that respond to changes in the input bar's focus state.

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **Code samples:** ChatInputBarConfiguration-Typing-Indicator
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** Unsafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Chat

### ChatInputBarConfiguration.KeyboardKeyCode

Additional key users can press to trigger focusing on the default chat
input bar.

Additional key users can press to trigger focusing on the default chat
input bar. Useful when you want to have an extra hotkey for focusing in
addition to the <kbd>/</kbd> key.

- **Type:** `KeyCode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### ChatInputBarConfiguration.PlaceholderColor3

Color of the text of the placeholder text in the default chat input bar.

Color of the text of the placeholder text in the default chat input bar.
Default value is [`Color3.new(178, 178, 178)`](../datatypes/Color3.md).

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### ChatInputBarConfiguration.TargetTextChannel

A reference to the target [`Class.TextChannel`](TextChannel.md).

Determines which [`Class.TextChannel`](TextChannel.md) to use when the user sends a message
with the default chat input bar.

- **Type:** `TextChannel`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### ChatInputBarConfiguration.TextBox

Reference to a designated [`Class.TextBox`](TextBox.md) instance that sends messages on
behalf of the user.

Reference to a designated [`Class.TextBox`](TextBox.md) instance that sends messages on
behalf of the user. You can use it to further integrate your custom chat
input bar UI into your experience by freely manipulating appearance,
location, and layout. When opting to set this property to a custom
[`Class.TextBox`](TextBox.md), you don't need to write any code for the following
behavior:

- When a user types a message and presses [`Enum.KeyCode.Return`](../enums/KeyCode.md), the
  message will be sent to
  [`Class.ChatInputBarConfiguration.TargetTextChannel`](ChatInputBarConfiguration.md).
- When a message is sent, [`Class.TextBox.Text`](TextBox.md) will automatically clear.

For security, some limitations are imposed on the [`Class.TextBox`](TextBox.md) when it
is promoted to [`Class.ChatInputBarConfiguration.TextBox`](ChatInputBarConfiguration.md). Luau code will
not be able to:

- Change the [`Class.TextBox.Text`](TextBox.md) property.
- Use the [`Class.TextBox:CaptureFocus()`](TextBox.md) or [`Class.TextBox:ReleaseFocus()`](TextBox.md)
  methods.

- **Type:** `TextBox`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Chat

### ChatInputBarConfiguration.TextColor3

Color of the text in default chat input bar.

Color of the text in default chat input bar. Default value is
[`Color3.new(255, 255, 255)`](../datatypes/Color3.md).

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### ChatInputBarConfiguration.TextSize

Size of the text in default chat input bar.

Size of the text in default chat input bar. Default value is `14`.

- **Type:** `int64`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### ChatInputBarConfiguration.TextStrokeColor3

Color of the text stroke for text in default chat input bar.

Color of the text stroke for text in default chat input bar. Default value
is [`Color3.new(0, 0, 0)`](../datatypes/Color3.md).

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### ChatInputBarConfiguration.TextStrokeTransparency

Transparency of the text stroke for text in default chat input bar.

Transparency of the text stroke for text in default chat input bar.
Default value is `0.5`.

- **Type:** `double`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat
