---
title: "EqualizerSoundEffect"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/EqualizerSoundEffect.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/EqualizerSoundEffect.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/EqualizerSoundEffect
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 80defb9c8e25eb0b214b65c2fc47d00ef99697540dfaef91adfd5b47e267c83b
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# EqualizerSoundEffect

Controls the volume of incoming audio across three frequency ranges.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** SoundEffect

## Description

An equalizer allows for control of the volume of various frequency ranges for
the [`Class.Sound`](Sound.md) or [`Class.SoundGroup`](SoundGroup.md) the effect is parented to. This can be
used to highlight particular elements of audio or minimize or outright
eliminate others. The [`Class.EqualizerSoundEffect`](EqualizerSoundEffect.md) gives control over three
ranges of frequency: Low, Mid, and High. Their specific frequencies are as
follows:

- Low: 0 - 400 Hz
- Mid: 400 - 4000 Hz
- High: 4000+ Hz

## Properties

### EqualizerSoundEffect.HighGain

The output volume of frequencies greater than 4000 Hz.

Range: -80 to 10 (default 0) The output volume of frequencies greater than
4000 Hz. Measured in dB.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** LegacySound

### EqualizerSoundEffect.LowGain

The output volume of frequencies lower than 400 Hz.

Range: -80 to 10 (default 0) The output volume of frequencies lower than
400 Hz. Measured in dB.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** LegacySound

### EqualizerSoundEffect.MidGain

The output volume of frequencies between 400 and 4000 Hz.

Range: -80 to 10 (default 0) The output volume of frequencies between 400
and 4000 Hz. Measured in dB.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** LegacySound
