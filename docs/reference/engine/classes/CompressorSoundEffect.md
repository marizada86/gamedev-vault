---
title: "CompressorSoundEffect"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/CompressorSoundEffect.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/CompressorSoundEffect.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/CompressorSoundEffect
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f04ad992fc77e47a593b6f086371445cfecaa6d7739b917ac33160bdd3573206
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CompressorSoundEffect

Adjusts the dynamic range of audio.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** SoundEffect

## Description

A [`Class.CompressorSoundEffect`](CompressorSoundEffect.md) is used to reduce the dynamic range of audio
by moving the highs and lows of a signal closer together. It does this by
lowering the volume of the highest parts of a source while at the same time
raising the overall volume. This type of effect is useful when you have many
sounds playing and you want to make sure the quieter ones are still audible.
This effect can be applied to either an individual [`Class.Sound`](Sound.md) or
[`Class.SoundGroup`](SoundGroup.md) by parenting it to the desired instance.

A compressor has several properties which determine how it works. The
[`Threshold`](CompressorSoundEffect.md) is the audio level where the
compressor will start to lower the volume. As soon as the source goes below
the threshold, the compressor will stop lowering the volume.

The [`Attack`](CompressorSoundEffect.md) determines how long it takes
for the compressed effect to fully apply. After the threshold has been crossed
the compressor will lower the volume over time until the desired ratio has
been reached. It will take the time specified by
[`Attack`](CompressorSoundEffect.md) to reach this ratio.

The [`Release`](CompressorSoundEffect.md) determines how long it takes
for the compressor to remove its effect. After the volume of the source is
under the threshold, the compressor will restore the volume back to the
original over the time specified by
[`Release`](CompressorSoundEffect.md).

Along with lowering the volume when the sound has passed the threshold, a
compressor will also amplify the entire sound (after any threshold lowering
has taken effect). This allows quieter sounds to be amplified while louder
sounds can stay about the same. The
[`GainMakeup`](CompressorSoundEffect.md) determines how much the
effect amplifies the sound.

## Properties

### CompressorSoundEffect.Attack

The time the effect takes to become active after its
[`Threshold`](CompressorSoundEffect.md) has been reached.

The time the effect takes to become active after its
[`Threshold`](CompressorSoundEffect.md) has been reached. Range
is `0.1` to `1` (default `0.1`), measured in seconds.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** LegacySound

### CompressorSoundEffect.GainMakeup

The overall amplification applied to the effect's [`Class.Sound`](Sound.md) or
[`Class.SoundGroup`](SoundGroup.md) after attenuation of sounds above the threshold.

The overall amplification applied to the effect's [`Class.Sound`](Sound.md) or
[`Class.SoundGroup`](SoundGroup.md) after attenuation of sounds above the threshold. Keep
in mind this amplification will occur as long as the effect is active,
regardless of whether the
[`Threshold`](CompressorSoundEffect.md) has been reached or not.
Range is `-30` to `30` (default `0`), measured in dB.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** LegacySound

### CompressorSoundEffect.Ratio

The ratio between the [`SideChain`](CompressorSoundEffect.md)
sound effect, and this sound effect.

The ratio between the [`SideChain`](CompressorSoundEffect.md)
sound effect, and this sound effect.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** LegacySound

### CompressorSoundEffect.Release

The time the effect takes to become inactive after its sound is below the
[`Threshold`](CompressorSoundEffect.md).

The time the effect takes to become inactive after its sound is below the
[`Threshold`](CompressorSoundEffect.md). Range is `0` to `5`
(default `0.1`), measured in seconds.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** LegacySound

### CompressorSoundEffect.SideChain

Applies a ducking effect to the compressor sound effect. The behavior of
the sidechain depends on the [`Class.Sound`](Sound.md) or [`Class.SoundGroup`](SoundGroup.md) linked to
it.

Applies a ducking effect to the compressor sound effect. The behavior of
the sidechain depends on the [`Class.Sound`](Sound.md) or [`Class.SoundGroup`](SoundGroup.md) linked to
it.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** LegacySound

### CompressorSoundEffect.Threshold

Volume level at which point the compressor applies its effect.

Volume level at which point the compressor applies its effect. If the
effect's [`Class.Sound`](Sound.md) or [`Class.SoundGroup`](SoundGroup.md) is below the effect will not
attenuate the sound, although the
[`GainMakeup`](CompressorSoundEffect.md) will still be applied.
Range is `-80` to `0` (default `0`), measured in dB.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** LegacySound
