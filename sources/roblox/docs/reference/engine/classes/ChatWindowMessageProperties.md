---
title: "ChatWindowMessageProperties"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ChatWindowMessageProperties.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ChatWindowMessageProperties.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ChatWindowMessageProperties
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: dfbacade7e70385493b677bda7ba93f85e5762d0a2029c9c326a5b6005b9cab0
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ChatWindowMessageProperties

Customizes the appearance of an individual text chat message displayed in the
chat window.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** TextChatMessageProperties
- **Tags:** NotCreatable

## Description

Can be used to customize the appearance of text chat messages sent to the
ChatWindow. Inherits from `Class.TextChatMessageProperies`. To create a new
`ChatWindowMessageProperties` instance, use
[`Class.ChatWindowConfiguration:DeriveNewMessageProperties()`](ChatWindowConfiguration.md) which will have
the current properties from [`Class.ChatWindowConfiguration`](ChatWindowConfiguration.md).

```lua
local TextChatService = game:GetService("TextChatService")

local ChatWindowConfiguration = TextChatService:FindFirstChildOfClass("ChatWindowConfiguration")

TextChatService.OnChatWindowAdded = function(message: TextChatMessage)
  -- Derive chat message properties
  local properties = ChatWindowConfiguration:DeriveNewMessageProperties()

  -- Change color of message within the chat window
  properties.TextColor3 = Color3.fromRGB(255, 121, 121)

  return properties
end
```

## Properties

### ChatWindowMessageProperties.FontFace

Font used to render text in the chat window.

Determines the font used to render text in the chat window. Default is
[`Enum.Font.BuilderSansMedium`](../enums/Font.md).

- **Type:** [`Datatype.Font`](../datatypes/Font.md)
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Chat

### ChatWindowMessageProperties.PrefixTextProperties

Determines the properties of the
[`PrefixText`](TextChatMessage.md) preceding the chat message.

Determines the properties of the [`Class.TextChatMessage.PrefixText`](TextChatMessage.md)
preceding the chat message.

- **Type:** `ChatWindowMessageProperties`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Chat

### ChatWindowMessageProperties.TextColor3

Color of the text in the chat window.

Determines the color of the text in the chat window. Default value is
`Datatype.Color3.fromRGB(255, 255, 255)` (white).

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Chat

### ChatWindowMessageProperties.TextSize

Size of the text in the chat window.

Determines the size of the text in the chat window.

- **Type:** `int`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Chat

### ChatWindowMessageProperties.TextStrokeColor3

Stroke color applied to text in the chat window.

Determines the stroke color applied to text in the chat window. Default
value is `Datatype.Color3.fromRGB(0, 0, 0)` (black).

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Chat

### ChatWindowMessageProperties.TextStrokeTransparency

Transparency of the stroke applied to text in the chat window.

Determines the transparency of the stroke applied to text in the chat
window. Default value is `0.5`.

- **Type:** `double`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Chat
