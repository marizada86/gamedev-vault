---
title: "TremoloSoundEffect"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/TremoloSoundEffect.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/TremoloSoundEffect.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/TremoloSoundEffect
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d7ce9ea6883e867d60a1af7ee95353b6ad40f976b25e8f0b488685f8d38636e8
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TremoloSoundEffect

Creates a trembling effect on a sound by varying the volume of the sound up
and down.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** SoundEffect

## Description

The TremoloSoundEffect creates a trembling effect on a sound by varying the
volume of the sound up and down.

Like all other [`SoundEffects`](SoundEffect.md), a TremoloSoundEffect can be
applied either to a [`Class.Sound`](Sound.md) or [`Class.SoundGroup`](SoundGroup.md) by being parented to
either.

## Properties

### TremoloSoundEffect.Depth

Controls how much the volume will raise and lower.

Range: 0 to 1 (default 1) Controls how much the volume will raise and
lower. This value ranges between 0 (minimum volume) and 1 (maximum
volume). If set to its minimum, the volume will not oscillate at all.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** LegacySound

### TremoloSoundEffect.Duty

Controls how long during one volume oscillation the effect will be active.

Range: 0 to 1 (default 0.5) Controls how long during one volume
oscillation the effect will be active, specifically what percentage
between 0 (0%) and 1 (100%).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** LegacySound

### TremoloSoundEffect.Frequency

Sets how often the effect will oscillate the volume.

Range: 0.1 to 20 (default 5) Sets how often the effect will oscillate the
volume. Measured in Hz.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** LegacySound
