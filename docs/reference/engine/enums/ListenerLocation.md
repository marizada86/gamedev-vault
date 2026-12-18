---
title: "ListenerLocation"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ListenerLocation.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ListenerLocation.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ListenerLocation
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5e84a124d95c3ddf8dee5c7217731366d3090e23606b12ccd1ed61e96f57112b
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ListenerLocation

Enum used with [`Class.SoundService.DefaultListenerLocation`](../classes/SoundService.md) to determine where
an [`Class.AudioListener`](../classes/AudioListener.md) is placed by default.

- **Kind:** enum

## Description

Enum used with [`Class.SoundService.DefaultListenerLocation`](../classes/SoundService.md) to determine where
an [`Class.AudioListener`](../classes/AudioListener.md) is placed by default.

## Items

- **Default** (value 0) — Behavior depends on the value of [`Class.VoiceChatService.EnableDefaultVoice`](../classes/VoiceChatService.md) and [`Class.VoiceChatService.UseAudioApi`](../classes/VoiceChatService.md). When using the default voice setup with the audio API, this behaves similarly to `Camera`.
- **None** (value 1) — No [`Class.AudioListener`](../classes/AudioListener.md) will be created by default, but they can be created separately by scripts.
- **Character** (value 2) — All of the following, resulting in the world being heard from the position of your character while matching the orientation of your camera. - An [`Class.Attachment`](../classes/Attachment.md) will be created and parented to the   [`PrimaryPart`](../classes/Model.md) of the local player's   [`Character`](../classes/Player.md) model. - An [`Class.AudioListener`](../classes/AudioListener.md) will be created and parented to the   [`Class.Attachment`](../classes/Attachment.md). - An [`Class.AudioDeviceOutput`](../classes/AudioDeviceOutput.md) will be created and parented to   [`Class.SoundService`](../classes/SoundService.md). - A [`Class.Wire`](../classes/Wire.md) will be created and parented to the previously-created   [`Class.AudioListener`](../classes/AudioListener.md). The wire's   [`SourceInstance`](../classes/Wire.md) will be set to the   previously-created [`Class.AudioListener`](../classes/AudioListener.md) and its   [`TargetInstance`](../classes/Wire.md) will be set to the   previously-created [`Class.AudioDeviceOutput`](../classes/AudioDeviceOutput.md). - The previously-created [`Class.Attachment`](../classes/Attachment.md) will be updated once per frame   to face the same direction as [`Class.Workspace.CurrentCamera`](../classes/Workspace.md).
- **Camera** (value 3) — All of the following, resulting in the world being heard from the perspective (postition and orientation) of the camera. - An [`Class.AudioListener`](../classes/AudioListener.md) will be created and parented to   [`Class.Workspace.CurrentCamera`](../classes/Workspace.md). - An [`Class.AudioDeviceOutput`](../classes/AudioDeviceOutput.md) will be created and parented to   [`Class.SoundService`](../classes/SoundService.md). - A [`Class.Wire`](../classes/Wire.md) will be created and parented to the previously-created   [`Class.AudioListener`](../classes/AudioListener.md). The wire's   [`SourceInstance`](../classes/Wire.md) will be set to the   previously-created [`Class.AudioListener`](../classes/AudioListener.md) and its   [`TargetInstance`](../classes/Wire.md) will be set to the   previously-created [`Class.AudioDeviceOutput`](../classes/AudioDeviceOutput.md).
