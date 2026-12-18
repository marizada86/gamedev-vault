---
title: "ChatCallbackType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ChatCallbackType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ChatCallbackType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ChatCallbackType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0ec9f0cc4f9356ac3fe21ad2aff4a34eb55e31591cc6ae905b895830168323a2
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ChatCallbackType

Identifies a hook point in the legacy Luau chat pipeline for use with
[`Class.Chat:RegisterChatCallback()`](../classes/Chat.md) and [`Class.Chat:InvokeChatCallback()`](../classes/Chat.md).

- **Kind:** enum

## Description

Enumerates the callback hook points available in the legacy Luau chat system.
Pass a value to [`Class.Chat:RegisterChatCallback()`](../classes/Chat.md) to bind a function to the
corresponding event, and to [`Class.Chat:InvokeChatCallback()`](../classes/Chat.md) to invoke the
registered function for that event. Each value targets either the client or
the server; attempting to register a server-only callback on the client (or
vice versa) raises an error.

## Items

- **OnCreatingChatWindow** (value 1) — Client-only callback invoked before the chat window is constructed, allowing custom settings to be supplied.
- **OnClientSendingMessage** (value 2) — Client-only callback reserved for when the client sends a message; not currently invoked.
- **OnClientFormattingMessage** (value 3) — Client-only callback invoked before a message is displayed, allowing its display data to be modified.
- **OnServerReceivingMessage** (value 17) — Server-only callback invoked when the server receives a message from a speaker, allowing the message to be modified or suppressed.
