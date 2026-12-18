---
title: "AccessoryDescription"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AccessoryDescription.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AccessoryDescription.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AccessoryDescription
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: caae73baf2c795e8ce6d0a0418efbe78ef097e1cab639051c7e4678907c776c7
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AccessoryDescription

Describes the appearance of an [`Class.Accessory`](Accessory.md) for the
[`Class.HumanoidDescription`](HumanoidDescription.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

**AccessoryDescription** is an object that stores the description for an
[`Class.Accessory`](Accessory.md). It is meant to be placed underneath a
[`Class.HumanoidDescription`](HumanoidDescription.md) in order to work with
[`Class.Humanoid:ApplyDescriptionAsync()`](Humanoid.md).

## Properties

### AccessoryDescription.AccessoryType

The [`Enum.AccessoryType`](../enums/AccessoryType.md) of the [`Class.Accessory`](Accessory.md) referred to by this
description.

The [`Enum.AccessoryType`](../enums/AccessoryType.md) of the [`Class.Accessory`](Accessory.md) referred to by this
description.

- **Type:** `AccessoryType`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### AccessoryDescription.AssetId

The asset ID that should be applied when applying this
[`Class.AccessoryDescription`](AccessoryDescription.md).

The asset ID that should be applied when applying this
[`Class.AccessoryDescription`](AccessoryDescription.md).

- **Type:** `int64`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### AccessoryDescription.Instance

A reference to the [`Class.Instance`](Instance.md) that should be applied when applying
this [`Class.AccessoryDescription`](AccessoryDescription.md).

A reference to the [`Class.Instance`](Instance.md) that should be applied when applying
this [`Class.AccessoryDescription`](AccessoryDescription.md). This property can be used instead of
[`AssetId`](AccessoryDescription.md) to apply accessories without
uploading them to the platform.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### AccessoryDescription.IsLayered

Whether the [`Class.Accessory`](Accessory.md) is layered or rigid.

Whether the [`Class.Accessory`](Accessory.md) is layered or rigid. This is intended to be
read-only. It will be corrected after calling
[`Class.Humanoid:ApplyDescriptionAsync()`](Humanoid.md) if this property doesn't match
the actual [`Class.Accessory`](Accessory.md) contents.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### AccessoryDescription.Order

The layered clothing sort order, if the [`Class.Accessory`](Accessory.md) is layered.

The [`Class.WrapLayer.Order`](WrapLayer.md) value when applying the [`Class.Accessory`](Accessory.md), if
it is layered.

- **Type:** `int`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### AccessoryDescription.Position

The accessory adjustment position offset, if the [`Class.Accessory`](Accessory.md) is
rigid.

The accessory adjustment position offset. Only applies if the
[`Class.Accessory`](Accessory.md) is rigid.

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### AccessoryDescription.Puffiness

The layered clothing puffiness, if the [`Class.Accessory`](Accessory.md) is layered.

The [`Class.WrapLayer.Puffiness`](WrapLayer.md) value when applying the [`Class.Accessory`](Accessory.md),
if it is layered.

- **Type:** `float`
- **Tags:** Deprecated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### AccessoryDescription.Rotation

The accessory adjustment rotation offset, if the [`Class.Accessory`](Accessory.md) is
rigid.

The accessory adjustment rotation offset. Only applies if the
[`Class.Accessory`](Accessory.md) is rigid.

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### AccessoryDescription.Scale

The accessory adjustment scale, if the [`Class.Accessory`](Accessory.md) is rigid.

The accessory adjustment scale. Only applies if the [`Class.Accessory`](Accessory.md) is
rigid.

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

## Methods

### AccessoryDescription:GetAppliedInstance

Returns the applied [`Class.Accessory`](Accessory.md).

Returns the applied [`Class.Accessory`](Accessory.md) if this [`Class.AccessoryDescription`](AccessoryDescription.md)
is the child of an applied [`Class.HumanoidDescription`](HumanoidDescription.md) parented to a
[`Class.Humanoid`](Humanoid.md). Throws an error if this [`Class.AccessoryDescription`](AccessoryDescription.md) is
not a child of a [`Class.HumanoidDescription`](HumanoidDescription.md) that has been applied to a
[`Class.Humanoid`](Humanoid.md), or if no matching applied instance is found.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarAppearance

**Returns**

- `Instance` — The applied [`Class.Accessory`](Accessory.md).
