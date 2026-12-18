---
title: "WhisperChatPrivacyMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/WhisperChatPrivacyMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/WhisperChatPrivacyMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/WhisperChatPrivacyMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d435bc8c43a390e65f4c66210ef428576aefa6f2b29ef750810ab88981b754ff
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# WhisperChatPrivacyMode

Describes which other players a player allows to initiate a whisper (direct)
chat with them in an experience.

- **Kind:** enum

## Description

Describes which other players a player allows to initiate a whisper (direct)
chat with them in an experience. A whisper chat is only permitted when
**both** the sender and the recipient have
[`Enum.WhisperChatPrivacyMode.AllUsers`](WhisperChatPrivacyMode.md); if either player's mode is
[`Enum.WhisperChatPrivacyMode.NoOne`](WhisperChatPrivacyMode.md), the private chat is blocked. The setting
comes from the player's account privacy configuration and is applied when the
[`Class.Player`](../classes/Player.md) object is created. Defaults to
[`Enum.WhisperChatPrivacyMode.NoOne`](WhisperChatPrivacyMode.md).

## Items

- **AllUsers** (value 0) — The player allows any other player in the experience to initiate a whisper chat with them.
- **NoOne** (value 1) — The player does not allow any other player to initiate a whisper chat with them.
