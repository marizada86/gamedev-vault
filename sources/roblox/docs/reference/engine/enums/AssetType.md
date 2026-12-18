---
title: "AssetType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AssetType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AssetType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AssetType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 762b79bdab279730d41c1e6872f095a03f14c4c35a70318923b5701b9ef46c98
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AssetType

This Enum can be used to match the AssetTypeId from
[`Class.MarketplaceService:GetProductInfoAsync()`](../classes/MarketplaceService.md) to an asset type.

- **Kind:** enum

## Description

This Enum can be used to match the AssetTypeId from
[`Class.MarketplaceService:GetProductInfoAsync()`](../classes/MarketplaceService.md) to an asset type.

## Items

- **Image** (value 1) — The asset is an image.
- **TShirt** (value 2) — The asset is a classic t-shirt (a flat image applied to the avatar's torso).
- **Audio** (value 3) — The asset is an audio clip.
- **Mesh** (value 4) — The asset is a mesh.
- **Lua** (value 5) — The asset is Luau code, for example a [`Class.ModuleScript`](../classes/ModuleScript.md).
- **Hat** (value 8) — The asset is a hat.
- **Place** (value 9) — The asset is a place.
- **Model** (value 10) — The asset is a model.
- **Shirt** (value 11) — The asset is a shirt.
- **Pants** (value 12) — The asset is a pants item.
- **Decal** (value 13) — The asset is a decal (image).
- **Head** (value 17) — The asset is a head.
- **Face** (value 18) — The asset is a face.
- **Gear** (value 19) — The asset is a gear item.
- **Badge** (value 21) — The asset is a badge.
- **Animation** (value 24) — The asset is an animation; also see the more specific animation type enums below.
- **Torso** (value 27) — The asset is a torso.
- **RightArm** (value 28) — The asset is a right arm.
- **LeftArm** (value 29) — The asset is a left arm.
- **LeftLeg** (value 30) — The asset is a left leg.
- **RightLeg** (value 31) — The asset is a right leg.
- **Package** (value 32) — The asset is a pack, for example an animation package.
- **GamePass** (value 34) — The asset is a GamePass.
- **Plugin** (value 38) — The asset is a plugin.
- **MeshPart** (value 40) — The asset is a mesh part.
- **HairAccessory** (value 41) — The asset is a hair accessory.
- **FaceAccessory** (value 42) — The asset is a face accessory.
- **NeckAccessory** (value 43) — The asset is a neck accessory.
- **ShoulderAccessory** (value 44) — The asset is a shoulder accessory.
- **FrontAccessory** (value 45) — The asset is a front accessory.
- **BackAccessory** (value 46) — The asset is a back accessory.
- **WaistAccessory** (value 47) — The asset is a waist accessory.
- **ClimbAnimation** (value 48) — The asset is a climb animation.
- **DeathAnimation** (value 49) — The asset is a death animation.
- **FallAnimation** (value 50) — The asset is a fall animation.
- **IdleAnimation** (value 51) — The asset is an idle animation.
- **JumpAnimation** (value 52) — The asset is a jump animation.
- **RunAnimation** (value 53) — The asset is a run animation.
- **SwimAnimation** (value 54) — The asset is a swim animation.
- **WalkAnimation** (value 55) — The asset is a walk animation.
- **PoseAnimation** (value 56) — The asset is a pose animation.
- **EarAccessory** (value 57) — The asset is an ear accessory.
- **EyeAccessory** (value 58) — The asset is an eye accessory.
- **EmoteAnimation** (value 61) — The asset is an emote animation.
- **Video** (value 62) — The asset is a video.
- **TShirtAccessory** (value 64) — The asset is a layered clothing accessory representing a t-shirt.
- **ShirtAccessory** (value 65) — The asset is a layered clothing accessory representing a shirt.
- **PantsAccessory** (value 66) — The asset is a layered clothing accessory representing pants.
- **JacketAccessory** (value 67) — The asset is a layered clothing accessory representing a jacket.
- **SweaterAccessory** (value 68) — The asset is a layered clothing accessory representing a sweater.
- **ShortsAccessory** (value 69) — The asset is a layered clothing accessory representing shorts.
- **LeftShoeAccessory** (value 70) — The asset is a layered clothing accessory representing a left shoe.
- **RightShoeAccessory** (value 71) — The asset is a layered clothing accessory representing a right shoe.
- **DressSkirtAccessory** (value 72) — The asset is a layered clothing accessory representing a dress or skirt.
- **FontFamily** (value 73) — The asset is a font family used for text rendering.
- **EyebrowAccessory** (value 76) — The asset is a layered eyebrow accessory.
- **EyelashAccessory** (value 77) — The asset is a layered eyelash accessory.
- **MoodAnimation** (value 78) — The asset is a mood animation that defines a static facial expression for a character.
- **DynamicHead** (value 79) — The asset is a head with facial animation support.
- **FaceMakeup** (value 88) — The asset is face makeup applied to a character's head via texture transfer.
- **LipMakeup** (value 89) — The asset is lip makeup applied to a character's face via texture transfer.
- **EyeMakeup** (value 90) — The asset is eye makeup applied to a character's face via texture transfer.
- **AvatarBackground** (value 92) — The asset is an avatar background used as a scene backdrop in avatar previews.
- **TextDocument** (value 93) — The asset is a text document.
- **AnimatedImage** (value 95) — The asset is an animated image, a sequence of image frames grouped into clips that an [`Class.AnimationPlayer`](../classes/AnimationPlayer.md) can play.
