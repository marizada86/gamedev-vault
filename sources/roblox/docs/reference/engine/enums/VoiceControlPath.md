---
title: "VoiceControlPath"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/VoiceControlPath.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/VoiceControlPath.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/VoiceControlPath
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 10f8ebfacb9e97a0e3622a3e3a5e48d40705a8d099dc3c02f06af83c3c347c2b
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# VoiceControlPath

Identifies which leg of a voice chat control-plane operation is being
reported.

- **Kind:** enum

## Description

Identifies which voice control-plane path triggered a [`Class.VoiceChatService`](../classes/VoiceChatService.md)
event such as `RelayCandidatesGathered` or `VoiceSetupFailed`:
[`Enum.VoiceControlPath.Join`](VoiceControlPath.md) (enter a voice room),
[`Enum.VoiceControlPath.Publish`](VoiceControlPath.md) (send local microphone audio), or
[`Enum.VoiceControlPath.Subscribe`](VoiceControlPath.md) (receive remote audio).

## Items

- **Publish** (value 0) — Represents the outbound audio path, through which a client sends local microphone audio to the room.
- **Subscribe** (value 1) — Represents the inbound audio path, through which a client receives remote participants' audio streams.
- **Join** (value 2) — Represents the room-join path, through which a client establishes membership in a voice room.
