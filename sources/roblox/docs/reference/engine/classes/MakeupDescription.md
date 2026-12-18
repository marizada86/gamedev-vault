---
title: "MakeupDescription"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/MakeupDescription.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/MakeupDescription.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/MakeupDescription
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f40602aac9b4f438b56f64dbb04f7aa4b214758a4cccfe8e5ed4afeb289d8184
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# MakeupDescription

Describes the appearance of a makeup item for the [`Class.HumanoidDescription`](HumanoidDescription.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

`MakeupDescription` is an object that stores the description for a makeup
item. It is meant to be placed underneath a [`Class.HumanoidDescription`](HumanoidDescription.md) in
order to work with [`Class.Humanoid:ApplyDescriptionAsync()`](Humanoid.md).

## Properties

### MakeupDescription.AssetId

The asset ID that should be applied when applying this
[`Class.MakeupDescription`](MakeupDescription.md).

The asset ID that should be applied when applying this
[`Class.MakeupDescription`](MakeupDescription.md).

- **Type:** `int64`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### MakeupDescription.Instance

A reference to the [`Class.Instance`](Instance.md) that should be used when applying this
[`Class.MakeupDescription`](MakeupDescription.md).

A reference to the [`Class.Instance`](Instance.md) that should be used when applying this
[`Class.MakeupDescription`](MakeupDescription.md). This property can be used instead of
[`AssetId`](MakeupDescription.md) to apply makeup without
uploading it to the platform.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### MakeupDescription.MakeupType

The [`Enum.MakeupType`](../enums/MakeupType.md) of the makeup item referred to by this description.

The [`Enum.MakeupType`](../enums/MakeupType.md) of the makeup item referred to by this description.

- **Type:** `MakeupType`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### MakeupDescription.Order

The layering sort order for the makeup item.

The sort order used when layering this makeup item relative to other
makeup items. Lower values are applied first, with higher values rendered
on top. If the same ordered values is used, the tie breaker will be the
AssetID.

- **Type:** `int`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

## Methods

### MakeupDescription:GetAppliedInstance

Returns the applied makeup [`Class.Instance`](Instance.md).

Returns the applied makeup [`Class.Decal`](Decal.md) if this [`Class.MakeupDescription`](MakeupDescription.md)
is the child of an applied [`Class.HumanoidDescription`](HumanoidDescription.md) parented to a
[`Class.Humanoid`](Humanoid.md). However, if multiple [`Class.MakeupDescription`](MakeupDescription.md) exist in
the parented [`Class.MakeupDescription`](MakeupDescription.md), they will be composed into a
single makeup [`Class.Decal`](Decal.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarAppearance

**Returns**

- `Instance` — The single composed makeup [`Class.Decal`](Decal.md) parented under the character's head.
