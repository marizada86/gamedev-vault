---
title: "TextSource"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/TextSource.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/TextSource.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/TextSource
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3c129d93edaf605ea1128cdb7c01ab321f8c8f652854b6e3932e97c1ec860ef9
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TextSource

Represents a speaker in a [`Class.TextChannel`](TextChannel.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable

## Description

Represents a speaker in a [`Class.TextChannel`](TextChannel.md).

[`TextSources`](TextSource.md) provide details on permissions users have in
[`TextChannels`](TextChannel.md). There may be multiple
[`TextSources`](TextSource.md) for a user if that user belongs in multiple
[`TextChannels`](TextChannel.md).

Create [`TextSources`](TextSource.md) with [`Class.TextChannel:AddUserAsync()`](TextChannel.md),
which adds a [`Class.TextSource`](TextSource.md) to the [`Class.TextChannel`](TextChannel.md) as a descendant.

Remove [`TextSources`](TextSource.md) by calling [`Class.TextSource.Destroy`](TextSource.md).

Name of a [`Class.TextSource`](TextSource.md) is the [`Class.Player.DisplayName`](Player.md) of the user
associated with the [`Class.TextSource`](TextSource.md) via [`Class.TextSource.UserId`](TextSource.md).

To learn more about using TextSources, see
[In-Experience Text Chat](../../../chat/in-experience-text-chat.md).

## Properties

### TextSource.CanSend

Determines whether the user can send messages to the [`Class.TextChannel`](TextChannel.md).

Determines whether the user can send messages to the [`Class.TextChannel`](TextChannel.md).

If `false`, user can only read messages in the [`Class.TextChannel`](TextChannel.md).

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Chat

### TextSource.UserId

UserId of the user represented by the [`Class.TextSource`](TextSource.md).

UserId of the user represented by the [`Class.TextSource`](TextSource.md).

Support for non-user entities may be added in the future via passing in
negative numbers for this property.

- **Type:** `int64`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Chat
