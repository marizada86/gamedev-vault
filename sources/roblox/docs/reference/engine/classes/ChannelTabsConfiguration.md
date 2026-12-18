---
title: "ChannelTabsConfiguration"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ChannelTabsConfiguration.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ChannelTabsConfiguration.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ChannelTabsConfiguration
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 27d0435087c7edc3379e7775167c13d1e92c1372028f0c21bc7509f8b62b549d
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ChannelTabsConfiguration

Configures properties of the optional channel tabs in the default chat window.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** TextChatConfigurations
- **Tags:** NotCreatable

## Description

Configures properties of the optional channel tabs in the default chat window.
It is parented to [`Class.TextChatService`](TextChatService.md).

To learn more, see
[Customizing the Chat Window](../../../chat/chat-window.md).

## Properties

### ChannelTabsConfiguration.AbsolutePosition

Actual screen position of the channel tab bar, in pixels.

Read-only property that provides the screen position of the channel tab
bar in pixels. Behaves similarly to [`Class.GuiBase2d.AbsolutePosition`](GuiBase2d.md).

- **Type:** `Vector2`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Chat

### ChannelTabsConfiguration.AbsoluteSize

Actual screen size of the channel tab bar, in pixels.

Read-only property that provides the screen size of the channel tab bar in
pixels. Behaves similarly to [`Class.GuiBase2d.AbsoluteSize`](GuiBase2d.md).

- **Type:** `Vector2`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Chat

### ChannelTabsConfiguration.BackgroundColor3

Background color of the channel tabs.

Background color of the channel tabs. If the background color is not
overridden, this value will respect the user's
[`Class.GuiService.PreferredTransparency`](GuiService.md) by making the menu more gray as
the transparency of the menu decreases. Default value is
[`Color3.new(25, 27, 29)`](../datatypes/Color3.md).

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### ChannelTabsConfiguration.BackgroundTransparency

Background transparency of the channel tabs.

Background transparency of the channel tabs as a number between `0` and
`1`. This value is multiplied with the user's
[`Class.GuiService.PreferredTransparency`](GuiService.md) to create the effective
background transparency used by the channel tabs, which may be more opaque
than this value set here. Default value is `0`.

- **Type:** `double`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### ChannelTabsConfiguration.Enabled

Whether to show the channel tabs.

Whether to show the channel tabs. Set to `false` to hide.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### ChannelTabsConfiguration.FontFace

Font used to render text in the channel tabs.

Font used to render text in the channel tabs. Default is
[`Enum.Font.BuilderSansBold`](../enums/Font.md).

- **Type:** [`Datatype.Font`](../datatypes/Font.md)
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### ChannelTabsConfiguration.HoverBackgroundColor3

Background color of a channel tab when hovering over it.

Background color of a channel tab when hovering over it. Default value is
[`Color3.new(125, 125, 125)`](../datatypes/Color3.md).

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### ChannelTabsConfiguration.SelectedTabTextColor3

Color of text in a selected tab.

Color of text in a selected tab. Default value is
[`Color3.new(255, 255, 255)`](../datatypes/Color3.md).

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### ChannelTabsConfiguration.TextColor3

Color of text in an unselected tab.

Color of text in an unselected tab. Default value is
[`Color3.new(175, 175, 175)`](../datatypes/Color3.md).

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### ChannelTabsConfiguration.TextSize

Size of the text in channel tabs.

Size of the text in channel tabs. Default value is `14`.

- **Type:** `int64`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### ChannelTabsConfiguration.TextStrokeColor3

Color of the text stroke for text in channel tabs.

Color of the text stroke for text in channel tabs. Default value is
[`Color3.new(0, 0, 0)`](../datatypes/Color3.md).

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### ChannelTabsConfiguration.TextStrokeTransparency

Transparency of the text stroke for text in channel tabs.

Transparency of the text stroke for text in channel tabs. Default value is
`1`.

- **Type:** `double`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat
