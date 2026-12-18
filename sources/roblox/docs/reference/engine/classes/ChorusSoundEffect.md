---
title: "ChorusSoundEffect"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ChorusSoundEffect.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ChorusSoundEffect.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ChorusSoundEffect
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: cecb918302a6633dcab463bd01bb9c12155efadc24ea32309c27d42c08d715e4
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ChorusSoundEffect

Makes audio more voluminous by simulating multiple voices playing the same
part.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** SoundEffect

## Description

A ChorusSoundEffect simulates the effect of multiple vocals or instruments
playing the same part. It does this by taking the original sound and
overlaying copies of that sound. These copies are not exact matches to the
original but instead vary in pitch slightly. This simulates a real chorus, as
different singers or instruments will have slight variations. This effect can
be applied to either an individual sound or to a sound group by parenting it
to the desired instance.

Like all other [`Class.SoundEffect`](SoundEffect.md), a ChorusSoundEffect can be applied either
to a [`Class.Sound`](Sound.md) or [`Class.SoundGroup`](SoundGroup.md) by being parented to either.

## Properties

### ChorusSoundEffect.Depth

Controls how intense the effect is.

Range: 0 to 1 (default 0.15) Controls how intense the effect is.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** LegacySound

### ChorusSoundEffect.Mix

Percentage of the original sound that will be applied to the filter.

Range: 0 to 1 (default 0.5) Percentage of the original sound that will be
applied to the filter. Raising this value will make the effect sound
louder and be more apparent.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** LegacySound

### ChorusSoundEffect.Rate

How frequently the pitch variation changes.

Range: 0 to 20 (default 0.5) How frequently the pitch variation changes.
Measured in Hz.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** LegacySound
