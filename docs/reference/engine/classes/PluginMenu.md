---
title: "PluginMenu"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/PluginMenu.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/PluginMenu.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/PluginMenu
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8242c8bdeccda0fac194c6ba18ecc192a73b93a25c525f5b7d71f18a24d4eb0c
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PluginMenu

A context menu that can be shown in Studio. Displays a list of
[`PluginActions`](PluginAction.md) and supports submenus.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, NotReplicated
- **Code samples:** creating-a-pluginaction-and-pluginmenu

## Description

`PluginMenu` represents a context menu which can be shown in Studio to display
a list of [`PluginActions`](PluginAction.md) and which also supports submenus.
A `PluginMenu` must be created using the [`Class.Plugin:CreatePluginMenu()`](Plugin.md)
method in order to work as expected.

## Properties

### PluginMenu.Icon

The icon to be displayed when used as a submenu.

This property determines the icon to be displayed when used as a submenu.
It defaults to an empty string `""`.

- **Type:** `string`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":false}`

### PluginMenu.Title

The text to be displayed when used as a submenu.

This property determines the text to be displayed when a
[`Class.PluginMenu`](PluginMenu.md) is used as a submenu. It defaults to an empty string
`""`.

- **Type:** `string`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":false}`

### PluginMenu.Visible

Determines whether the menu is shown when it is used as a submenu.

This property determines whether a [`Class.PluginMenu`](PluginMenu.md) is shown when it is
displayed as a submenu of another menu, that is, when it has been added to
a parent menu through [`Class.PluginMenu:AddMenu()`](PluginMenu.md). It defaults to `true`;
setting it to `false` hides the submenu's entry in its parent menu.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

## Methods

### PluginMenu:AddAction

Adds the given action to the menu.

Adds the given action to the menu.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `action` (`Instance`) — The action to add.

**Returns**

- `()`

### PluginMenu:AddMenu

Adds the given menu as a separator.

Adds the given menu as a separator.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `menu` (`Instance`) — The menu to add as a submenu. Uses its [`Title`](PluginMenu.md) and [`Icon`](PluginMenu.md) to display.

**Returns**

- `()`

### PluginMenu:AddNewAction

Creates a temporary action that is hidden from Studio's customize
shortcuts window.

Creates a temporary action that is hidden from Studio's **File**&nbsp;⟩
**Customize Shortcuts** window.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `actionId` (`string`) — Must be a unique string that identifies this [`Class.PluginAction`](PluginAction.md) from others.
- `text` (`string`) — The text to be displayed.
- `icon` (`string`) — The icon to be displayed.

**Returns**

- `Instance` — The created [`Class.PluginAction`](PluginAction.md).

### PluginMenu:AddSeparator

Adds a separator between items in the menu.

Adds a separator between items in the menu.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `()`

### PluginMenu:Clear

Clears the menu.

Clears the menu.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `()`

### PluginMenu:ShowAsync

Shows the menu at the mouse cursor. Yields until either an item is
selected or the menu is closed.

Shows the menu at the mouse cursor. It yields until either an item is
selected or the menu is closed. The selected action fires its
[`Class.PluginAction.Triggered`](PluginAction.md) event.

- **Tags:** Yields
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `Instance` — The [`Class.PluginAction`](PluginAction.md) item that was selected or `nil`.
