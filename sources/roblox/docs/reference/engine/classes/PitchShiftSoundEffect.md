---
title: "PitchShiftSoundEffect"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/PitchShiftSoundEffect.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/PitchShiftSoundEffect.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/PitchShiftSoundEffect
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 05e62b74467c269eef9547ec1dfbe1364f0e97e8409c25b797198b85f8edf69f
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PitchShiftSoundEffect

Adjusts the pitch of a sound without changing its playback speed.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** SoundEffect

## Description

The PitchShiftSoundEffect raises or lowers the pitch of the associated Sound
or SoundGroup without changing the playback speed of the audio. This effect
can be computationally expensive.

## Properties

### PitchShiftSoundEffect.Octave

The percentage to shift the original pitch.

Range: 0.5 to 2 (default 1.25) The percentage to shift the original pitch.
Setting this to its minimum (0.5) lowers the octave by 1, setting this to
its maximum (2) increases the octave by 1.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** LegacySound
