---
title: "BubbleChatMessageProperties"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/BubbleChatMessageProperties.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/BubbleChatMessageProperties.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/BubbleChatMessageProperties
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 02963159cb7f7f49e2ad35151b03ffab689dc49f82b2667b7f17d3b690f3e0b8
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# BubbleChatMessageProperties

Overrides [`Class.BubbleChatConfiguration`](BubbleChatConfiguration.md) properties for an individual bubble
chat message.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** TextChatMessageProperties

## Description

Overrides [`Class.BubbleChatConfiguration`](BubbleChatConfiguration.md) properties for an individual bubble
chat message. Return an instance of this class from the
[`Class.TextChatService.OnBubbleAdded`](TextChatService.md) callback to customize the appearance of
a single message's bubble; any property set here takes precedence over the
game-wide [`Class.BubbleChatConfiguration`](BubbleChatConfiguration.md).

## Properties

### BubbleChatMessageProperties.BackgroundColor3

Background color of bubbles.

Background color of bubbles in [`Datatype.Color3`](../datatypes/Color3.md).

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Chat

### BubbleChatMessageProperties.BackgroundTransparency

Background transparency of bubbles.

Background transparency of bubbles.

- **Type:** `double`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Chat

### BubbleChatMessageProperties.FontFace

Font of the bubble text.

Font of the bubble text in [`Datatype.Font`](../datatypes/Font.md).

- **Type:** [`Datatype.Font`](../datatypes/Font.md)
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Chat

### BubbleChatMessageProperties.TailVisible

Determines whether the tail at the bottom of the chat bubble is visible.

Determines whether the tail at the bottom of the chat bubble is visible.
Defaults to `true`.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Chat

### BubbleChatMessageProperties.TextColor3

Color of bubble text.

Color of bubble text in [`Datatype.Color3`](../datatypes/Color3.md).

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Chat

### BubbleChatMessageProperties.TextSize

Size of bubble text.

Size of bubble text.

- **Type:** `int64`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Chat
