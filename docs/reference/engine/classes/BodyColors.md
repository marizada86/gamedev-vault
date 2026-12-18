---
title: "BodyColors"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/BodyColors.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/BodyColors.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/BodyColors
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4004d41483083df45560b5ada098c9062a1b356b3850ceb19c154562890bb9a8
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# BodyColors

For a Humanoid character, the BodyColors will specify the colors for the
different body parts.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** CharacterAppearance

## Description

BodyColors is a utility object used by Roblox to load avatar body colors from
the website. Avatars that are loaded from the website will automatically have
a BodyColors object corresponding to said avatar's body color configuration.
When parented inside of a character with a [`Class.Humanoid`](Humanoid.md), it will apply the
colors to each specified limb.

## Properties

### BodyColors.HeadColor

Sets the color of the head, as a [`Datatype.BrickColor`](../datatypes/BrickColor.md).

Sets the color of the head, as a [`Datatype.BrickColor`](../datatypes/BrickColor.md).

Setting this will also set [`Class.BodyColors.HeadColor3`](BodyColors.md).

- **Type:** `BrickColor`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** AvatarAppearance

### BodyColors.HeadColor3

Sets the color of the head, as a [`Datatype.Color3`](../datatypes/Color3.md).

Sets the color of the head, as a [`Datatype.Color3`](../datatypes/Color3.md).

Setting this will also set HeadColor to the closest [`Datatype.BrickColor`](../datatypes/BrickColor.md).

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### BodyColors.LeftArmColor

Sets the color of the left arm, as a [`Datatype.BrickColor`](../datatypes/BrickColor.md).

Sets the color of the left arm, as a [`Datatype.BrickColor`](../datatypes/BrickColor.md).

Setting this will also set BodyColors.LeftArmColor3

- **Type:** `BrickColor`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** AvatarAppearance

### BodyColors.LeftArmColor3

Sets the color of the left arm, as a [`Datatype.Color3`](../datatypes/Color3.md).

Sets the color of the left arm, as a [`Datatype.Color3`](../datatypes/Color3.md).

Setting this will also set LeftArmColor to the closest
[`Datatype.BrickColor`](../datatypes/BrickColor.md).

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### BodyColors.LeftLegColor

Sets the color of the left leg, as a [`Datatype.BrickColor`](../datatypes/BrickColor.md).

Sets the color of the left leg, as a [`Datatype.BrickColor`](../datatypes/BrickColor.md).

Setting this will also set [`Class.BodyColors.LeftLegColor3`](BodyColors.md).

- **Type:** `BrickColor`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** AvatarAppearance

### BodyColors.LeftLegColor3

Sets the color of the left leg, as a [`Datatype.Color3`](../datatypes/Color3.md).

Sets the color of the left leg, as a [`Datatype.Color3`](../datatypes/Color3.md).

Setting this will also set LeftLegColor to the closest
[`Datatype.BrickColor`](../datatypes/BrickColor.md).

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### BodyColors.RightArmColor

Sets the color of the right arm, as a [`Datatype.BrickColor`](../datatypes/BrickColor.md).

Sets the color of the right arm, as a [`Datatype.BrickColor`](../datatypes/BrickColor.md).

Setting this will also set [`Class.BodyColors.RightArmColor3`](BodyColors.md).

- **Type:** `BrickColor`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** AvatarAppearance

### BodyColors.RightArmColor3

Sets the color of the right arm, as a [`Datatype.Color3`](../datatypes/Color3.md).

Sets the color of the right arm, as a [`Datatype.Color3`](../datatypes/Color3.md).

Setting this will also set RightArmColor to the closest
[`Datatype.BrickColor`](../datatypes/BrickColor.md).

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### BodyColors.RightLegColor

Sets the color of the right leg, as a [`Datatype.BrickColor`](../datatypes/BrickColor.md).

Sets the color of the right leg, as a [`Datatype.BrickColor`](../datatypes/BrickColor.md).

Setting this will also set [`Class.BodyColors.RightLegColor3`](BodyColors.md).

- **Type:** `BrickColor`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** AvatarAppearance

### BodyColors.RightLegColor3

Sets the color of the right leg, as a [`Datatype.Color3`](../datatypes/Color3.md).

Sets the color of the right leg, as a [`Datatype.Color3`](../datatypes/Color3.md).

Setting this will also set RightLegColor to the closest
[`Datatype.BrickColor`](../datatypes/BrickColor.md).

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### BodyColors.TorsoColor

Sets the color of the torso, as a [`Datatype.BrickColor`](../datatypes/BrickColor.md).

Sets the color of the torso, as a [`Datatype.BrickColor`](../datatypes/BrickColor.md).

Setting this will also set [`Class.BodyColors.TorsoColor3`](BodyColors.md).

- **Type:** `BrickColor`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** AvatarAppearance

### BodyColors.TorsoColor3

Sets the color of the torso, as a [`Datatype.Color3`](../datatypes/Color3.md).

Sets the color of the torso, as a [`Datatype.Color3`](../datatypes/Color3.md).

Setting this will also set TorsoColor to the closest
[`Datatype.BrickColor`](../datatypes/BrickColor.md).

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance
