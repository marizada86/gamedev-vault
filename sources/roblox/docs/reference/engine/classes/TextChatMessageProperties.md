---
title: "TextChatMessageProperties"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/TextChatMessageProperties.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/TextChatMessageProperties.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/TextChatMessageProperties
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 850124ec408d3674617778a3ba9396bd5fb09df79dfac38d3613cd3b0e802008
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TextChatMessageProperties

Overrides [`Class.TextChatMessage`](TextChatMessage.md) properties when returned by callbacks
defined in [`Class.TextChatService.OnIncomingMessage`](TextChatService.md) or
[`Class.TextChannel.OnIncomingMessage`](TextChannel.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Descendants:** BubbleChatMessageProperties, ChatWindowMessageProperties

## Description

Overrides [`Class.TextChatMessage`](TextChatMessage.md) properties like
[`ChatWindowMessageProperties`](TextChatMessage.md)
and
[`BubbleChatMessageProperties`](TextChatMessage.md)
when returned by callbacks defined in
[`Class.TextChatService.OnIncomingMessage`](TextChatService.md) or
[`Class.TextChannel.OnIncomingMessage`](TextChannel.md). These properties are useful for
customizing the appearance of a message with
[rich text](../../../ui/rich-text.md) tags.

For sample code, see
[Assign chat tags](../../../chat/examples/group-chat-tags.md).

If you return empty strings for any of these properties,
[`Class.TextChatService`](TextChatService.md) ignores them and **doesn't** override the original
values.

## Properties

### TextChatMessageProperties.PrefixText

The [`Class.TextChatMessage.PrefixText`](TextChatMessage.md) to override.

The [`Class.TextChatMessage.PrefixText`](TextChatMessage.md) to override.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Chat

### TextChatMessageProperties.Text

The [`Class.TextChatMessage.Text`](TextChatMessage.md) to override.

The [`Class.TextChatMessage.Text`](TextChatMessage.md) to override.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Chat

### TextChatMessageProperties.Translation

The [`Class.TextChatMessage.Translation`](TextChatMessage.md) to override.

The [`Class.TextChatMessage.Translation`](TextChatMessage.md) to override; represents
[automatically translated](../../../production/localization/automatic-translations.md)
and filtered text messages based on players' localization settings.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Chat
