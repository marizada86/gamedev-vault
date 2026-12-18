---
title: "ChatVersion"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ChatVersion.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ChatVersion.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ChatVersion
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 27471448eae0756ac7e0defa452cef1b8b9d5cde109116245519445ab7028197
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ChatVersion

Determines whether [`Class.TextChatService`](../classes/TextChatService.md) should be fully enabled or to allow
the legacy system.

- **Kind:** enum

## Description

Determines whether [`Class.TextChatService`](../classes/TextChatService.md) should be fully enabled or to allow
the legacy system.

[`Class.TextChatService.ChatVersion`](../classes/TextChatService.md) is not scriptable and must be set in
Studio.

## Items

- **LegacyChatService** (value 0) — Enables the legacy chat system.
- **TextChatService** (value 1) — Enables [`Class.TextChatService`](../classes/TextChatService.md) chat and prevents legacy chat system behavior.
