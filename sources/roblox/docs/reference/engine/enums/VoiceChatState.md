---
title: "VoiceChatState"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/VoiceChatState.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/VoiceChatState.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/VoiceChatState
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b9b41863b3e71c40b8fe61247a7dae3a4281b33570339c2de64293a744fd6e8a
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# VoiceChatState

Describes the connection state of a local player's voice chat session.

- **Kind:** enum

## Description

Describes the connection state of a local player's voice chat session. The
session progresses through the [`Enum.VoiceChatState`](VoiceChatState.md) items from idle, through
joining, to joined, and then to leaving, ended, or failed when the session
concludes.

## Items

- **Idle** (value 0) — The player is not connected to voice chat and no join attempt is in progress.
- **Joining** (value 1) — A voice chat join attempt is in progress for the first time.
- **JoiningRetry** (value 2) — A voice chat join is being retried after a previous attempt did not succeed.
- **Joined** (value 3) — The player has successfully joined the voice chat session and is actively connected.
- **Leaving** (value 4) — The player is in the process of disconnecting from the voice chat session.
- **Ended** (value 5) — The voice chat session has ended normally.
- **Failed** (value 6) — The voice chat session ended due to an error, such as a failure to join or a mid-session error.
