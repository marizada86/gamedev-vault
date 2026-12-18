---
title: Enums
description: A fixed list of items (enumeration).
tags:
  - roblox
  - roblox/guide
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/luau/enums.md
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/luau/enums.md
vault_page_url: https://create.roblox.com/docs/en-us/luau/enums
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1b4dc3c001b63b38478597791ae28a322f701666e5d03b0fce9e7e7a86e75d20
vault_modified: "frontmatter keys added (vault_*, roles); H1 title heading inserted"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Enums

<Alert severity="info">
Enums are not a [built-in Luau type](https://luau.org/typecheck#builtin-types) and they exist only in Roblox, but they're conceptually similar to other Luau data types and are something you'll work with frequently in Roblox development.
</Alert>

The **enumeration** data type, or [`Datatype.Enum`](../reference/engine/datatypes/Enum.md), is a fixed list of items. You can access enums through the global object called [`Datatype.Enum`](../reference/engine/datatypes/Enum.md). For a full list and their respective items, see [Enums](/reference/engine/enums).

## Enum items

To get all items of an enum, call the [`GetEnumItems()`](../reference/engine/datatypes/Enum.md) method on it. The following code sample demonstrates how to call [`GetEnumItems()`](../reference/engine/datatypes/Enum.md) on the [`Enum.PartType`](../reference/engine/enums/PartType.md) enum.

```lua
local partTypes = Enum.PartType:GetEnumItems()

for index, enumItem in partTypes do
	print(enumItem)
end

--[[
	Enum.PartType.Ball
	Enum.PartType.Block
	Enum.PartType.Cylinder
	Enum.PartType.Wedge
	Enum.PartType.CornerWedge
]]
```

## Data type

The [`Datatype.EnumItem`](../reference/engine/datatypes/EnumItem.md) is the data type for items in enums. An [`Datatype.EnumItem`](../reference/engine/datatypes/EnumItem.md) has three properties:

- `Name` — The name of the [`Datatype.EnumItem`](../reference/engine/datatypes/EnumItem.md).
- `Value` — The numerical index of the [`Datatype.EnumItem`](../reference/engine/datatypes/EnumItem.md).
- `EnumType` — The parent [`Datatype.Enum`](../reference/engine/datatypes/Enum.md) of the [`Datatype.EnumItem`](../reference/engine/datatypes/EnumItem.md).

Some properties of objects can only be items of certain enums. For example, the [`Shape`](../reference/engine/classes/Part.md) property of a [`Class.Part`](../reference/engine/classes/Part.md) object is an item of the [`Enum.PartType`](../reference/engine/enums/PartType.md) enum. The following code sample demonstrates how to print the properties of the [`Enum.PartType.Cylinder`](../reference/engine/enums/PartType.md) enum item.

```lua
print(Enum.PartType.Cylinder.Name) --> "Cylinder"
print(Enum.PartType.Cylinder.Value) --> 2
print(Enum.PartType.Cylinder.EnumType) --> PartType
```

To assign an [`Datatype.EnumItem`](../reference/engine/datatypes/EnumItem.md) as the value of a property, use the full [`Datatype.Enum`](../reference/engine/datatypes/Enum.md) declaration. You can also use the item's [`Name`](../reference/engine/datatypes/EnumItem.md) property as a string.

```lua
local Workspace = game:GetService("Workspace")

local part = Instance.new("Part") -- Create a new part

part.Shape = Enum.PartType.Cylinder -- By full enum item declaration (best practice)
part.Shape = "Cylinder" -- By enum item's name as a string

part.Parent = Workspace
```
