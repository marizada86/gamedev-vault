---
title: "PluginToolbarButton"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/PluginToolbarButton.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/PluginToolbarButton.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/PluginToolbarButton
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8b7c6a9c8ea90ffae36eef550289bb4be0f36ec3038af85d87e86d7e0d868456
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PluginToolbarButton

A button on a [`Class.PluginToolbar`](PluginToolbar.md) in the Studio ribbon, created by
[`Class.PluginToolbar:CreateButton()`](PluginToolbar.md), that fires
[`Click`](PluginToolbarButton.md) when pressed.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable

## Description

A `PluginToolbarButton` object is created through the
[`Class.PluginToolbar:CreateButton()`](PluginToolbar.md) function. It allows the user to initiate
a single, one-off action in Roblox Studio through the
[`Click`](PluginToolbarButton.md) event. Toolbar buttons can also be
assigned a keyboard shortcut through Studio's **File**&nbsp;⟩ **Customize
Shortcuts** window.

When pressed, the [`Click`](PluginToolbarButton.md) event fires. A
button will also remain in the pressed state, which may be set manually using
[`SetActive()`](PluginToolbarButton.md). Upon plugin activation
([`Class.Plugin:Activate()`](Plugin.md)), buttons in all other
[`PluginToolbars`](PluginToolbar.md) will be toggled off. If all buttons in a
toolbar are off, the toolbar's plugin is deactivated
([`Class.Plugin:Deactivate()`](Plugin.md)).

When the game viewport is not visible, buttons will be disabled as if their
[`Enabled`](PluginToolbarButton.md) property were false. Disabled
buttons are desaturated and do not respond to user clicks. By setting
[`ClickableWhenViewportHidden`](PluginToolbarButton.md)
to true, you can allow plugin buttons to remain clickable, such as during
script editing.

## Properties

### PluginToolbarButton.ClickableWhenViewportHidden

Determines whether the button can be clicked when the 3D viewport is
hidden, such as when a [`Class.Script`](Script.md) is being edited in another tab.

This property determines whether a [`Class.PluginToolbarButton`](PluginToolbarButton.md) may be
clicked while the 3D viewport is hidden, such as when a [`Class.Script`](Script.md) is
being edited in another tab.

Typically, this property should be enabled if an action triggered by a
plugin button's [`Click`](PluginToolbarButton.md) event doesn't
occur in the 3D world ([`Class.Workspace`](Workspace.md)). For example, a button that
opens a widget should have this property as `true`, since showing a widget
is visible to the user even if the 3D view isn't visible.

- **Type:** `boolean`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":false}`

### PluginToolbarButton.Enabled

Determines whether the button is clickable in general.

This property determines whether a button is clickable in general. When
`false`, the button will be greyed out and unclickable, preventing the
user from firing the [`Click`](PluginToolbarButton.md) event.
Buttons are enabled by default.

When re-enabling this property, the plugin button's state won't be
remembered from the previous state in which the user left the button in.
Instead, it will default to the last state set by
[`SetActive()`](PluginToolbarButton.md) or to the inactive
state if [`SetActive()`](PluginToolbarButton.md) was never
used.

Plugins should disable their buttons when the button action isn't relevant
in the current context. For example, a plugin button that assigns random
colors to selected should not be enabled when the selection contains no
parts.

See also
[`ClickableWhenViewportHidden`](PluginToolbarButton.md)
which determines whether a button is clickable when the game view is
hidden (and not just in general).

- **Type:** `boolean`
- **Tags:** NotReplicated
- **Code samples:** brickcolor-randomizer-plugin
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":false}`

### PluginToolbarButton.Icon

Determines what icon should represent the button.

This property determines which [`Datatype.Content`](../datatypes/Content.md) should be shown for the
button's icon in the toolbar. When this property is not set, the button
will instead use the button's text given by
[`Class.PluginToolbar:CreateButton()`](PluginToolbar.md).

- **Type:** `ContentId`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":false}`

### PluginToolbarButton.IconContent

The content of the image used as the button's icon in the toolbar. Only
supports asset URIs.

This property sets the image content displayed as the button's icon in the
plugin toolbar. When this property is not set, the button instead displays
the text label provided when calling [`Class.PluginToolbar:CreateButton()`](PluginToolbar.md).
Only asset URIs are supported for this property.

- **Type:** `Content`
- **Tags:** NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":false}`

## Methods

### PluginToolbarButton:SetActive

Sets the state of the plugin button.

This method can be used to manually set the active state of the plugin
button.

When the [`Enabled`](PluginToolbarButton.md) property is toggled
back on, the button will either revert to the last state set by this
method or default to inactive if this method hasn't been used previously.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `active` (`boolean`) — Whether to set the button to its active, pressed state (`true`) or its inactive state (`false`).

**Returns**

- `()`

## Events

### PluginToolbarButton.Click

Fires when the user presses and releases their cursor on the button.

This event fires when the [`Class.PluginToolbarButton`](PluginToolbarButton.md) is pressed and
released by the user.

See also [`SetActive()`](PluginToolbarButton.md) to manually
set the state of the button.

- **Code samples:** plugintoolbarbutton-click
- **security:** PluginSecurity
