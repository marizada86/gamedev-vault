---
title: "Pants"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Pants.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Pants.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Pants
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: fe223bb2631e09d72eb52c3c9ef4cd08689111cc41ff2466cfea4e4ab2cb3d56
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Pants

Displays a Pants texture from the Roblox website to display on a
[`Class.Humanoid`](Humanoid.md) rig.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Clothing
- **Code samples:** Shirt-Pants

## Description

The `Pants` object displays a pants texture from Roblox on a [`Class.Humanoid`](Humanoid.md)
rig. Pants cover the torso and legs, and will be covered by a [`Class.Shirt`](Shirt.md) on
the torso. To be visible, a `Pants` must be a sibling of a [`Class.Humanoid`](Humanoid.md)
and have its [`PantsTemplate`](Pants.md) property set to an
appropriate texture such as `rbxassetid://86896501`. The pants texture may be
colorized using the [`Class.Clothing.Color3`](Clothing.md) property.

Pants are automatically loaded on [`Class.Player`](Player.md) characters if their avatar is
wearing one.

## Properties

### Pants.PantsTemplate

Determines the texture of the [`Class.Pants`](Pants.md).

The content ID link pointing to the pants template hosted on Roblox.

This content ID is different than the website URL of the pants. It can be
found by pasting the website URL of the pants into the **PantsTemplate**
property in Studio. Alternatively, [`Class.InsertService:LoadAsset()`](InsertService.md) can
be used to insert the pants into the workspace, for example:

```
local InsertService = game:GetService("InsertService")
local Workspace = game:GetService("Workspace")

local webURL = "https://www.roblox.com/catalog/1804739/Jeans"
local assetId = tonumber(string.match(webURL, "%d+") or 0)  -- Extract the number
local success, model = pcall(function()
	return InsertService:LoadAsset(assetId)
end)
if success then
	model.Parent = Workspace
end
```

For a [`Class.Shirt`](Shirt.md) object's template, see [`Class.Shirt.ShirtTemplate`](Shirt.md).

- **Type:** `ContentId`
- **Code samples:** Shirt-Pants
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### Pants.PantsTemplateContent

Specifies the asset URI of the pants texture.

Specifies the pants texture using an
[asset URI](../../../projects/assets/index.md#asset-uris). Although this
property uses Datatype.Content, it does not support [`Class.EditableImage`](EditableImage.md)
objects.

Setting either `PantsTemplateContent` or [`Class.Pants.PantsTemplate`](Pants.md)
updates the other; both reflect the same texture.

- **Type:** `Content`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance
