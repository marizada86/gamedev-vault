---
title: "ShirtGraphic"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ShirtGraphic.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ShirtGraphic.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ShirtGraphic
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9feeaaab7ea21bbdb71c40005b8c3a02f076eb016b2ead96589ef58d49d14587
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ShirtGraphic

Applies a texture to the front surface of a character's torso, used to display
t-shirts.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** CharacterAppearance

## Description

The **ShirtGraphic** object applies a texture to the front surface of a
character's torso. It is used to display t-shirts.

## Properties

### ShirtGraphic.Color3

Determines the colorization to be applied to the [`Class.ShirtGraphic`](ShirtGraphic.md)
texture.

This property determines the colorization to be applied to the
[`Class.ShirtGraphic`](ShirtGraphic.md) texture. It functions similarly to
[`Class.ImageLabel.ImageColor3`](ImageLabel.md) except that it is applied to
[`Class.ShirtGraphic`](ShirtGraphic.md) textures. This is useful for creating shirt graphics
that have many different color variations but share the same basic look.

See also:

- [`Class.Clothing.Color3`](Clothing.md) which determines the colorization to be applied
  to the [`Class.Clothing`](Clothing.md) texture

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### ShirtGraphic.Graphic

The content ID link pointing to the [`Class.ShirtGraphic`](ShirtGraphic.md) texture hosted on
the Roblox website. This property sets the texture associated with a
t-shirt.

The content ID link pointing to the [`Class.ShirtGraphic`](ShirtGraphic.md) texture hosted on
the Roblox website. This property sets the texture associated with a
t-shirt.

###### Finding the ID

This content ID is different than the website URL of the t-shirt. It can
be found by pasting the website URL of the t-shirt into the **Graphic**
property of the [`Class.ShirtGraphic`](ShirtGraphic.md) in Roblox Studio, as Studio will
correct it. Alternatively [`Class.InsertService:LoadAsset()`](InsertService.md) can be used to
insert the t-shirt into the workspace, for example:

- **Type:** `ContentId`
- **Code samples:** ShirtGraphic-Graphic
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### ShirtGraphic.TextureContent

Specifies the asset URI of the t-shirt texture.

Specifies the t-shirt texture using an
[asset URI](../../../projects/assets/index.md#asset-uris). Although this
property uses Datatype.Content, it does not support [`Class.EditableImage`](EditableImage.md)
objects.

Setting either `TextureContent` or [`Class.ShirtGraphic.Graphic`](ShirtGraphic.md) updates
the other; both share the same texture data.

- **Type:** `Content`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance
