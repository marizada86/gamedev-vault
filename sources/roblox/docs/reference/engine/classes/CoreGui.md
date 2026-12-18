---
title: "CoreGui"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/CoreGui.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/CoreGui.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/CoreGui
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2fcbcb471c60827de321e8eff915eebc2b9033ce5d999dd0a545662a238e8e6c
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CoreGui

The CoreGui is a service used to store Guis created in-game by Roblox for the
core user interface found in every game (such as the game menu, the
playerlist, the backpack, etc.). It can also be used by [`Plugins`](Plugin.md)
in Roblox Studio.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** BasePlayerGui
- **Tags:** NotCreatable, Service, NotReplicated

## Description

The CoreGui is a service used to store Guis created in-game by Roblox for the
core user interface found in every game (such as the game menu, the
playerlist, the backpack, etc.). It can also be used by [`Plugins`](Plugin.md)
in Roblox Studio.

You can use the [`Class.StarterGui:SetCoreGuiEnabled()`](StarterGui.md) and
[`Class.StarterGui:GetCoreGuiEnabled()`](StarterGui.md) methods in a [`Class.LocalScript`](LocalScript.md) to
enable and disable most elements of the CoreGui. You can also use
[`Class.PlayerGui:SetTopbarTransparency()`](PlayerGui.md) to set the transparency of the top
bar.

## Properties

### CoreGui.SelectionImageObject

Overrides the default selection adornment used for gamepad selection in
the CoreGui.

This property is not accessible through scripts but is viewable in the
Properties window. It overrides the default selection adornment used for
gamepad selection across all CoreGui elements.

- **Type:** `GuiObject`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### CoreGui.Version

The current version of the CoreGui. Every time the CoreGui is majorly
changed, this number is increased.

The current version of the CoreGui. Every time the CoreGui is majorly
changed, this number is increased.

- **Type:** `int`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** UI
