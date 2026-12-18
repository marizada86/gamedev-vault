---
title: "SoundEffect"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/SoundEffect.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/SoundEffect.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/SoundEffect
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: cdfb28dd0385a57700196fd5c1148b0f5d4ba8f50eb3c59e610b1d449ffb3691
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SoundEffect

SoundEffect is the base class that all other sound effects derive from. A
SoundEffect can be applied to either a [`Class.Sound`](Sound.md) or [`Class.SoundGroup`](SoundGroup.md) by
being parented to either.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable
- **Descendants:** ChorusSoundEffect, CompressorSoundEffect, DistortionSoundEffect, EchoSoundEffect, EqualizerSoundEffect, FlangeSoundEffect, PitchShiftSoundEffect, ReverbSoundEffect, TremoloSoundEffect

## Description

SoundEffect is the base class that all other sound effects derive from. A
SoundEffect can be applied to either a [`Class.Sound`](Sound.md) or [`Class.SoundGroup`](SoundGroup.md) by
being parented to either. Multiple effects can be applied to the same Sound or
SoundGroup. The order the effects will be applied in is determined by that
effect's Priority.

## Properties

### SoundEffect.Enabled

Toggles the effect on and off.

Toggles the effect on and off. True by default.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** LegacySound

### SoundEffect.Priority

Determines the order the effect will be applied in relation to other
effects.

Determines the order the effect will be applied in relation to other
effects. Higher priority effects will be applied earlier. The exception is
when Priority equals 0 (which is the default). In this case, the base
priority for the effect will be used. If the priority of two effects are
equal, then the order is undetermined.

- **Type:** `int`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** LegacySound
