---
title: "BodyPartDescription"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/BodyPartDescription.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/BodyPartDescription.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/BodyPartDescription
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7ee1d1a1f46bba869adeb6d6a6b8760bdef5985db7232218dca15dd51a57c2c1
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# BodyPartDescription

Describes the appearance of an avatar body part for the
[`Class.HumanoidDescription`](HumanoidDescription.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

**BodyPartDescription** is an object that stores the description for an
avatar's body parts, such as the [`Color`](BodyPartDescription.md). It
is meant to be placed underneath a [`Class.HumanoidDescription`](HumanoidDescription.md) in order to
work with [`Class.Humanoid:ApplyDescriptionAsync()`](Humanoid.md).

## Properties

### BodyPartDescription.AssetId

The asset ID that should be applied when applying this
[`Class.BodyPartDescription`](BodyPartDescription.md).

The asset ID that should be applied when applying this
[`Class.BodyPartDescription`](BodyPartDescription.md).

- **Type:** `int64`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### BodyPartDescription.BodyPart

The type of body part.

The type of body part.

- **Type:** `BodyPart`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### BodyPartDescription.Color

The [`Datatype.Color3`](../datatypes/Color3.md) for this body part.

The [`Datatype.Color3`](../datatypes/Color3.md) for this body part.

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### BodyPartDescription.HeadShape

Specifies the head shape identifier to apply to a Dynamic Head when this
[`Class.BodyPartDescription`](BodyPartDescription.md) is applied.

**HeadShape** specifies a Classic Head shape identifier to apply to a
compatible Dynamic Head. This property is only relevant when
[`BodyPart`](BodyPartDescription.md) is set to
[`Head`](../enums/BodyPart.md) and [`AssetId`](BodyPartDescription.md)
references a Dynamic Head that supports head shapes.

###### Example

```lua
local AvatarEditorService = game:GetService("AvatarEditorService")

-- Get available head shapes for the user
local headShapes = AvatarEditorService:GetHeadShapesAsync(userId)

-- Create a BodyPartDescription for a Dynamic Head with a Classic shape
local bodyPartDescription = Instance.new("BodyPartDescription")
bodyPartDescription.BodyPart = Enum.BodyPart.Head
bodyPartDescription.AssetId = dynamicHeadAssetId
bodyPartDescription.HeadShape = headShapes[1] -- Apply the first owned head shape
bodyPartDescription.Parent = humanoidDescription

-- Apply the description
humanoid:ApplyDescriptionAsync(humanoidDescription)
```

See also:

- [`Class.AvatarEditorService:GetHeadShapesAsync()`](AvatarEditorService.md), which returns head
  shape identifiers that can be used with this property
- [`AssetId`](BodyPartDescription.md), which specifies the Dynamic
  Head asset to apply the shape to
- [`BodyPart`](BodyPartDescription.md), which must be set to
  [`Head`](../enums/BodyPart.md) for this property to have effect
- [`Class.Humanoid:ApplyDescriptionAsync()`](Humanoid.md), which applies the description
  containing this [`Class.BodyPartDescription`](BodyPartDescription.md)

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### BodyPartDescription.Instance

A reference to the [`Class.Instance`](Instance.md) that should be applied when applying
this [`Class.BodyPartDescription`](BodyPartDescription.md).

A reference to the [`Class.Instance`](Instance.md) that should be applied when applying
this [`Class.BodyPartDescription`](BodyPartDescription.md). This property can be used instead of
[`AssetId`](BodyPartDescription.md) to apply accessories without
uploading them to the platform. This can reference either a body part with
R15, **R15ArtistIntent** and **R6** folders, or only reference a single
subfolder.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance
