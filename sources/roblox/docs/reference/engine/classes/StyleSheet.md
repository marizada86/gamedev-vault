---
title: "StyleSheet"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/StyleSheet.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/StyleSheet.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/StyleSheet
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f328028caa366209f1bf3d9a3cd3645eea28ca61f6a4fc0442922e102a5c4e3f
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# StyleSheet

Aggregates [`StyleRules`](StyleRule.md) and can be linked to [`Class.DataModel`](DataModel.md)
trees to apply style properties to instances.

- **Kind:** class
- **Memory category:** Gui
- **Inherits:** StyleBase

## Description

Aggregates [`StyleRules`](StyleRule.md) and can be linked to [`Class.DataModel`](DataModel.md)
trees to apply style properties to instances. Note that a `StyleSheet` may
exist outside the [`Class.DataModel`](DataModel.md), but it cannot be derived or linked to a
[`Class.DataModel`](DataModel.md) tree in such a case.

## Methods

### StyleSheet:GetDerives

Returns an array of other `StyleSheets` from which the `StyleSheet` is
deriving [`StyleRules`](StyleRule.md) and token definitions.

Returns an array of other `StyleSheets` from which the `StyleSheet` is
deriving [`StyleRules`](StyleRule.md) and token definitions.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Returns**

- `List<StyleSheet>` — Array of other `StyleSheets`.

### StyleSheet:SetDerives

Sets the `StyleSheet` to derive [`StyleRules`](StyleRule.md) and token
definitions from one or more other `StyleSheets`.

Sets the `StyleSheet` to derive [`StyleRules`](StyleRule.md) and token
definitions from one or more other `StyleSheets` in the order they are
listed. This method spawns the appropriate [`Class.StyleDerive`](StyleDerive.md) instances
and sets their priorities to establish the specified derivations.

```lua
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local coreSheet = ReplicatedStorage:FindFirstChild("CoreSheet")

-- Create a tokens style sheet
local tokensSheet = Instance.new("StyleSheet")
tokensSheet.Name = "Tokens"
tokensSheet.Parent = ReplicatedStorage
-- Set tokens (attributes) on tokens sheet
tokensSheet:SetAttribute("LightGray", Color3.new(0.9, 0.9, 0.9))
tokensSheet:SetAttribute("DarkGray", Color3.new(0.2, 0.2, 0.2))

-- Create theme style sheets
local lightThemeSheet = Instance.new("StyleSheet")
lightThemeSheet.Name = "LightTheme"
lightThemeSheet:SetAttribute("Background", "$LightGray")
lightThemeSheet.Parent = ReplicatedStorage
local darkThemeSheet = Instance.new("StyleSheet")
darkThemeSheet.Name = "DarkTheme"
darkThemeSheet:SetAttribute("Background", "$DarkGray")
darkThemeSheet.Parent = ReplicatedStorage

-- Set theme sheets to derive from tokens sheet
lightThemeSheet:SetDerives({ tokensSheet })
darkThemeSheet:SetDerives({ tokensSheet })

local themeDerive = Instance.new("StyleDerive")
themeDerive.Parent = coreSheet
themeDerive.StyleSheet = lightThemeSheet

-- Function to dynamically change the derived theme for the core sheet
local function changeTheme()
	if themeDerive.StyleSheet == lightThemeSheet then
		themeDerive.StyleSheet = darkThemeSheet
	elseif themeDerive.StyleSheet == darkThemeSheet then
		themeDerive.StyleSheet = lightThemeSheet
	end
end
```

Note that if you've created a design using the
[Style Editor](../../../ui/styling/editor.md), the **StyleSheet** sheet in
the **Design** folder of [`Class.ReplicatedStorage`](ReplicatedStorage.md) will contain a
[`Class.StyleDerive`](StyleDerive.md) to the **BaseStyleSheet** also in the **Design**
folder. When setting derives with `SetDerives()`, be sure to include the
base style sheet in the spot of least priority in relation to other
`StyleSheets` in the `derives` array.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `derives` (`Instances`) — Array of other `StyleSheets` to derive [`StyleRules`](StyleRule.md) and token definitions from.

**Returns**

- `()`
