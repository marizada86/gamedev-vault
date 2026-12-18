---
title: "SoundGroup"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/SoundGroup.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/SoundGroup.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/SoundGroup
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1a9af9ce4237da8a8f333d0aceb3dca6cf986852b0e5683ba2fc22fd03152fad
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SoundGroup

A [`Class.SoundGroup`](SoundGroup.md) is used to manage the volume and sound effects on
multiple [`Sounds`](Sound.md) at once. [`Sounds`](Sound.md) in the SoundGroup
will have their volume and effects adjusted by the SoundGroup.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

A [`Class.SoundGroup`](SoundGroup.md) is used to manage the volume and effects on multiple
[`Sounds`](Sound.md) at once. Every sound in the sound group will have its
volume adjusted by the group's [`Volume`](SoundGroup.md) property which
acts as a multiplier, meaning a [`Class.Sound`](Sound.md) with volume `0.5` assigned to a
[`Class.SoundGroup`](SoundGroup.md) with a volume of `0.5` will have an effective volume of
`0.25`.

If the [`Class.SoundGroup`](SoundGroup.md) has any [`SoundEffects`](SoundEffect.md) as
children, those effects will be applied to all of the [`Sounds`](Sound.md) in
the group.

Note that a [`Class.Sound`](Sound.md) must be added to a [`Class.SoundGroup`](SoundGroup.md) by setting its
[`SoundGroup`](Sound.md) property, not by simply parenting the
[`Class.Sound`](Sound.md) to the [`Class.SoundGroup`](SoundGroup.md). A [`Class.Sound`](Sound.md) can only belong to
one [`Class.SoundGroup`](SoundGroup.md) at a time, although you can nest groups as outlined
[here](../../../sound/groups.md#nesting-soundgroups).

See [Sound Groups](../../../sound/groups.md) for further details on working
with the [`Class.SoundGroup`](SoundGroup.md) class.

## Properties

### SoundGroup.Volume

The volume multiplier applied to [`Sounds`](Sound.md) that are in the
[`Class.SoundGroup`](SoundGroup.md).

The volume multiplier applied to [`Sounds`](Sound.md) which belong to the
[`Class.SoundGroup`](SoundGroup.md). Value can range from `0` to `10`.

- **Type:** `float`
- **Code samples:** Sound-SoundGroup
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** LegacySound
