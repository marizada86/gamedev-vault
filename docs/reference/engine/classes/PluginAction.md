---
title: "PluginAction"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/PluginAction.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/PluginAction.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/PluginAction
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 79db303e6389838578c287b5f8df7b024a5e25c8b577a2c6123e9713fa3bfd0c
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PluginAction

Represents a generic performable action in Roblox Studio that can optionally
be bound to a keyboard shortcut.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotReplicated

## Description

`PluginAction` represents a generic performable action in Studio with no
directly‑associated [`Class.PluginToolbarButton`](PluginToolbarButton.md). If
[`AllowBinding`](PluginAction.md) is `true`, the action can be
assigned a keyboard shortcut through Studio's **File**&nbsp;⟩ **Customize
Shortcuts** window.

A `PluginAction` must be created using the [`Class.Plugin:CreatePluginAction()`](Plugin.md)
method in order to work as expected.

## Properties

### PluginAction.ActionId

A string that uniquely identifies this action.

A string that uniquely identifies this action. This string is the key used
when saving and loading the action's state in Roblox Studio.

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### PluginAction.AllowBinding

Determines whether the action can be assigned a keyboard shortcut in
Studio.

This property determines whether the action can be assigned a keyboard
shortcut through Studio's **File**&nbsp;⟩ **Customize Shortcuts** window.
Default is `true`.

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### PluginAction.StatusTip

The description of the action when viewing it from the keyboard shortcuts
window in Roblox Studio.

The description of the action when viewing it from the keyboard shortcuts
window in Roblox Studio.

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### PluginAction.Text

The text that is displayed when viewing this action in Roblox Studio.

The text that is displayed when viewing this action in Roblox Studio.

- **Type:** `string`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":false}`

## Events

### PluginAction.Triggered

Fires when the action is triggered.

Fires when the action is triggered, typically through the keyboard
shortcut that it was bound to.

- **security:** PluginSecurity
