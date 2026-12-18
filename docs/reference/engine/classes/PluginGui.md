---
title: "PluginGui"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/PluginGui.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/PluginGui.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/PluginGui
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 815948b74a97079822edb1f6d386c60363a18913b6c39d8bdcbdc69e883cc9d3
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PluginGui

An abstract base class for GUIs that display [`GuiObjects`](GuiObject.md) in
Roblox Studio widgets.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** LayerCollector
- **Tags:** NotCreatable, NotReplicated
- **Descendants:** DockWidgetPluginGui

## Description

PluginGui is an abstract class for GUIs that allow the display of
[`GuiObjects`](GuiObject.md) in various Roblox Studio widgets. As of right
now, the only available PluginGui type is [`Class.DockWidgetPluginGui`](DockWidgetPluginGui.md), but
there may be more in the future!

## Properties

### PluginGui.Title

The title that is displayed above the contents of the [`Class.PluginGui`](PluginGui.md).

The title that is displayed above the contents of the [`Class.PluginGui`](PluginGui.md).
Defaults to empty string.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

## Methods

### PluginGui:BindToClose

Binds a function that runs when the user closes the [`Class.PluginGui`](PluginGui.md).

This method binds a function that runs when the user clicks the close
button of the [`Class.PluginGui`](PluginGui.md). The widget closes and its
[`Enabled`](LayerCollector.md) property becomes `false` even when
a function is bound, so the function can't prevent or delay closing. Use
it to perform tasks such as saving work when the widget closes.

For example, the following code saves work when the user closes the
widget:

```lua
local function saveWork()
	-- Save the user's work here.
end

pluginGui:BindToClose(function()
	saveWork()
end)
```

Call `BindToClose()` without an argument to unbind the current function:

```lua
pluginGui:BindToClose()
```

See also:

- [`Class.Plugin:CreateDockWidgetPluginGuiAsync()`](Plugin.md) to create a
  [`Class.PluginGui`](PluginGui.md)
- [`Class.DataModel:BindToClose()`](DataModel.md), which can be used to bind a function to
  the game ending and should not be confused with this function

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `function` (`Function`, default `nil`) — The function to bind the close button to. If no function is specified then any previously specified function will be unbound.

**Returns**

- `()`

### PluginGui:GetRelativeMousePosition

Returns the position of the mouse relative to the PluginGui.

GetRelativeMousePosition returns the position of the mouse relative to the
top-left corner of the [`Class.PluginGui`](PluginGui.md). The returned value changes only
if a mouse input began on the PluginGui, or if the mouse is presently
hovering over the window.

- **Code samples:** plugingui-getrelativemouseposition
- **security:** PluginSecurity
- **thread_safety:** Unsafe
- **capabilities:** UI

**Returns**

- `Vector2` — The screen position of the mouse relative to the PluginGui in pixels.

## Events

### PluginGui.PluginDragDropped

Fires when the user releases their mouse when hovering over a PluginGui
during a drag operation started by [`Class.Plugin:StartDrag()`](Plugin.md).

**PluginDragDropped** fires when the user releases their mouse over a
[`Class.PluginGui`](PluginGui.md) during a drag operation started by
[`Class.Plugin:StartDrag()`](Plugin.md).

See also:

- [`Class.PluginGui.PluginDragEntered`](PluginGui.md)
- [`Class.PluginGui.PluginDragLeft`](PluginGui.md)
- [`Class.PluginGui.PluginDragMoved`](PluginGui.md)

- **Code samples:** plugin-drag-and-drop
- **security:** PluginSecurity
- **capabilities:** UI

**Parameters**

- `dragData` (`Dictionary`) — A copy of the data originally passed to [`Class.Plugin:StartDrag()`](Plugin.md).

### PluginGui.PluginDragEntered

Fires when the user's mouse enters a PluginGui during a drag operation
started by [`Class.Plugin:StartDrag()`](Plugin.md).

**PluginDragEntered** fires when the user's mouse enters the
[`Class.PluginGui`](PluginGui.md) during a drag operation started by
[`Class.Plugin:StartDrag()`](Plugin.md).

