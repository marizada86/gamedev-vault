---
title: "ReverbSoundEffect"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ReverbSoundEffect.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ReverbSoundEffect.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ReverbSoundEffect
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: fa1494fbca88022aca6b6452180eb5066ebbc8d2a0c0c63082623d5fec0fcbae
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ReverbSoundEffect

Reverberates audio, simulating the effect of bouncing off walls in a room.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** SoundEffect

## Description

The **ReverbSoundEffect** simulates the effect of sounds bouncing off of
several surfaces (such as walls in a room), which causes several overlapping
echoes that arrive at the listener at slightly offset times.

Like all other [`SoundEffects`](SoundEffect.md), a [`Class.ReverbSoundEffect`](ReverbSoundEffect.md)
can be applied either to a [`Class.Sound`](Sound.md) or [`Class.SoundGroup`](SoundGroup.md) by being
parented to either.

## Properties

### ReverbSoundEffect.DecayTime

Sets how long it takes for the reverberating echoes to fade out
completely.

Range: 0.1 to 20 (default 1.5) Sets how long it takes for the
reverberating echoes to fade out completely. Larger decay times simulate
larger (empty) spaces

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** LegacySound

### ReverbSoundEffect.Density

Controls how many reflections are generated.

Range: 0 to 1 (default 1) Controls how many reflections are generated.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** LegacySound

### ReverbSoundEffect.Diffusion

Controls how smooth and reflective the simulated surfaces are.

Range: 0 to 1 (default 1) Controls how smooth and reflective the simulated
surfaces are. The lower this value, the more discrete the echoes are. At
higher levels the echos will blend more.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** LegacySound

### ReverbSoundEffect.DryLevel

The output volume of the original sound.

Range: -80 to 10 (default -6) The output volume of the original sound.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** LegacySound

### ReverbSoundEffect.WetLevel

The output volume of the echoed effect.

Range: -80 to 10 (default 0) The output volume of the echoed effect.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** LegacySound
