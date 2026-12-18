---
title: "HumanoidDescription"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/HumanoidDescription.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/HumanoidDescription.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/HumanoidDescription
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c409eec1def2b07197b9eab2d567f1093af4a658deda9b0d9386560348a5792b
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# HumanoidDescription

Describes the appearance of a Humanoid character including body parts,
accessories, colors, scales, animations, and emotes.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

**HumanoidDescription** is an object that stores a description of a
[`Class.Humanoid`](Humanoid.md) for R6 and
[R15 rigs](../../../avatar/character-bodies/specifications.md#rigging). It can
be [`applied`](Humanoid.md) in order to set a rig's
scaling, clothing ([`Class.Shirt`](Shirt.md), [`Class.Pants`](Pants.md), [`Class.ShirtGraphic`](ShirtGraphic.md)),
[`Accessories`](Accessory.md), [`Animations`](Animation.md) and
[`Class.BodyColors`](BodyColors.md).

You can get a HumanoidDescription by using the following functions:

- [`Class.Players:GetHumanoidDescriptionFromUserIdAsync()`](Players.md), for an outfit
  currently being worn by a user on Roblox.
- [`Class.Players:GetHumanoidDescriptionFromOutfitIdAsync()`](Players.md), for an outfit
  created by a user on Roblox.
- You can create a Humanoid rig model from a HumanoidDescription through
  [`Class.Players:CreateHumanoidModelFromDescriptionAsync()`](Players.md).

See also:

- [HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
  for more information on [`Class.HumanoidDescription`](HumanoidDescription.md).

## Properties

### HumanoidDescription.AccessoryBlob

A JSON formatted array of Layered clothing where each table in the entry
in the array describes an accessory's AssetId, AccessoryType, Order, and
(optionally) Puffiness as key-value pairs.

A JSON formatted array of Layered clothing where each table in the entry
in the array describes an accessory's AssetId, AccessoryType, Order, and
(optionally) Puffiness as key-value pairs. This can be edited in the
properties windows for the [`Class.HumanoidDescription`](HumanoidDescription.md).

To make changes from Luau (which is recommended over editing the JSON
directly), use [`Class.HumanoidDescription:SetAccessories()`](HumanoidDescription.md) and
[`Class.HumanoidDescription:GetAccessories()`](HumanoidDescription.md). These methods can also be
enabled to work with rigid accessories by setting IncludeRigidAccessories
parameters to true.

- **Type:** `string`
- **Tags:** NotReplicated, NotScriptable
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Accessories
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** AvatarAppearance

### HumanoidDescription.BackAccessory

A comma-separated list of asset IDs that will be added as
[`Accessories`](Accessory.md) to a [`Class.Humanoid`](Humanoid.md) rig when
[`applied`](Humanoid.md), usually those attached
to its back (such as capes).

**BackAccessory** is a comma-separated list of asset IDs that determine
what accessories should be added when the description is
[`applied`](Humanoid.md). The list cannot contain
duplicates.

An error is thrown if you try to apply a new description which shares any
assets with the existing description but a different accessory property.

See also:

- [HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
  for more information on [`Class.HumanoidDescription`](HumanoidDescription.md).
- [`FaceAccessory`](HumanoidDescription.md),
  [`FrontAccessory`](HumanoidDescription.md),
  [`HairAccessory`](HumanoidDescription.md),
  [`HatAccessory`](HumanoidDescription.md),
  [`NeckAccessory`](HumanoidDescription.md),
  [`ShouldersAccessory`](HumanoidDescription.md) and
  [`WaistAccessory`](HumanoidDescription.md), which are
  similar properties that apply accessories like this one

- **Type:** `string`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Accessories
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** AvatarAppearance

### HumanoidDescription.BodyTypeScale

Determines the factor by which the shape of a [`Class.Humanoid`](Humanoid.md) is
interpolated from the standard R15 body shape (0) to a taller and more
slender body type (1).

**BodyTypeScale** determines the factor by which the shape of a
[`Class.Humanoid`](Humanoid.md) is interpolated from the standard R15 body shape (0) to a
taller and more slender body type (1). Values outside the range of 0 to 1
are clamped. When the description is applied through
[`Class.Humanoid:ApplyDescriptionAsync()`](Humanoid.md), this value maps to a
**BodyTypeScale** [`Class.NumberValue`](NumberValue.md) within the [`Class.Humanoid`](Humanoid.md).

Note that when the value of this property is 0, the
[`ProportionScale`](HumanoidDescription.md) property has
no effect.

###### See Also

- [HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
  for more information on [`Class.HumanoidDescription`](HumanoidDescription.md).
- [`ProportionScale`](HumanoidDescription.md), which also
  affects rig proportions when this property is non-zero
- [`WidthScale`](HumanoidDescription.md),
  [`HeightScale`](HumanoidDescription.md) and
  [`DepthScale`](HumanoidDescription.md), which provide finer
  control over the dimensions of a rig
- [`HeadScale`](HumanoidDescription.md), which provides specific
  control over the scale of the rig's head

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Scale
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### HumanoidDescription.ClimbAnimation

When this description is [`applied`](Humanoid.md)
to a [`Class.Humanoid`](Humanoid.md), this determines the [`Class.Animation.AnimationId`](Animation.md)
to play when its [`state`](Humanoid.md) is
[`Climbing`](../enums/HumanoidStateType.md).

When this description is [`applied`](Humanoid.md)
to a [`Class.Humanoid`](Humanoid.md), **ClimbAnimation** determines the
[`Class.Animation.AnimationId`](Animation.md) to play when its
[`state`](Humanoid.md) is [`Climbing`](../enums/HumanoidStateType.md).

See also:

- [`FallAnimation`](HumanoidDescription.md),
  [`IdleAnimation`](HumanoidDescription.md),
  [`JumpAnimation`](HumanoidDescription.md),
  [`RunAnimation`](HumanoidDescription.md),
  [`SwimAnimation`](HumanoidDescription.md) and
  [`WalkAnimation`](HumanoidDescription.md), which are
  similar properties that determine animations to play on the rig

- **Type:** `int64`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Animation
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### HumanoidDescription.DepthScale

Determines by what factor the depth (back-to-front distance) of a
[`Class.Humanoid`](Humanoid.md) is scaled.

**DepthScale** determines by what factor the depth (back-to-front
distance) of a [`Class.Humanoid`](Humanoid.md) is scaled, as well as all accessories not
attached to its head. When the description is applied through
[`Class.Humanoid:ApplyDescriptionAsync()`](Humanoid.md), this value maps to a
**BodyDepthScale** [`Class.NumberValue`](NumberValue.md) within the Humanoid.

###### See Also

- [HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
  for more information on [`Class.HumanoidDescription`](HumanoidDescription.md).
- [`BodyTypeScale`](HumanoidDescription.md) and
  [`ProportionScale`](HumanoidDescription.md), which can
  provide more realistic rig proportions
- [`WidthScale`](HumanoidDescription.md) and
  [`HeightScale`](HumanoidDescription.md)

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Scale
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### HumanoidDescription.Face

Determines the asset ID of the Face to be applied to the [`Class.Humanoid`](Humanoid.md).

**Face** determines the asset ID of the Face to be
[`applied`](Humanoid.md) to a [`Class.Humanoid`](Humanoid.md).
The type of the asset ID provided **must be for a Face** type asset and
not a Decal or Image type asset.

The actual face texture is rendered using a [`Class.Decal`](Decal.md) in the Head
named "face" or "Face".

See also:

- [HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
  for more information on [`Class.HumanoidDescription`](HumanoidDescription.md).
- [`GraphicTShirt`](HumanoidDescription.md),
  [`Shirt`](HumanoidDescription.md) and
  [`Pants`](HumanoidDescription.md), which also apply textures to a
  rig
- [`Head`](HumanoidDescription.md), which can change the mesh of the
  head
- [`FaceAccessory`](HumanoidDescription.md), which can apply
  one or more [`Class.Accessory`](Accessory.md) objects to the face

- **Type:** `int64`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Body Parts
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### HumanoidDescription.FaceAccessory

A comma-separated list of asset IDs that will be added as
[`Accessories`](Accessory.md) to a [`Class.Humanoid`](Humanoid.md) rig when
[`applied`](Humanoid.md), usually those attached
to the front of its face (such as glasses).

**FaceAccessory** is a comma-separated list of asset IDs that determine
what accessories should be added when the description is
[`applied`](Humanoid.md), usually those attached
to the front of its face (such as glasses). The list does not contain
duplicates.

An error is thrown if you try to apply a new description which shares any
assets with the existing description but a different accessory property.

See also:

- [HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
  for more information on [`Class.HumanoidDescription`](HumanoidDescription.md).
- [`BackAccessory`](HumanoidDescription.md),
  [`FrontAccessory`](HumanoidDescription.md),
  [`HairAccessory`](HumanoidDescription.md),
  [`HatAccessory`](HumanoidDescription.md),
  [`NeckAccessory`](HumanoidDescription.md),
  [`ShouldersAccessory`](HumanoidDescription.md) and
  [`WaistAccessory`](HumanoidDescription.md), which are
  similar properties that apply accessories like this one
- [`Face`](HumanoidDescription.md), a property that determines what
  Face texture is used on the head

- **Type:** `string`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Accessories
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** AvatarAppearance

### HumanoidDescription.FallAnimation

When this description is [`applied`](Humanoid.md)
to a [`Class.Humanoid`](Humanoid.md), this determines the [`Class.Animation.AnimationId`](Animation.md)
to play when its [`state`](Humanoid.md) is
[`Freefall`](../enums/HumanoidStateType.md).

When this description is [`applied`](Humanoid.md)
to a [`Class.Humanoid`](Humanoid.md), **FallAnimation** determines the
[`Class.Animation.AnimationId`](Animation.md) to play when its
[`state`](Humanoid.md) is [`Freefall`](../enums/HumanoidStateType.md).

See also:

- [HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
  for more information on [`Class.HumanoidDescription`](HumanoidDescription.md).
- [`ClimbAnimation`](HumanoidDescription.md),
  [`IdleAnimation`](HumanoidDescription.md),
  [`JumpAnimation`](HumanoidDescription.md),
  [`RunAnimation`](HumanoidDescription.md),
  [`SwimAnimation`](HumanoidDescription.md) and
  [`WalkAnimation`](HumanoidDescription.md), which are
  similar properties that determine animations to play on the rig

- **Type:** `int64`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Animation
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### HumanoidDescription.FrontAccessory

A comma-separated list of asset IDs that will be added as
[`Accessories`](Accessory.md) to a [`Class.Humanoid`](Humanoid.md) rig when
[`applied`](Humanoid.md), usually those attached
to front of its torso (such as medals or ties).

**FrontAccessory** is a comma-separated list of asset IDs that determine
what accessories should be added when the description is
[`applied`](Humanoid.md), usually those attached
to front of its torso (such as medals or ties). The list does not contain
duplicates.

An error is thrown if you try to apply a new description which shares any
assets with the existing description but a different accessory property.

See also:

- [HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
  for more information on [`Class.HumanoidDescription`](HumanoidDescription.md).
- [`BackAccessory`](HumanoidDescription.md),
  [`FaceAccessory`](HumanoidDescription.md),
  [`HairAccessory`](HumanoidDescription.md),
  [`HatAccessory`](HumanoidDescription.md),
  [`NeckAccessory`](HumanoidDescription.md),
  [`ShouldersAccessory`](HumanoidDescription.md) and
  [`WaistAccessory`](HumanoidDescription.md), which are
  similar properties that apply accessories like this one

- **Type:** `string`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Accessories
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** AvatarAppearance

### HumanoidDescription.GraphicTShirt

Determines the [`Graphic`](ShirtGraphic.md) used by a
[`Class.ShirtGraphic`](ShirtGraphic.md).

**GraphicTShirt** determines the [`Graphic`](ShirtGraphic.md) used
by a [`Class.ShirtGraphic`](ShirtGraphic.md) instance when
[`Class.Humanoid:ApplyDescriptionAsync()`](Humanoid.md) is called on a [`Class.Humanoid`](Humanoid.md).
The asset type must be for a **T‑Shirt**, not a **Decal** or **Image**.

###### See Also

- [HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
  for more information on [`Class.HumanoidDescription`](HumanoidDescription.md).
- [`Shirt`](HumanoidDescription.md), which can provide the same
  functionality in addition to providing textures for the entire torso and
  arms
- [`TorsoColor`](HumanoidDescription.md), which can change the
  color of the torso underneath the t-shirt texture

- **Type:** `int64`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Clothes
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### HumanoidDescription.HairAccessory

A comma-separated list of asset IDs that will be added as
[`Accessories`](Accessory.md) to a [`Class.Humanoid`](Humanoid.md) rig when
[`applied`](Humanoid.md), usually those attached
to its head resembling hair.

**HairAccessory** is a comma-separated list of asset IDs that determine
what accessories should be added when the description is
[`applied`](Humanoid.md), usually those attached
to its head resembling hair. The list does not contain duplicates.

An error is thrown if you try to apply a new description which shares any
assets with the existing description but a different accessory property.

See also:

- [HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
  for more information on [`Class.HumanoidDescription`](HumanoidDescription.md).
- [`BackAccessory`](HumanoidDescription.md),
  [`FaceAccessory`](HumanoidDescription.md),
  [`FrontAccessory`](HumanoidDescription.md),
  [`HatAccessory`](HumanoidDescription.md),
  [`NeckAccessory`](HumanoidDescription.md),
  [`ShouldersAccessory`](HumanoidDescription.md) and
  [`WaistAccessory`](HumanoidDescription.md), which are
  similar properties that apply accessories like this one

- **Type:** `string`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Accessories
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** AvatarAppearance

### HumanoidDescription.HatAccessory

A comma-separated list of asset IDs that will be added as
[`Accessories`](Accessory.md) to a [`Class.Humanoid`](Humanoid.md) rig when
[`applied`](Humanoid.md), usually those attached
to its head.

**HatAccessory** is a comma-separated list of asset IDs that determine
what accessories should be added when the description is
[`applied`](Humanoid.md), usually those attached
to its head. The list does not contain duplicates.

An error is thrown if you try to apply a new description which shares any
assets with the existing description but a different accessory property.

See also:

- [HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
  for more information on [`Class.HumanoidDescription`](HumanoidDescription.md).
- [`BackAccessory`](HumanoidDescription.md),
  [`FaceAccessory`](HumanoidDescription.md),
  [`FrontAccessory`](HumanoidDescription.md),
  [`HairAccessory`](HumanoidDescription.md),
  [`NeckAccessory`](HumanoidDescription.md),
  [`ShouldersAccessory`](HumanoidDescription.md) and
  [`WaistAccessory`](HumanoidDescription.md), which are
  similar properties that apply accessories like this one

- **Type:** `string`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Accessories
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** AvatarAppearance

### HumanoidDescription.Head

Determines the asset ID of the Head to be applied to the [`Class.Humanoid`](Humanoid.md).

**Head** determines the asset ID of the Head to be
[`applied`](Humanoid.md) to a [`Class.Humanoid`](Humanoid.md).

See also:

- [HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
  for more information on [`Class.HumanoidDescription`](HumanoidDescription.md).
- [`Torso`](HumanoidDescription.md),
  [`RightArm`](HumanoidDescription.md),
  [`LeftArm`](HumanoidDescription.md),
  [`RightLeg`](HumanoidDescription.md) and
  [`LeftLeg`](HumanoidDescription.md), which are similar
  properties that also control body part
- [`HeadColor`](HumanoidDescription.md), which controls the
  color of this limb
- [`HatAccessory`](HumanoidDescription.md),
  [`HairAccessory`](HumanoidDescription.md) and
  [`FaceAccessory`](HumanoidDescription.md), which all can
  apply [`Class.Accessory`](Accessory.md) objects which are joined to the head

- **Type:** `int64`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Body Parts
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** AvatarAppearance

### HumanoidDescription.HeadColor

Determines the [`Class.BodyColors.HeadColor3`](BodyColors.md) and
[`Class.BodyColors.HeadColor`](BodyColors.md) of a [`Class.Humanoid`](Humanoid.md) when
[`applied`](Humanoid.md).

**HeadColor** determines the [`Class.BodyColors.HeadColor3`](BodyColors.md) and
[`Class.BodyColors.HeadColor`](BodyColors.md) of a [`Class.Humanoid`](Humanoid.md) when the description is
[`applied`](Humanoid.md).

See also:

- [HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
  for more information on [`Class.HumanoidDescription`](HumanoidDescription.md).
- [`TorsoColor`](HumanoidDescription.md),
  [`LeftArmColor`](HumanoidDescription.md),
  [`RightArmColor`](HumanoidDescription.md),
  [`LeftLegColor`](HumanoidDescription.md), and
  [`RightLegColor`](HumanoidDescription.md), which are
  similar properties that also control body colors
- [`Head`](HumanoidDescription.md), which controls the mesh used for
  the head
- [`Face`](HumanoidDescription.md), which applies a texture to the
  front of the head

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Body Colors
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** AvatarAppearance

### HumanoidDescription.HeadScale

Determines by what factor the **Head** object of a [`Class.Humanoid`](Humanoid.md) is
scaled, as well as any accessories attached to it.

**HeadScale** determines by what factor the **Head** object of a
[`Class.Humanoid`](Humanoid.md) is scaled, as well as any accessories attached to it
(such as those specified by
[`HatAccessory`](HumanoidDescription.md) and
[`HairAccessory`](HumanoidDescription.md)). When the
description is applied through [`Class.Humanoid:ApplyDescriptionAsync()`](Humanoid.md),
this value maps to a **HeadScale** [`Class.NumberValue`](NumberValue.md) within the
[`Class.Humanoid`](Humanoid.md).

###### See Also

- [HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
  for more information on [`Class.HumanoidDescription`](HumanoidDescription.md).
- [`BodyTypeScale`](HumanoidDescription.md) and
  [`ProportionScale`](HumanoidDescription.md), which can
  provide realistic rig proportions
- [`WidthScale`](HumanoidDescription.md),
  [`HeightScale`](HumanoidDescription.md) and
  [`DepthScale`](HumanoidDescription.md), which provide finer
  control over other dimensions of a rig

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Scale
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### HumanoidDescription.HeightScale

Determines by what factor the height (top-to-bottom distance) of a
[`Class.Humanoid`](Humanoid.md) is scaled, as well as all accessories not attached to its
head.

**HeightScale** determines by what factor the height (top-to-bottom
distance) of a [`Class.Humanoid`](Humanoid.md) is scaled, as well as all accessories not
attached to its head. When the description is applied through
[`Class.Humanoid:ApplyDescriptionAsync()`](Humanoid.md), this value maps to a
**BodyHeightScale** [`Class.NumberValue`](NumberValue.md) within the [`Class.Humanoid`](Humanoid.md).

###### See Also

- [HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
  for more information on [`Class.HumanoidDescription`](HumanoidDescription.md).
- [`BodyTypeScale`](HumanoidDescription.md) and
  [`ProportionScale`](HumanoidDescription.md), which can
  provide more realistic rig proportions
- [`WidthScale`](HumanoidDescription.md) and
  [`DepthScale`](HumanoidDescription.md)

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Scale
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### HumanoidDescription.IdleAnimation

When this description is [`applied`](Humanoid.md)
to a [`Class.Humanoid`](Humanoid.md), this determines the [`Class.Animation.AnimationId`](Animation.md)
to play when its [`state`](Humanoid.md) is
[`Running`](../enums/HumanoidStateType.md) at a speed near zero.

When this description is [`applied`](Humanoid.md)
to a [`Class.Humanoid`](Humanoid.md), **IdleAnimation** determines the
[`Class.Animation.AnimationId`](Animation.md) to play when its
[`state`](Humanoid.md) is [`Running`](../enums/HumanoidStateType.md) at a
speed near zero.

See also:

- [HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
  for more information on [`Class.HumanoidDescription`](HumanoidDescription.md).
- [`ClimbAnimation`](HumanoidDescription.md),
  [`FallAnimation`](HumanoidDescription.md),
  [`JumpAnimation`](HumanoidDescription.md),
  [`RunAnimation`](HumanoidDescription.md),
  [`SwimAnimation`](HumanoidDescription.md) and
  [`WalkAnimation`](HumanoidDescription.md), which are
  similar properties that determine animations to play on the rig

- **Type:** `int64`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Animation
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### HumanoidDescription.JumpAnimation

When this description is [`applied`](Humanoid.md)
to a [`Class.Humanoid`](Humanoid.md), this determines the [`Class.Animation.AnimationId`](Animation.md)
to play when its [`state`](Humanoid.md) is
[`Jumping`](../enums/HumanoidStateType.md).

When this description is [`applied`](Humanoid.md)
to a [`Class.Humanoid`](Humanoid.md), **JumpAnimation** determines the
[`Class.Animation.AnimationId`](Animation.md) to play when its
[`state`](Humanoid.md) is [`Jumping`](../enums/HumanoidStateType.md).

See also:

- [HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
  for more information on [`Class.HumanoidDescription`](HumanoidDescription.md).
- [`ClimbAnimation`](HumanoidDescription.md),
  [`FallAnimation`](HumanoidDescription.md),
  [`IdleAnimation`](HumanoidDescription.md),
  [`RunAnimation`](HumanoidDescription.md),
  [`SwimAnimation`](HumanoidDescription.md) and
  [`WalkAnimation`](HumanoidDescription.md), which are
  similar properties that determine animations to play on the rig

- **Type:** `int64`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Animation
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### HumanoidDescription.LeftArm

Determines the asset ID of the LeftArm to be applied to the
[`Class.Humanoid`](Humanoid.md).

**LeftArm** determines the asset ID of the LeftArm to be
[`applied`](Humanoid.md) to a [`Class.Humanoid`](Humanoid.md).

See also:

- [HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
  for more information on [`Class.HumanoidDescription`](HumanoidDescription.md).
- [`Head`](HumanoidDescription.md),
  [`Torso`](HumanoidDescription.md),
  [`RightArm`](HumanoidDescription.md),
  [`RightLeg`](HumanoidDescription.md) and
  [`LeftLeg`](HumanoidDescription.md), which are similar
  properties that also control body part
- [`LeftArmColor`](HumanoidDescription.md), which controls
  the color of this limb

- **Type:** `int64`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Body Parts
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** AvatarAppearance

### HumanoidDescription.LeftArmColor

Determines the [`Class.BodyColors.LeftArmColor3`](BodyColors.md) and
[`Class.BodyColors.LeftArmColor`](BodyColors.md) of a [`Class.Humanoid`](Humanoid.md) when applied.

**LeftArmColor** determines the [`Class.BodyColors.LeftArmColor3`](BodyColors.md) and
[`Class.BodyColors.LeftArmColor`](BodyColors.md) of a [`Class.Humanoid`](Humanoid.md) when the description
is [`applied`](Humanoid.md). For R15 and Rthro
rigs, this property controls both the upper, lower, and hand parts of the
left arm.

See also:

- [HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
  for more information on [`Class.HumanoidDescription`](HumanoidDescription.md).
- [`HeadColor`](HumanoidDescription.md),
  [`TorsoColor`](HumanoidDescription.md),
  [`RightArmColor`](HumanoidDescription.md),
  [`LeftLegColor`](HumanoidDescription.md), and
  [`RightLegColor`](HumanoidDescription.md), which are
  similar properties that also control body colors
- [`LeftArm`](HumanoidDescription.md), which controls the mesh
  used for this limb
- [`Shirt`](HumanoidDescription.md), which can apply a texture to
  this limb

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Body Colors
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** AvatarAppearance

### HumanoidDescription.LeftLeg

Determines the asset ID of the LeftLeg to be applied to the
[`Class.Humanoid`](Humanoid.md).

**LeftLeg** determines the asset ID of the LeftLeg to be
[`applied`](Humanoid.md) to a [`Class.Humanoid`](Humanoid.md).

See also:

- [HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
  for more information on [`Class.HumanoidDescription`](HumanoidDescription.md).
- [`Head`](HumanoidDescription.md),
  [`Torso`](HumanoidDescription.md),
  [`RightArm`](HumanoidDescription.md),
  [`LeftArm`](HumanoidDescription.md), and
  [`RightLeg`](HumanoidDescription.md), which are similar
  properties that also control body part
- [`LeftLegColor`](HumanoidDescription.md), which controls
  the color of this limb

- **Type:** `int64`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Body Parts
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** AvatarAppearance

### HumanoidDescription.LeftLegColor

Determines the [`Class.BodyColors.LeftLegColor3`](BodyColors.md) and
[`Class.BodyColors.LeftLegColor`](BodyColors.md) of a [`Class.Humanoid`](Humanoid.md) when applied.

**LeftLegColor** determines the [`Class.BodyColors.LeftLegColor3`](BodyColors.md) and
[`Class.BodyColors.LeftLegColor`](BodyColors.md) of a [`Class.Humanoid`](Humanoid.md) when the description
is [`applied`](Humanoid.md). For R15 and Rthro
rigs, this property controls both the upper, lower, and foot parts of the
left leg.

See also:

- [HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
  for more information on [`Class.HumanoidDescription`](HumanoidDescription.md).
- [`HeadColor`](HumanoidDescription.md),
  [`TorsoColor`](HumanoidDescription.md),
  [`LeftArmColor`](HumanoidDescription.md),
  [`RightArmColor`](HumanoidDescription.md), and
  [`RightLegColor`](HumanoidDescription.md), which are
  similar properties that also control body colors
- [`LeftLeg`](HumanoidDescription.md), which controls the mesh
  used for this limb
- [`Pants`](HumanoidDescription.md), which can apply a texture to
  this limb

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Body Colors
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** AvatarAppearance

### HumanoidDescription.MoodAnimation

When this description is [`applied`](Humanoid.md)
to a [`Class.Humanoid`](Humanoid.md), this determines the asset ID of the mood animation
that gives the character's face its persistent expression.

When this description is [`applied`](Humanoid.md)
to a [`Class.Humanoid`](Humanoid.md), this property sets the asset ID of the mood
animation to apply. The asset ID must be for a Mood animation asset.
Defaults to `0`, in which case the character's face uses its neutral rest
pose.

A mood animation applies a static facial pose to a character with a
Dynamic Head, giving the face a characteristic expression (such as a
smile) that persists while the head is otherwise idle.

See also:

- [HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
  for more information on [`Class.HumanoidDescription`](HumanoidDescription.md).
- [`StaticFacialAnimation`](HumanoidDescription.md),
  which disables animated facial movement so that a Dynamic Head displays
  a static mood pose instead

- **Type:** `int64`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Animation
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### HumanoidDescription.NeckAccessory

A comma-separated list of asset IDs that will be added as
[`Accessories`](Accessory.md) to a [`Class.Humanoid`](Humanoid.md) rig when
[`applied`](Humanoid.md), usually those attached
to its neck (such as scarves or necklaces).

**NeckAccessory** is a comma-separated list of asset IDs that determine
what accessories should be added when the description is
[`applied`](Humanoid.md), usually those attached
to its neck (such as scarves or necklaces). The list does not contain
duplicates.

Any accessory can used in this property, even if it is meant to go in a
different accessory spot. For example, an accessory meant to go on your
back (such as a cape) could be included in
[`HairAccessory`](HumanoidDescription.md). An error is
thrown if you try to apply a new description which shares any assets with
the existing description but a different accessory property.

See also:

- [HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
  for more information on [`Class.HumanoidDescription`](HumanoidDescription.md).
- [`BackAccessory`](HumanoidDescription.md),
  [`FaceAccessory`](HumanoidDescription.md),
  [`FrontAccessory`](HumanoidDescription.md),
  [`HairAccessory`](HumanoidDescription.md),
  [`HatAccessory`](HumanoidDescription.md),
  [`ShouldersAccessory`](HumanoidDescription.md) and
  [`WaistAccessory`](HumanoidDescription.md), which are
  similar properties that apply accessories like this one

- **Type:** `string`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Accessories
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** AvatarAppearance

### HumanoidDescription.Pants

Determines the [`PantsTemplate`](Pants.md) used by a
[`Class.Pants`](Pants.md) instance.

**Pants** determines the [`PantsTemplate`](Pants.md) used by
a [`Class.Pants`](Pants.md) instance when [`Class.Humanoid:ApplyDescriptionAsync()`](Humanoid.md) is
called on a [`Class.Humanoid`](Humanoid.md). The asset type must be for **Pants**, not a
**Decal** or **Image**.

###### See Also

- [HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
  for more information on [`Class.HumanoidDescription`](HumanoidDescription.md).
- [`Shirt`](HumanoidDescription.md), a similar property which
  applies to a [`Class.Shirt`](Shirt.md) object
- [`TorsoColor`](HumanoidDescription.md),
  [`LeftLegColor`](HumanoidDescription.md) and
  [`RightLegColor`](HumanoidDescription.md), which can
  change the color of the body parts underneath the pants texture

- **Type:** `int64`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Clothes
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### HumanoidDescription.ProportionScale

Determines how wide (0) or narrow (1) a [`Class.Humanoid`](Humanoid.md) rig is.

**ProportionScale** determines how wide (0) or narrow (1) a
[`Class.Humanoid`](Humanoid.md) rig is. Values outside the range of 0 to 1 are clamped.
When the description is applied through
[`Class.Humanoid:ApplyDescriptionAsync()`](Humanoid.md), this value maps to a
**BodyProportionScale** [`Class.NumberValue`](NumberValue.md) within the [`Class.Humanoid`](Humanoid.md).

Note that when the value of
[`BodyTypeScale`](HumanoidDescription.md) is 0, this
property has no effect.

###### See Also

- [HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
  for more information on [`Class.HumanoidDescription`](HumanoidDescription.md).
- [`BodyTypeScale`](HumanoidDescription.md), which also
  affects rig proportions
- [`WidthScale`](HumanoidDescription.md),
  [`HeightScale`](HumanoidDescription.md) and
  [`DepthScale`](HumanoidDescription.md), which provide finer
  control over the dimensions of a rig
- [`HeadScale`](HumanoidDescription.md), which provides specific
  control over the scale of the rig's head

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Scale
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### HumanoidDescription.RightArm

Determines the asset ID of the RightArm to be applied to the
[`Class.Humanoid`](Humanoid.md).

**RightArm** determines the asset ID of the RightArm to be
[`applied`](Humanoid.md) to a [`Class.Humanoid`](Humanoid.md).

See also:

- [HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
  for more information on [`Class.HumanoidDescription`](HumanoidDescription.md).
- [`Head`](HumanoidDescription.md),
  [`Torso`](HumanoidDescription.md),
  [`LeftArm`](HumanoidDescription.md),
  [`RightLeg`](HumanoidDescription.md) and
  [`LeftLeg`](HumanoidDescription.md), which are similar
  properties that also control body part
- [`RightArmColor`](HumanoidDescription.md), which controls
  the color of this limb

- **Type:** `int64`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Body Parts
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** AvatarAppearance

### HumanoidDescription.RightArmColor

Determines the [`Class.BodyColors.RightArmColor3`](BodyColors.md) and
[`Class.BodyColors.RightArmColor`](BodyColors.md) of a Humanoid when applied.

**RightArmColor** determines the [`Class.BodyColors.RightArmColor3`](BodyColors.md) and
[`Class.BodyColors.RightArmColor`](BodyColors.md) of a [`Class.Humanoid`](Humanoid.md) when the
description is [`applied`](Humanoid.md). For R15
and Rthro rigs, this property controls both the upper, lower, and hand
parts of the right arm.

See also:

- [HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
  for more information on [`Class.HumanoidDescription`](HumanoidDescription.md).
- [`HeadColor`](HumanoidDescription.md),
  [`TorsoColor`](HumanoidDescription.md),
  [`LeftArmColor`](HumanoidDescription.md),
  [`LeftLegColor`](HumanoidDescription.md), and
  [`RightLegColor`](HumanoidDescription.md), which are
  similar properties that also control body colors
- [`RightArm`](HumanoidDescription.md), which controls the mesh
  used for this limb
- [`Shirt`](HumanoidDescription.md), which can apply a texture to
  this limb

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Body Colors
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** AvatarAppearance

### HumanoidDescription.RightLeg

Determines the asset ID of the RightLeg to be applied to the
[`Class.Humanoid`](Humanoid.md).

**RightLeg** determines the asset ID of the RightLeg to be
[`applied`](Humanoid.md) to a [`Class.Humanoid`](Humanoid.md).

See also:

- [HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
  for more information on [`Class.HumanoidDescription`](HumanoidDescription.md).
- [`Head`](HumanoidDescription.md),
  [`Torso`](HumanoidDescription.md),
  [`RightArm`](HumanoidDescription.md),
  [`LeftArm`](HumanoidDescription.md) and
  [`LeftLeg`](HumanoidDescription.md), which are similar
  properties that also control body part
- [`RightLegColor`](HumanoidDescription.md), which controls
  the color of this limb

- **Type:** `int64`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Body Parts
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** AvatarAppearance

### HumanoidDescription.RightLegColor

Determines the [`Class.BodyColors.RightLegColor3`](BodyColors.md) and
[`Class.BodyColors.RightLegColor`](BodyColors.md) of a Humanoid when applied.

**RightLegColor** determines the [`Class.BodyColors.RightLegColor3`](BodyColors.md) and
[`Class.BodyColors.RightLegColor`](BodyColors.md) of a [`Class.Humanoid`](Humanoid.md) when the
description is [`applied`](Humanoid.md). For R15
and Rthro rigs, this property controls both the upper, lower, and foot
parts of the right leg.

See also:

- [HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
  for more information on [`Class.HumanoidDescription`](HumanoidDescription.md).
- [`HeadColor`](HumanoidDescription.md),
  [`TorsoColor`](HumanoidDescription.md),
  [`LeftArmColor`](HumanoidDescription.md),
  [`RightArmColor`](HumanoidDescription.md), and
  [`LeftLegColor`](HumanoidDescription.md), which are similar
  properties that also control body colors
- [`RightLeg`](HumanoidDescription.md), which controls the mesh
  used for this limb
- [`Pants`](HumanoidDescription.md), which can apply a texture to
  this limb

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Body Colors
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** AvatarAppearance

### HumanoidDescription.RunAnimation

When this description is [`applied`](Humanoid.md)
to a [`Class.Humanoid`](Humanoid.md), this determines the [`Class.Animation.AnimationId`](Animation.md)
to play when its [`state`](Humanoid.md) is
[`Running`](../enums/HumanoidStateType.md) at a moderate speed.

When this description is [`applied`](Humanoid.md)
to a [`Class.Humanoid`](Humanoid.md), **RunAnimation** determines the
[`Class.Animation.AnimationId`](Animation.md) to play when its
[`state`](Humanoid.md) is [`Running`](../enums/HumanoidStateType.md) at a
moderate speed.

See also:

- [HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
  for more information on [`Class.HumanoidDescription`](HumanoidDescription.md).
- [`ClimbAnimation`](HumanoidDescription.md),
  [`FallAnimation`](HumanoidDescription.md),
  [`IdleAnimation`](HumanoidDescription.md),
  [`JumpAnimation`](HumanoidDescription.md),
  [`SwimAnimation`](HumanoidDescription.md) and
  [`WalkAnimation`](HumanoidDescription.md), which are
  similar properties that determine animations to play on the rig

- **Type:** `int64`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Animation
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### HumanoidDescription.Shirt

Determines the [`ShirtTemplate`](Shirt.md) used by a
[`Class.Shirt`](Shirt.md) instance.

**Shirt** determines the [`ShirtTemplate`](Shirt.md) used by
a [`Class.Shirt`](Shirt.md) instance when [`Class.Humanoid:ApplyDescriptionAsync()`](Humanoid.md) is
called on a [`Class.Humanoid`](Humanoid.md). The asset type must be for **Shirt**, not a
**Decal** or **Image**.

###### See Also

- [HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
  for more information on [`Class.HumanoidDescription`](HumanoidDescription.md).
- [`Pants`](HumanoidDescription.md), a similar property which
  applies to a [`Class.Pants`](Pants.md) object
- [`GraphicTShirt`](HumanoidDescription.md), a similar
  property which applies to a [`Class.ShirtGraphic`](ShirtGraphic.md) object
- [`TorsoColor`](HumanoidDescription.md),
  [`LeftArmColor`](HumanoidDescription.md) and
  [`RightArmColor`](HumanoidDescription.md), which can
  change the color of the body parts underneath the shirt texture

- **Type:** `int64`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Clothes
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### HumanoidDescription.ShouldersAccessory

A comma-separated list of asset IDs that will be added as
[`Accessories`](Accessory.md) to a [`Class.Humanoid`](Humanoid.md) rig when
[`applied`](Humanoid.md), usually those attached
to its shoulders (such as shoulder-mounted critters).

**ShouldersAccessory** is a comma-separated list of asset IDs that
determine what accessories should be added when the description is
[`applied`](Humanoid.md), usually those attached
to its shoulders (such as shoulder-mounted critters). The list does not
contain duplicates.

An error is thrown if you try to apply a new description which shares any
assets with the existing description but a different accessory property.

See also:

- [HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
  for more information on [`Class.HumanoidDescription`](HumanoidDescription.md).
- [`BackAccessory`](HumanoidDescription.md),
  [`FaceAccessory`](HumanoidDescription.md),
  [`FrontAccessory`](HumanoidDescription.md),
  [`HairAccessory`](HumanoidDescription.md),
  [`HatAccessory`](HumanoidDescription.md),
  [`NeckAccessory`](HumanoidDescription.md) and
  [`WaistAccessory`](HumanoidDescription.md), which are
  similar properties that apply accessories like this one

- **Type:** `string`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Accessories
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** AvatarAppearance

### HumanoidDescription.StaticFacialAnimation

When `true`, disables facial animations on a Dynamic Head, displaying a
static mood pose instead. Defaults to `false`.

**StaticFacialAnimation** controls whether facial animations play when
this description is applied to a [`Class.Humanoid`](Humanoid.md) with a Dynamic Head.
When set to `true`, the head displays a static mood pose without any
animated facial movement, achieving visual parity with classic face
decals.

Even with `StaticFacialAnimation` set to `true`,
[`MoodAnimation`](HumanoidDescription.md) still applies a
static pose to give the face its characteristic expression. Setting
`StaticFacialAnimation` to `true` is different from setting
`MoodAnimation` to `0`, which would result in the Dynamic Head's neutral
rest pose.

This is a per-description setting and does not affect other descriptions
or the user's avatar globally.

See also:

- [HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
  for more information on [`Class.HumanoidDescription`](HumanoidDescription.md).

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Animation
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### HumanoidDescription.SwimAnimation

When this description is [`applied`](Humanoid.md)
to a [`Class.Humanoid`](Humanoid.md), this determines the [`Class.Animation.AnimationId`](Animation.md)
to play when its [`state`](Humanoid.md) is
[`Swimming`](../enums/HumanoidStateType.md).

When this description is [`applied`](Humanoid.md)
to a [`Class.Humanoid`](Humanoid.md), **SwimAnimation** determines the
[`Class.Animation.AnimationId`](Animation.md) to play when its
[`state`](Humanoid.md) is [`Swimming`](../enums/HumanoidStateType.md)

See also:

- [HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
  for more information on [`Class.HumanoidDescription`](HumanoidDescription.md).
- [`ClimbAnimation`](HumanoidDescription.md),
  [`FallAnimation`](HumanoidDescription.md),
  [`IdleAnimation`](HumanoidDescription.md),
  [`JumpAnimation`](HumanoidDescription.md),
  [`RunAnimation`](HumanoidDescription.md) and
  [`WalkAnimation`](HumanoidDescription.md), which are
  similar properties that determine animations to play on the rig

- **Type:** `int64`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Animation
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### HumanoidDescription.Torso

Determines the asset ID of the Torso to be applied to the
[`Class.Humanoid`](Humanoid.md).

**Torso** determines the asset ID of the Torso to be
[`applied`](Humanoid.md) to a [`Class.Humanoid`](Humanoid.md).

See also:

- [HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
  for more information on [`Class.HumanoidDescription`](HumanoidDescription.md).
- [`Head`](HumanoidDescription.md),
  [`RightArm`](HumanoidDescription.md),
  [`LeftArm`](HumanoidDescription.md),
  [`RightLeg`](HumanoidDescription.md) and
  [`LeftLeg`](HumanoidDescription.md), which are similar
  properties that also control body part
- [`TorsoColor`](HumanoidDescription.md), which controls the
  color of this limb

- **Type:** `int64`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Body Parts
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** AvatarAppearance

### HumanoidDescription.TorsoColor

Determines the [`Class.BodyColors.TorsoColor3`](BodyColors.md) and
[`Class.BodyColors.TorsoColor`](BodyColors.md) of a Humanoid when applied.

**TorsoColor** determines the [`Class.BodyColors.TorsoColor3`](BodyColors.md) and
[`Class.BodyColors.TorsoColor`](BodyColors.md) of a [`Class.Humanoid`](Humanoid.md) when the description
is [`applied`](Humanoid.md). For R15 and Rthro
rigs, this property controls both the upper and lower parts of the torso.

See also:

- [HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
  for more information on [`Class.HumanoidDescription`](HumanoidDescription.md).
- [`HeadColor`](HumanoidDescription.md),
  [`TorsoColor`](HumanoidDescription.md),
  [`LeftArmColor`](HumanoidDescription.md),
  [`RightArmColor`](HumanoidDescription.md),
  [`LeftLegColor`](HumanoidDescription.md), and
  [`RightLegColor`](HumanoidDescription.md), which are
  similar properties that also control body colors
- [`Torso`](HumanoidDescription.md), which controls the mesh used
  for this body part
- [`GraphicTShirt`](HumanoidDescription.md) and
  [`Shirt`](HumanoidDescription.md), which can apply a texture to
  this body part

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Body Colors
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** AvatarAppearance

### HumanoidDescription.UseAvatarSettings

When `true`, applying this description also applies avatar rules: its
[`Class.AvatarRules`](AvatarRules.md) child if it has one, or the experience's Avatar
Settings. [`Class.Player:LoadCharacterWithHumanoidDescriptionAsync()`](Player.md)
applies avatar rules either way. Defaults to `false`.

Controls whether avatar rules are applied along with this description, and
whether the description's [`Class.AvatarRules`](AvatarRules.md) child is used:

- [`Class.Humanoid:ApplyDescriptionAsync()`](Humanoid.md),
  [`Class.Humanoid:ApplyDescriptionResetAsync()`](Humanoid.md) and
  [`Class.Players:CreateHumanoidModelFromDescriptionAsync()`](Players.md) apply avatar
  rules only when this is `true`. They use the description's
  [`Class.AvatarRules`](AvatarRules.md) child if it has one, or the experience's
  [Avatar Settings](../../../studio/avatar-settings.md) otherwise. When
  this is `false`, the character matches the description exactly and any
  [`Class.AvatarRules`](AvatarRules.md) child is ignored.
- [`Class.Player:LoadCharacterWithHumanoidDescriptionAsync()`](Player.md) always
  applies avatar rules. When this is `true`, the description's
  [`Class.AvatarRules`](AvatarRules.md) child, if it has one, is used in place of the
  experience's Avatar Settings. When this is `false`, the experience's
  Avatar Settings are applied and any [`Class.AvatarRules`](AvatarRules.md) child is
  ignored.

A description can have at most one [`Class.AvatarRules`](AvatarRules.md) child. When this is
`true`, a second child, or a child that isn't a valid tree, makes these
methods raise an error. See [`Class.AvatarRules`](AvatarRules.md) for what a valid tree
contains.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### HumanoidDescription.WaistAccessory

A comma-separated list of asset IDs that will be added as
[`Accessories`](Accessory.md) to a [`Class.Humanoid`](Humanoid.md) rig when
[`applied`](Humanoid.md), usually those attached
to its waist (such as belts).

**WaistAccessory** is a comma-separated list of asset IDs that determine
what accessories should be added when the description is
[`applied`](Humanoid.md), usually those attached
to its waist (such as belts). The list does not contain duplicates.

An error is thrown if you try to apply a new description which shares any
assets with the existing description but a different accessory property.

See also:

- [HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
  for more information on [`Class.HumanoidDescription`](HumanoidDescription.md).
- [`BackAccessory`](HumanoidDescription.md),
  [`FaceAccessory`](HumanoidDescription.md),
  [`FrontAccessory`](HumanoidDescription.md),
  [`HairAccessory`](HumanoidDescription.md),
  [`HatAccessory`](HumanoidDescription.md),
  [`NeckAccessory`](HumanoidDescription.md) and
  [`ShouldersAccessory`](HumanoidDescription.md), which
  are similar properties that apply accessories like this one

- **Type:** `string`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Accessories
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** AvatarAppearance

### HumanoidDescription.WalkAnimation

When this description is [`applied`](Humanoid.md)
to a [`Class.Humanoid`](Humanoid.md), this determines the [`Class.Animation.AnimationId`](Animation.md)
to play when its [`state`](Humanoid.md) is
[`Running`](../enums/HumanoidStateType.md) at a low speed.

When this description is [`applied`](Humanoid.md)
to a [`Class.Humanoid`](Humanoid.md), **WalkAnimation** determines the
[`Class.Animation.AnimationId`](Animation.md) to play when its
[`state`](Humanoid.md) is [`Running`](../enums/HumanoidStateType.md) at a
low speed

See also:

- [HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
  for more information on [`Class.HumanoidDescription`](HumanoidDescription.md).
- [`ClimbAnimation`](HumanoidDescription.md),
  [`FallAnimation`](HumanoidDescription.md),
  [`IdleAnimation`](HumanoidDescription.md),
  [`JumpAnimation`](HumanoidDescription.md),
  [`RunAnimation`](HumanoidDescription.md) and
  [`SwimAnimation`](HumanoidDescription.md), which are
  similar properties that determine animations to play on the rig

- **Type:** `int64`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Animation
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### HumanoidDescription.WidthScale

Determines by what factor the width (left-to-right distance) of a
[`Class.Humanoid`](Humanoid.md) is scaled, as well as all accessories not attached to its
head.

**WidthScale** determines by what factor the width (left-to-right
distance) of a [`Class.Humanoid`](Humanoid.md) is scaled, as well as all accessories not
attached to its head. When the description is applied through
[`Class.Humanoid:ApplyDescriptionAsync()`](Humanoid.md), this value maps to a
**BodyWidthScale** [`Class.NumberValue`](NumberValue.md) within the [`Class.Humanoid`](Humanoid.md).

###### See Also

- [HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
  for more information on [`Class.HumanoidDescription`](HumanoidDescription.md).
- [`BodyTypeScale`](HumanoidDescription.md) and
  [`ProportionScale`](HumanoidDescription.md), which can
  provide more realistic rig proportions
- [`HeightScale`](HumanoidDescription.md) and
  [`DepthScale`](HumanoidDescription.md)

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Scale
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

## Methods

### HumanoidDescription:AddEmote

Adds the emote to the description given a name and its asset ID.

**AddEmote** will add an Emote asset to the description given a name and
its asset ID. The asset ID must be for an "Emote" asset (see
[Featured emotes](https://www.roblox.com/catalog?Category=0&Subcategory=39)
in the Catalog).

You can add multiple emotes of the same name. All emotes of the same name
can be removed using
[`RemoveEmote`](HumanoidDescription.md). If an emote with
the same ID is added under the same name,
[`EmotesChanged`](HumanoidDescription.md) fires.

See also:

- [HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
  for more information on [`Class.HumanoidDescription`](HumanoidDescription.md).
- [`GetEmotes`](HumanoidDescription.md), which can be used to
  retrieve the emotes that have been added by this function
- [`SetEmotes`](HumanoidDescription.md) and
  [`RemoveEmote`](HumanoidDescription.md), which also
  manipulate what emotes have been added
- [`EmotesChanged`](HumanoidDescription.md), which fires
  after this function is called

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarAppearance

**Parameters**

- `name` (`string`) — A string that identifies what emote is being added. Example: `"Salute"`.
- `assetId` (`int64`) — An emote asset ID.

**Returns**

- `()`

### HumanoidDescription:GetAccessories

Returns a table of an avatar's current accessories.

Returns a table of an avatar's current accessories. If the second
parameter (includeRigidAccessories) is true then the returned table will
also include entries for rigid accessories from the rigid accessory
properties.

- **Code samples:** get-accessories
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarAppearance

**Parameters**

- `includeRigidAccessories` (`boolean`) — Set to true if rigid accessories from the rigid accessory properties should also be included in the return array. False means only include layered clothing accessories from the AccessoryBlob.

**Returns**

- `List<AccessoriesInfo>` — Returns an array where each entry specifies for an individual accessory the AccessoryType, AssetId, IsLayered, Order and Puffiness.

### HumanoidDescription:GetEmotes

Returns a dictionary of emotes that have been
[`added`](HumanoidDescription.md) or
[`set`](HumanoidDescription.md) to this description.

**GetEmotes** returns a dictionary of emotes that have been
[`added`](HumanoidDescription.md) or
[`set`](HumanoidDescription.md) to this description. The keys
of this dictionary are the names of the emotes, and the values are a
non-empty array of emote IDs for that name.

###### Example

```lua
local hd = Instance.new("HumanoidDescription")
hd:AddEmote("Salute", 3360689775)
local emotes = hd:GetEmotes()
for name, ids in emotes do
    print(("The emote %s has %d ids:"):format(name, #ids))
    for _, id in ids do
        print(id)
    end
end
```

See also:

- [HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
  for more information on [`Class.HumanoidDescription`](HumanoidDescription.md).
- [`SetEmotes`](HumanoidDescription.md) and
  [`AddEmote`](HumanoidDescription.md), which can add emotes
  that may be returned by this function
- [`EmotesChanged`](HumanoidDescription.md), which fires
  with the value returned this function after it may have changed

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarAppearance

**Returns**

- `Dictionary` — A dictionary of emotes where the key is the emote name and the value is an array of emote asset IDs. Example: ```lua {     Salute = {3360689775},     Agree = {4849487550},     Disagree = {4849495710} } ``` .

### HumanoidDescription:GetEquippedEmotes

Returns an array of tables describing the equipped emotes that have been
[`set`](HumanoidDescription.md).

**GetEquippedEmotes** returns an array of tables which indicate the `Name`
and `Slot` of each equipped emote as it was set by
[`SetEquippedEmotes`](HumanoidDescription.md).

###### Example

```lua
local hd = Instance.new("HumanoidDescription")
hd:SetEmotes({Salute = {3360689775}, Agree = {4849487550}})
hd:SetEquippedEmotes({"Salute", "Agree"})
-- Iterate over the equipped emotes:
for _, t in hd:GetEquippedEmotes() do
    print(("In slot %d: emote %s is equipped"):format(t.Slot, t.Name))
end
```

See also:

- [HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
  for more information on [`Class.HumanoidDescription`](HumanoidDescription.md).
- [`SetEquippedEmotes`](HumanoidDescription.md), which
  sets the currently equipped emotes and changes what this function
  returns
- [`EquippedEmotesChanged`](HumanoidDescription.md),
  which fires when the function returned by this value may have changed

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarAppearance

**Returns**

- `Array` — An array of tables describing the name and slot which each emote is equipped. Example: ```lua {     {Slot = 3, Name = "Salute"},     {Slot = 2, Name = "Agree"},     {Slot = 1, Name = "Disagree"}, } ``` .

### HumanoidDescription:RemoveEmote

Removes any emotes that have been added under the given name.

**RemoveEmote** removes all emotes from the description that have been
[`added`](HumanoidDescription.md) or
[`set`](HumanoidDescription.md) under the given name. If there
are no added emotes with the given name, no error is thrown and
[`EmotesChanged`](HumanoidDescription.md) **does not** fire.

See also:

- [HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
  for more information on [`Class.HumanoidDescription`](HumanoidDescription.md).
- [`SetEmotes`](HumanoidDescription.md) and
  [`AddEmote`](HumanoidDescription.md), which can add emotes
  that may be removed
- [`GetEmotes`](HumanoidDescription.md), which can retrieve a
  dictionary of emotes that may be removed

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarAppearance

**Parameters**

- `name` (`string`) — The name of the emote as it was [`set`](HumanoidDescription.md) or [`added`](HumanoidDescription.md).

**Returns**

- `()`

### HumanoidDescription:SetAccessories

Accepts a table that sets the accessories and related properties for an
avatar.

Accepts a table that sets the accessories and related properties for an
avatar. If the second parameter (includeRigidAccessories) is true, then
this function can also be used to set the rigid accessories in the rigid
accessory properties. In this case any table entry that does not have an
Order will be considered a rigid accessory and put in the appropriate
property according to the AccessoryType.

- **Code samples:** set-accessories
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarAppearance

**Parameters**

- `accessories` (`List<AccessoriesInfo>`) — Each entry specifies for an individual accessory the AccessoryType, AssetId, IsLayered, Order and Puffiness.
- `includeRigidAccessories` (`boolean`) — Set to true if rigid accessories are also included in the passed in array (they would have to not specify Order).

**Returns**

- `()`

### HumanoidDescription:SetEmotes

Sets all of the emotes on this description.

**SetEmotes** sets all of the emotes on this description given a table
similar to that returned by
[`GetEmotes`](HumanoidDescription.md). It fires
[`EmotesChanged`](HumanoidDescription.md)

###### Example

```lua
local emotes = {
    Salute = {3360689775}, -- Syntax note: can also use ["Salute"] = ...
    Agree = {4849487550},
    Disagree = {4849495710}
}
local hd = Instance.new("HumanoidDescription")
hd:SetEmotes(emotes)
```

See also:

- [HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
  for more information on [`Class.HumanoidDescription`](HumanoidDescription.md).
- [`AddEmote`](HumanoidDescription.md) and
  [`RemoveEmote`](HumanoidDescription.md) which can modify
  the added emotes on an individual level
- [`EmotesChanged`](HumanoidDescription.md), which fires
  when this function is called

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarAppearance

**Parameters**

- `emotes` (`Dictionary`) — A dictionary of emotes where the key is the emote name and the value is an array of emote asset IDs. Example: ```lua {     Salute = {3360689775},     Agree = {4849487550},     Disagree = {4849495710} } ``` .

**Returns**

- `()`

### HumanoidDescription:SetEquippedEmotes

Sets the currently equipped emotes given an array of emote names.

**SetEquippedEmotes** sets the currently equipped emotes given an array of
emote names as they were passed to
[`AddEmote`](HumanoidDescription.md) or
[`SetEmotes`](HumanoidDescription.md). It can also take an
array of tables similar to that returned by
[`GetEquippedEmotes`](HumanoidDescription.md). Calling
this function fires
[`EquippedEmotesChanged`](HumanoidDescription.md).

###### Example

```lua
local hd = Instance.new("HumanoidDescription")
hd:SetEmotes({Salute = {3360689775}, Agree = {4849487550}})
-- Can provide either an array of strings... (index is slot number)
hd:SetEquippedEmotes({"Salute", "Agree"})
-- ...or an array of tables as returned by GetEquippedEmotes (Slot and Name keys set)
hd:SetEquippedEmotes({{Slot = 1, Name = "Salute"}, {Slot = 2, Name = "Agree"}})
```

See also:

- [HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
  for more information on [`Class.HumanoidDescription`](HumanoidDescription.md).
- [`GetEquippedEmotes`](HumanoidDescription.md), which
  returns a value describing the equipped emotes set by this function
- [`EquippedEmotesChanged`](HumanoidDescription.md),
  which fires when this function is called

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarAppearance

**Parameters**

- `equippedEmotes` (`Array`) — An array of emote names. Example: ```lua { "Disagree", "Agree", "Salute" } ``` &ndash; OR &ndash; An array of tables describing the name and slot which each emote is equipped. Example: ```lua {     {Slot = 3, Name = "Salute"},     {Slot = 2, Name = "Agree"},     {Slot = 1, Name = "Disagree"}, } ``` .

**Returns**

- `()`

## Events

### HumanoidDescription.EmotesChanged

Fires when emotes are added, removed or set on this description.

**EmotesChanged** fires when emotes are
[`added`](HumanoidDescription.md),
[`removed`](HumanoidDescription.md) or
[`set`](HumanoidDescription.md) on the description. The event
fires with the new emote table as returned by
[`GetEmotes`](HumanoidDescription.md).

If [`AddEmote`](HumanoidDescription.md) is called with the same
name and ID as an existing emote, this event fires.

See also:

- [HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
  for more information on [`Class.HumanoidDescription`](HumanoidDescription.md).
- [`AddEmote`](HumanoidDescription.md),
  [`RemoveEmote`](HumanoidDescription.md) and
  [`Class.HumanoidDescription:SetEmotes()`](HumanoidDescription.md), which can cause this event to
  be fired

- **security:** None
- **capabilities:** AvatarAppearance

**Parameters**

- `newEmotes` (`Dictionary`) — A dictionary of emotes where the key is the emote name and the value is an array of emote asset IDs. Example: ```lua {     Salute = {3360689775},     Agree = {4849487550},     Disagree = {4849495710} } ``` .

### HumanoidDescription.EquippedEmotesChanged

Fires when the equipped emotes are
[`set`](HumanoidDescription.md) on this description.

**EquippedEmotesChanged** fires when the equipped emotes are set on this
description using
[`SetEquippedEmotes`](HumanoidDescription.md). It
provides the new equipped emotes in a table like that returned by
[`GetEquippedEmotes`](HumanoidDescription.md).

###### Example

```lua
local hd = Instance.new("HumanoidDescription")
hd.EquippedEmotesChanged:Connect(function(equippedEmotes)
    print(("We have %d emotes equipped"):format(#equippedEmotes))
    for _, t in equippedEmotes do
        print(("In slot %d: emote %s is equipped"):format(t.Slot, t.Name))
    end
end)
hd:SetEquippedEmotes({"Salute", "Agree"}) --> We have 2 emotes equipped
```

See also:

- [HumanoidDescription System](../../../characters/appearance.md#humanoiddescription),
  for more information on [`Class.HumanoidDescription`](HumanoidDescription.md).
- [`SetEquippedEmotes`](HumanoidDescription.md), which
  fires this event
- [`GetEquippedEmotes`](HumanoidDescription.md), which
  can be used to query the currently equipped emotes without this event
  firing

- **security:** None
- **capabilities:** AvatarAppearance

**Parameters**

- `newEquippedEmotes` (`Array`) — An array of tables describing the name and slot which each emote is equipped. Example: ```lua {     {Slot = 3, Name = "Salute"},     {Slot = 2, Name = "Agree"},     {Slot = 1, Name = "Disagree"}, } ``` .
