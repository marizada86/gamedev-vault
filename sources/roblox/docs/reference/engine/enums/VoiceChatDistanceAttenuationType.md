---
title: "VoiceChatDistanceAttenuationType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/VoiceChatDistanceAttenuationType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/VoiceChatDistanceAttenuationType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/VoiceChatDistanceAttenuationType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9c1524fad305a63193f699b2eab8634e679b7a221e88d02bac8f6b5b07bb213d
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# VoiceChatDistanceAttenuationType

Enum used for preset distance attenuation curve options in the default voice
chat setup.

- **Kind:** enum

## Description

Each value in this enum represents a distance attenuation curve that can be
used by [`Class.VoiceChatService`](../classes/VoiceChatService.md) when creating the default voice chat setup
using [`Class.AudioDeviceInput`](../classes/AudioDeviceInput.md) and [`Class.AudioEmitter`](../classes/AudioEmitter.md) objects.

## Items

- **Inverse** (value 0) — Represents a distance attenuation curve that follows the inverse-squared law. This is identical to the default distance attenuation of an [`Class.AudioEmitter`](../classes/AudioEmitter.md) instance.
- **Legacy** (value 1) — Represents a linear-squared distance attenuation curve with a minimum distance of `7` and a maximum distance of `80`. This is identical to the distance attenuation used in the internal-only default voice setup that does not use [`Class.AudioDeviceInput`](../classes/AudioDeviceInput.md) and [`Class.AudioEmitter`](../classes/AudioEmitter.md) objects.
