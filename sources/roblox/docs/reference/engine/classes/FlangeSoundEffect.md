---
title: "FlangeSoundEffect"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/FlangeSoundEffect.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/FlangeSoundEffect.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/FlangeSoundEffect
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b5d24774bc736b372d67d7bccf3620714f0f254d72e605cae7b89b079e6b4470
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# FlangeSoundEffect

Creates a sweeping or swooshing effect on a sound.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** SoundEffect

## Description

The FlangeSoundEffect creates a sweeping or swooshing effect on the Sound or
SoundGroup it is applied to. It does this by copying the original audio signal
and playing on top of the original but slightly offset and modulated.

Like all other [`Class.SoundEffect`](SoundEffect.md), a FlangeSoundEffect can be applied either
to a [`Class.Sound`](Sound.md) or [`Class.SoundGroup`](SoundGroup.md) by being parented to either.

## Properties

### FlangeSoundEffect.Depth

The intensity of the effect.

Range: 0.01 to 1 (default 0.45) The intensity of the effect. This value
determines how offset the duplicated signal will be from the original.
This value is the percentage of the max offset (40ms).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** LegacySound

### FlangeSoundEffect.Mix

Percentage of the original sound that will be applied to the filter.

Range: 0 to 1 (default 0.85) Percentage of the original sound that will be
applied to the filter. Raising this value will make the effect sound
louder and be more apparent.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** LegacySound

### FlangeSoundEffect.Rate

The frequency that the effect oscillates at.

Range: 0 to 20 (default 5) The frequency that the effect oscillates at.
Measured in Hz.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** LegacySound
