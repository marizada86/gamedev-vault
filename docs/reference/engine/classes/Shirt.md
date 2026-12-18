---
title: "Shirt"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Shirt.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Shirt.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Shirt
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 889ecef92234303f588e288f82ab8617131fc719d3e53aa40a05a4273981da96
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Shirt

Displays a shirt texture on a [`Class.Humanoid`](Humanoid.md) rig.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Clothing
- **Code samples:** Shirt-Pants

## Description

The `Shirt` object displays a shirt texture from Roblox on a [`Class.Humanoid`](Humanoid.md)
rig. Shirts cover the torso and arms, and will take priority over a
[`Class.Pants`](Pants.md) on the torso. To be visible, a `Shirt` must be a sibling of a
[`Class.Humanoid`](Humanoid.md) and have its [`ShirtTemplate`](Shirt.md)
property set to an appropriate texture such as `rbxassetid://86896487`. The
shirt texture may be colorized using the [`Class.Clothing.Color3`](Clothing.md) property.

Shirts are automatically loaded on [`Class.Player`](Player.md) characters if their avatar
is wearing one.

## Properties

### Shirt.ShirtTemplate

Determines the texture of the [`Class.Shirt`](Shirt.md).

The content ID link pointing to the shirt template hosted on Roblox.

This content ID is different than the website URL of the shirt. It can be
found by pasting the website URL of the shirt into the **ShirtTemplate**
property in Studio. Alternatively, [`Class.InsertService:LoadAsset()`](InsertService.md) can
be used to insert the shirt into the workspace, for example:

```
local InsertService = game:GetService("InsertService")
local Workspace = game:GetService("Workspace")

local webURL = "https://www.roblox.com/catalog/1804747/White-Shirt"
local assetId = tonumber(string.match(webURL, "%d+") or 0)  -- Extract the number
local success, model = pcall(function()
	return InsertService:LoadAsset(assetId)
end)
if success then
	model.Parent = Workspace
end
```

See also [`Class.ShirtGraphic.Graphic`](ShirtGraphic.md) for the image applied to T-shirts.

- **Type:** `ContentId`
- **Code samples:** Shirt-Pants
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### Shirt.ShirtTemplateContent

Specifies the asset URI of the shirt texture.

Specifies the shirt texture using an
[asset URI](../../../projects/assets/index.md#asset-uris). Although this
property uses Datatype.Content, it does not support [`Class.EditableImage`](EditableImage.md)
objects.

Setting `ShirtTemplateContent` updates [`Class.Shirt.ShirtTemplate`](Shirt.md);
likewise, setting `ShirtTemplate` updates this property. Both share the
same clothing texture data.

- **Type:** `Content`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance
