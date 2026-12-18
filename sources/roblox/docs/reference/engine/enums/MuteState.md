---
title: "MuteState"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/MuteState.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/MuteState.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/MuteState
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b9e6cedebf576706ef619ec122b608aba7ced1b10a7c1c0ff9323eb1130ab674
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# MuteState

Describes whether a voice chat participant's microphone is actively
transmitting audio.

- **Kind:** enum

## Description

[`Enum.MuteState`](MuteState.md) is the microphone mute status of a local player in a voice
chat session. It is passed in [`Class.VoiceChatService`](../classes/VoiceChatService.md) events such as
`VoiceChatPlayerMuteStateChangedClientToServer` and
`VoiceChatPlayerMuteStateChangedServerToClient`. Defaults to
[`Enum.MuteState.Unmuted`](MuteState.md).

## Items

- **Unmuted** (value 0) — The participant's microphone is active and transmitting audio.
- **Muted** (value 1) — The participant's microphone is muted and not transmitting audio.
