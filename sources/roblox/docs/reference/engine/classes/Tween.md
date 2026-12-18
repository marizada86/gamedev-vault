---
title: "Tween"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Tween.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Tween.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Tween
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c5f0d78b3f784c4fb7f4b8fc9a9f1c8a03a65ad8512eb1fa6766bac82a332dbc
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Tween

The [`Class.Tween`](Tween.md) object controls the playback of an interpolation.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** TweenBase
- **Code samples:** Tween-Creation

## Description

The [`Class.Tween`](Tween.md) object controls the playback of an interpolation. Creating
and configuring a [`Class.Tween`](Tween.md) is done with the [`Class.TweenService:Create()`](TweenService.md)
function; [`Datatype.Instance.new()`](../datatypes/Instance.md) cannot be used for this particular object.

Note that while the configuration of a tween can be accessed after a tween has
been created, it can not be modified. If new goals are needed for an
interpolation, a new [`Class.Tween`](Tween.md) must be created.

Also note that multiple tweens can be played on the same object at the same
time, but they must not be interpolating the same property. If two tweens
attempt to modify the same property, the initial tween will be cancelled and
overwritten by the most recent tween.

## Properties

### Tween.Instance

Read-only property that points to the [`Class.Instance`](Instance.md) whose properties
are being interpolated by the tween.

This property of a [`Class.Tween`](Tween.md) (read-only) points to the
[`Class.Instance`](Instance.md) whose properties are being interpolated.

- **Type:** `Instance`
- **Tags:** ReadOnly, NotReplicated
- **Code samples:** Tween-Instance
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Basic

### Tween.TweenInfo

Read-only property that includes information on how the interpolation of
the [`Class.Tween`](Tween.md) is to be carried out.

Read-only property that includes information on how the interpolation of
the [`Class.Tween`](Tween.md) is to be carried out, using the [`Datatype.TweenInfo`](../datatypes/TweenInfo.md)
data type.

- **Type:** `TweenInfo`
- **Tags:** ReadOnly, NotReplicated
- **Code samples:** TweenInfo
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Basic
