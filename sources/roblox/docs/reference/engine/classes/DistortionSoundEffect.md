---
title: "DistortionSoundEffect"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/DistortionSoundEffect.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/DistortionSoundEffect.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/DistortionSoundEffect
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6ae45b6da4725dff054249ccfb34e9c6c839e8ee6bdf7b626301ee67c339b8b4
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DistortionSoundEffect

Distorts audio, making it sound fuzzier and overdriven.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** SoundEffect

## Description

A distortion effect is used to simulate the effect that would occur when
overdriving older style audio equipment (such as vacuum tubes). This effect
causes clipping in the sound and adds a general "fuzziness".

Like all other [`Class.SoundEffect`](SoundEffect.md), a DistortionSoundEffect can be applied
either to a [`Class.Sound`](Sound.md) or [`Class.SoundGroup`](SoundGroup.md) by being parented to either.

## Properties

### DistortionSoundEffect.Level

The intensity of the effect.

Range: 0 to 1 (default 0.5) The intensity of the effect. Setting this
property to its minimum (0) will cause no distortion at all.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** LegacySound
