---
title: "AvatarClothingRules"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AvatarClothingRules.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AvatarClothingRules.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AvatarClothingRules
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5071ae9c17ebbfa0c5a3293f09ad504ea2398618fcae53daea0f3efcaca7d379
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AvatarClothingRules

Avatar rules that limit how far layered clothing can extend from the body.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

**AvatarClothingRules** holds the clothing settings of an [`Class.AvatarRules`](AvatarRules.md)
tree, the scriptable counterpart of the **Clothing** section of
[Avatar Settings](../../../studio/avatar-settings.md#clothing). It takes
effect only as a child of an [`Class.AvatarRules`](AvatarRules.md) that is applied to a
character, and acts on the clothing the character wears when the rules are
applied. On an R6 rig, only the classic clothing overrides, such as
[`ClassicShirtOverride`](AvatarClothingRules.md), take
effect.

## Properties

### AvatarClothingRules.ClassicPantsOverride

The asset ID override applied to the character's classic
[`Pants`](HumanoidDescription.md).

Overrides the character's classic [`Pants`](HumanoidDescription.md)
asset:

- `-1`, the default: not overridden. The character keeps whatever classic
  pants asset it already has.
- `0`: overridden with nothing. The character's own classic pants asset is
  removed.
- A positive asset ID: overridden with that asset.

- **Type:** `int64`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarAppearance

### AvatarClothingRules.ClassicShirtOverride

The asset ID override applied to the character's classic
[`Shirt`](HumanoidDescription.md).

Overrides the character's classic [`Shirt`](HumanoidDescription.md)
asset:

- `-1`, the default: not overridden. The character keeps whatever classic
  shirt asset it already has.
- `0`: overridden with nothing. The character's own classic shirt asset is
  removed.
- A positive asset ID: overridden with that asset.

- **Type:** `int64`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarAppearance

### AvatarClothingRules.ClassicTShirtOverride

The asset ID override applied to the character's classic
[`GraphicTShirt`](HumanoidDescription.md).

Overrides the character's classic
[`GraphicTShirt`](HumanoidDescription.md) asset:

- `-1`, the default: not overridden. The character keeps whatever classic
  T-shirt asset it already has.
- `0`: overridden with nothing. The character's own classic T-shirt asset
  is removed.
- A positive asset ID: overridden with that asset.

- **Type:** `int64`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarAppearance

### AvatarClothingRules.ClothingMode

Whether layered clothing is limited to
[`LimitBounds`](AvatarClothingRules.md).

When [`Enum.AvatarSettingsClothingMode.CustomLimit`](../enums/AvatarSettingsClothingMode.md), a layered clothing
item that extends outside
[`LimitBounds`](AvatarClothingRules.md) after fitting to the
body isn't shown. The item isn't trimmed or destroyed: its whole mesh is
hidden, and the accessory stays on the character.

When [`Enum.AvatarSettingsClothingMode.PlayerChoice`](../enums/AvatarSettingsClothingMode.md), the default, layered
clothing isn't limited.

- **Type:** `AvatarSettingsClothingMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### AvatarClothingRules.DressSkirtAccessoryOverride

The asset ID override applied to the character's dress/skirt layered
clothing slot.

Overrides the [`Class.Accessory`](Accessory.md) in the character's dress/skirt layered
clothing slot:

- `-1`, the default: not overridden. The slot keeps whatever layered
  clothing the player already has equipped.
- `0`: overridden with nothing. The player's own layered clothing in this
  slot is removed.
- A positive asset ID: overridden with that item.

- **Type:** `int64`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarAppearance

### AvatarClothingRules.JacketAccessoryOverride

The asset ID override applied to the character's jacket layered clothing
slot.

Overrides the [`Class.Accessory`](Accessory.md) in the character's jacket layered clothing
slot:

- `-1`, the default: not overridden. The slot keeps whatever layered
  clothing the player already has equipped.
- `0`: overridden with nothing. The player's own layered clothing in this
  slot is removed.
- A positive asset ID: overridden with that item.

- **Type:** `int64`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarAppearance

### AvatarClothingRules.LeftShoeAccessoryOverride

The asset ID override applied to the character's left shoe layered
clothing slot.

Overrides the [`Class.Accessory`](Accessory.md) in the character's left shoe layered
clothing slot:

- `-1`, the default: not overridden. The slot keeps whatever layered
  clothing the player already has equipped.
- `0`: overridden with nothing. The player's own layered clothing in this
  slot is removed.
- A positive asset ID: overridden with that item.

- **Type:** `int64`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarAppearance

### AvatarClothingRules.LimitBounds

How far, as a percentage of the body's size, layered clothing can extend
beyond the body on each axis.

The bounds that layered clothing must fit within when
[`ClothingMode`](AvatarClothingRules.md) is
[`Enum.AvatarSettingsClothingMode.CustomLimit`](../enums/AvatarSettingsClothingMode.md). The bounds start as the box
around the character's body. Each component is a percentage of the body's
size on that axis, added to both sides of the box. For example,
`Vector3.new(0, 0, 25)` deepens the box by a quarter of the body's depth
in front and behind.

Defaults to `(0, 0, 0)`, the body's own box, so an item that extends past
the body on any axis isn't shown.

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### AvatarClothingRules.PantsAccessoryOverride

The asset ID override applied to the character's pants layered clothing
slot.

Overrides the [`Class.Accessory`](Accessory.md) in the character's pants layered clothing
slot:

- `-1`, the default: not overridden. The slot keeps whatever layered
  clothing the player already has equipped.
- `0`: overridden with nothing. The player's own layered clothing in this
  slot is removed.
- A positive asset ID: overridden with that item.

- **Type:** `int64`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarAppearance

### AvatarClothingRules.RightShoeAccessoryOverride

The asset ID override applied to the character's right shoe layered
clothing slot.

Overrides the [`Class.Accessory`](Accessory.md) in the character's right shoe layered
clothing slot:

- `-1`, the default: not overridden. The slot keeps whatever layered
  clothing the player already has equipped.
- `0`: overridden with nothing. The player's own layered clothing in this
  slot is removed.
- A positive asset ID: overridden with that item.

- **Type:** `int64`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarAppearance

### AvatarClothingRules.ShirtAccessoryOverride

The asset ID override applied to the character's layered shirt clothing
slot.

Overrides the [`Class.Accessory`](Accessory.md) in the character's layered shirt clothing
slot:

- `-1`, the default: not overridden. The slot keeps whatever layered
  clothing the player already has equipped.
- `0`: overridden with nothing. The player's own layered clothing in this
  slot is removed.
- A positive asset ID: overridden with that item.

- **Type:** `int64`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarAppearance

### AvatarClothingRules.ShortsAccessoryOverride

The asset ID override applied to the character's shorts layered clothing
slot.

Overrides the [`Class.Accessory`](Accessory.md) in the character's shorts layered clothing
slot:

- `-1`, the default: not overridden. The slot keeps whatever layered
  clothing the player already has equipped.
- `0`: overridden with nothing. The player's own layered clothing in this
  slot is removed.
- A positive asset ID: overridden with that item.

- **Type:** `int64`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarAppearance

### AvatarClothingRules.SweaterAccessoryOverride

The asset ID override applied to the character's sweater layered clothing
slot.

Overrides the [`Class.Accessory`](Accessory.md) in the character's sweater layered
clothing slot:

- `-1`, the default: not overridden. The slot keeps whatever layered
  clothing the player already has equipped.
- `0`: overridden with nothing. The player's own layered clothing in this
  slot is removed.
- A positive asset ID: overridden with that item.

- **Type:** `int64`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarAppearance

### AvatarClothingRules.TShirtAccessoryOverride

The asset ID override applied to the character's layered T-shirt clothing
slot.

Overrides the [`Class.Accessory`](Accessory.md) in the character's layered T-shirt
clothing slot:

- `-1`, the default: not overridden. The slot keeps whatever layered
  clothing the player already has equipped.
- `0`: overridden with nothing. The player's own layered clothing in this
  slot is removed.
- A positive asset ID: overridden with that item.

- **Type:** `int64`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarAppearance
