---
title: "PlayerChatType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/PlayerChatType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/PlayerChatType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/PlayerChatType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ca55eee034357f40d6b629c1dd04f4469c09a077a09469ca95fe0f24947e4f34
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PlayerChatType

Determines the style of a chat message.

- **Kind:** enum

## Description

Used by Roblox's Chat to determine the style of a chat message. If you want to
check for this kind of stuff, see [`Class.Player.Chatted`](../classes/Player.md).

## Items

- **All** (value 0) — A global message that everyone can receive.
- **Team** (value 1) — A team message only players in the same team can receive.
- **Whisper** (value 2) — A whispered message only the person it's whispered to can receive.