This event is useful for displaying a "Drop Here" UI on PluginGuis where a
drag operation can be dropped. Such a UI should be hidden when either
[`PluginDragLeft`](PluginGui.md) or
[`PluginDragDropped`](PluginGui.md) fire.

See also:

- [`Class.PluginGui.PluginDragLeft`](PluginGui.md)
- [`Class.PluginGui.PluginDragMoved`](PluginGui.md)
- [`Class.PluginGui.PluginDragDropped`](PluginGui.md)

- **Code samples:** plugin-drag-and-drop
- **security:** PluginSecurity
- **capabilities:** UI

**Parameters**

- `dragData` (`Dictionary`) — A copy of the data originally passed to [`Class.Plugin:StartDrag()`](Plugin.md).

### PluginGui.PluginDragLeft

Fires when the user's mouse leaves a PluginGui during a drag operation
started by [`Class.Plugin:StartDrag()`](Plugin.md).

**PluginDragLeft** fires when the user's mouse leaves a [`Class.PluginGui`](PluginGui.md)
during a drag operation started by [`Class.Plugin:StartDrag()`](Plugin.md).

This event and [`PluginDragDropped`](PluginGui.md) are
useful for hiding a "Drop Here" UI on PluginGuis where a drag operation
can be dropped. Such a UI should be shown when either
[`PluginDragEntered`](PluginGui.md) fires.

See also:

- [`Class.PluginGui.PluginDragEntered`](PluginGui.md)
- [`Class.PluginGui.PluginDragMoved`](PluginGui.md)
- [`Class.PluginGui.PluginDragDropped`](PluginGui.md)

- **Code samples:** plugin-drag-and-drop
- **security:** PluginSecurity
- **capabilities:** UI

**Parameters**

- `dragData` (`Dictionary`) — A copy of the data originally passed to [`Class.Plugin:StartDrag()`](Plugin.md).

### PluginGui.PluginDragMoved

Fires when the user's mouse moves within a PluginGui during a drag
operation started by [`Class.Plugin:StartDrag()`](Plugin.md).

**PluginDragMoved** fires when the user's mouse moves within a
[`Class.PluginGui`](PluginGui.md) during a drag operation started by
[`Class.Plugin:StartDrag()`](Plugin.md).

See also:

- [`Class.PluginGui.PluginDragEntered`](PluginGui.md)
- [`Class.PluginGui.PluginDragLeft`](PluginGui.md)
- [`Class.PluginGui.PluginDragDropped`](PluginGui.md)

- **security:** PluginSecurity
- **capabilities:** UI

**Parameters**

- `dragData` (`Dictionary`) — A copy of the data originally passed to [`Class.Plugin:StartDrag()`](Plugin.md).

### PluginGui.WindowFocused

Fires when the user begins interacting with the window of the PluginGui.

**WindowFocused** fires immediately when the user starts interacting with
the PluginGui's window, usually by clicking on it. This functions works
similarly to the similarly-named [`Class.UserInputService.WindowFocused`](UserInputService.md)
event. It fires before any [`Class.GuiObject.InputBegan`](GuiObject.md) events related to
mouse buttons.

If another [`Class.PluginGui`](PluginGui.md) is in focus and the user focuses this
PluginGui, then this event fires after the other's
[`WindowFocusReleased`](PluginGui.md) event. However,
if the main game window was in focus, this event fires **after**
[`Class.UserInputService.WindowFocusReleased`](UserInputService.md).

- **Code samples:** plugingui-focus
- **security:** PluginSecurity
- **capabilities:** UI

### PluginGui.WindowFocusReleased

Fires when the user stops interacting with the window of the PluginGui.

**WindowFocusReleased** fires immediately when the user stops interacting
with the PluginGui's window, usually by clicking on something not in the
window. This functions works similarly to the similarly-named
[`Class.UserInputService.WindowFocusReleased`](UserInputService.md) event.

If focus is moving to another [`Class.PluginGui`](PluginGui.md) while the user had this
PluginGui in focus, then this event fires before the other's
[`WindowFocused`](PluginGui.md) event. However, if the main
game window is being put in focus, this event fires **after**
[`Class.UserInputService.WindowFocused`](UserInputService.md).

- **Code samples:** plugingui-focus
- **security:** PluginSecurity
- **capabilities:** UI
