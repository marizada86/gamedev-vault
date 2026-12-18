---
title: "TextChatMessageStatus"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/TextChatMessageStatus.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/TextChatMessageStatus.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/TextChatMessageStatus
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 22f831c82e285797248096cbe6e63ba9958227affaf565505e13252223e5fe89
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TextChatMessageStatus

Indicates the status of a [`Class.TextChatMessage`](../classes/TextChatMessage.md).

- **Kind:** enum

## Description

Indicates the status of a [`Class.TextChatMessage`](../classes/TextChatMessage.md). The
[`Class.TextChatMessage.Status`](../classes/TextChatMessage.md) property is set by
[`Class.TextChannel:SendAsync()`](../classes/TextChannel.md) to report the outcome of an attempted send. A
status of [`Enum.TextChatMessageStatus.Success`](TextChatMessageStatus.md) means the message passed all
server-side checks; any other value identifies the reason the message was
blocked or has not yet completed delivery.

## Items

- **Unknown** (value 1) — Generic failed status for any other [`Class.TextChannel:SendAsync()`](../classes/TextChannel.md) failures.
- **Success** (value 2) — Message has no issues.
- **Sending** (value 3) — Message is sending.
- **TextFilterFailed** (value 4) — Text filter failed to process the message.
- **Floodchecked** (value 5) — Message is from a user sending messages too frequently.
- **InvalidPrivacySettings** (value 6) — Message can't be sent because of the user's chat privacy settings.
- **InvalidTextChannelPermissions** (value 7) — Message's [`Class.TextSource`](../classes/TextSource.md) is either not in the intended [`Class.TextChannel`](../classes/TextChannel.md) or [`Class.TextSource.CanSend`](../classes/TextSource.md) is `false`.
- **MessageTooLong** (value 8) — Message is too long.
- **ModerationTimeout** (value 9) — Message can't be sent because the user has an active moderation timeout on chat.
