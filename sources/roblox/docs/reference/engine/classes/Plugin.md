---
title: "Plugin"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Plugin.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Plugin.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Plugin
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7d7e6d9af6edef2c66fb00f63589b34f46dea835386e901dc9bdfdf853013076
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Plugin

The main object responsible for creating custom Studio widgets, toolbars,
buttons, and other plugin UI elements.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable
- **Code samples:** Plugin-Global-Pass, Plugin-Global-Receive

## Description

`Plugin` is the main object responsible for creating custom Studio widgets,
plugin toolbars, plugin buttons, and more. The `Plugin` object can be accessed
through the [`Global.RobloxGlobals.plugin`](../globals/RobloxGlobals.md) global reference in a [`Class.Script`](Script.md)
that is executed as a plugin.

## Properties

### Plugin.CollisionEnabled

Returns whether the user has enabled **Collisions** in Studio's toolbar.

Returns whether the user has enabled **Collisions** in Studio's toolbar.

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### Plugin.DisableUIDragDetectorDrags

If `true`, toolbars and buttons for the plugin will ignore dragging
related to a [`Class.UIDragDetector`](UIDragDetector.md) instance.

If `true`, toolbars and buttons for the plugin will ignore dragging
related to a [`Class.UIDragDetector`](UIDragDetector.md) instance.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### Plugin.GridSize

Returns the grid snapping size the user has set in Studio.

Returns the grid snapping size the user has set in Studio's toolbar. Note
that this property may have slight rounding errors; for example it may be
`0.0099999997764826` for a user setting of `0.01`, or `0.4000000059604645`
for a user setting of `0.4`.

- **Type:** `float`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### Plugin.IsDebuggable

Indicates whether the plugin's scripts can be debugged in Studio.

Indicates whether the plugin's scripts can be debugged in Studio. This
property is not accessible through scripts.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

## Methods

### Plugin:Activate

Sets the state of the calling plugin to activated.

This method sets the state of the calling plugin to activated. Activating
the plugin allows mouse control through the
[`GetMouse()`](Plugin.md) method.

At any given time, there are either 0 or 1 activated plugins. Activating a
plugin will deactivate all other plugins and they will receive a
[`Deactivation`](Plugin.md) event.

###### See Also

- [`IsActivatedWithExclusiveMouse()`](Plugin.md)
  which returns `true` if the plugin is currently active with an exclusive
  mouse, after having been activated via this method.
- [`Unloading`](Plugin.md) which fires immediately before the
  plugin is unloaded or reloaded via uninstallation, deactivation, or
  updating.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `exclusiveMouse` (`boolean`) — A boolean specifying whether to activate the plugin with exclusive mouse. If `true`, a [`Class.PluginMouse`](PluginMouse.md) can be retrieved via [`GetMouse()`](Plugin.md).

**Returns**

- `()`

### Plugin:CreateDockWidgetPluginGui

Creates a [`Class.DockWidgetPluginGui`](DockWidgetPluginGui.md) given a
[`Datatype.DockWidgetPluginGuiInfo`](../datatypes/DockWidgetPluginGuiInfo.md).

This method has been superseded by
[`CreateDockWidgetPluginGuiAsync()`](Plugin.md).
It creates a new [`Class.DockWidgetPluginGui`](DockWidgetPluginGui.md) from the given
[`Datatype.DockWidgetPluginGuiInfo`](../datatypes/DockWidgetPluginGuiInfo.md).

- **Tags:** Yields, Deprecated
- **Deprecated:** This method has been superseded by
[`CreateDockWidgetPluginGuiAsync()`](Plugin.md).
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `pluginGuiId` (`string`) — A unique and consistent identifier used to storing the widget's dock state and other internal details.
- `dockWidgetPluginGuiInfo` (`DockWidgetPluginGuiInfo`) — Describes the [`Class.DockWidgetPluginGui`](DockWidgetPluginGui.md) to create (initial state, size, etc).

**Returns**

- `DockWidgetPluginGui` — The created [`Class.DockWidgetPluginGui`](DockWidgetPluginGui.md) instance.

### Plugin:CreateDockWidgetPluginGuiAsync

Creates a [`Class.DockWidgetPluginGui`](DockWidgetPluginGui.md) given a
[`Datatype.DockWidgetPluginGuiInfo`](../datatypes/DockWidgetPluginGuiInfo.md).

This method creates a new [`Class.DockWidgetPluginGui`](DockWidgetPluginGui.md) from the given
[`Datatype.DockWidgetPluginGuiInfo`](../datatypes/DockWidgetPluginGuiInfo.md). The first parameter, `pluginGuiId`,
should be a unique and consistent string. It is used to save the state of
the widget's dock state and other internal details.

- **Tags:** Yields
- **Code samples:** DockWidgetPluginGui-Hello-World-Example
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `pluginGuiId` (`string`) — A unique and consistent identifier used to storing the widget's dock state and other internal details.
- `dockWidgetPluginGuiInfo` (`DockWidgetPluginGuiInfo`) — Describes the [`Class.DockWidgetPluginGui`](DockWidgetPluginGui.md) to create (initial state, size, etc).

**Returns**

- `DockWidgetPluginGui` — The created [`Class.DockWidgetPluginGui`](DockWidgetPluginGui.md) instance.

### Plugin:CreatePluginAction

Creates a [`Class.PluginAction`](PluginAction.md) which represents a generic performable
action in Studio with no directly‑associated [`Class.PluginToolbarButton`](PluginToolbarButton.md).

This method creates a [`Class.PluginAction`](PluginAction.md) which represents a generic
performable action in Studio with no directly‑associated
[`Class.PluginToolbarButton`](PluginToolbarButton.md).

See also [`CreatePluginMenu()`](Plugin.md) which
creates a Studio [`Class.PluginMenu`](PluginMenu.md) that can display a list of
[`PluginActions`](PluginAction.md).

- **Code samples:** creating-a-pluginaction
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `actionId` (`string`) — Must be a unique string that identifies this PluginAction from others.
- `text` (`string`) — The displayed name of the action.
- `statusTip` (`string`) — The displayed description of the action.
- `iconName` (`string`) — The name of the icon used to display the plugin.
- `allowBinding` (`boolean`, default `true`) — Whether the [`Class.PluginAction`](PluginAction.md) will be hidden from Studio's shortcuts view. Useful for contextual actions. Defaults to true.

**Returns**

- `PluginAction` — The created [`Class.PluginAction`](PluginAction.md) instance.

### Plugin:CreatePluginMenu

Creates a new plugin menu.

This function creates a new [`Class.PluginMenu`](PluginMenu.md) which is a context menu
that can be shown in Studio that displays a list of
[`PluginActions`](PluginAction.md) and also supports submenus.

- **Code samples:** creating-a-pluginaction-and-pluginmenu
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `id` (`string`) — Unique ID for the menu.
- `title` (`string`) — The text to be displayed when used as a submenu.
- `icon` (`string`) — The icon to be displayed when used as a submenu.

**Returns**

- `PluginMenu` — The created [`Class.PluginMenu`](PluginMenu.md) instance.

### Plugin:CreateToolbar

Creates a new [`Class.PluginToolbar`](PluginToolbar.md) with the given name.

This method creates a new [`Class.PluginToolbar`](PluginToolbar.md) with the given name. The
toolbar can then be used to create plugin buttons.

- **Code samples:** Plugin-CreateToolbar1
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `name` (`string`) — The visible text on the toolbar, labeling the group of buttons contained within.

**Returns**

- `PluginToolbar` — The created [`Class.PluginToolbar`](PluginToolbar.md) instance.

### Plugin:Deactivate

Deactivates the plugin.

Deactivates the plugin. This will disengage the associated
[`Class.PluginMouse`](PluginMouse.md) if it has been activated.

###### See Also

- [`Activate()`](Plugin.md) which sets the state of the calling
  plugin to activated.
- [`Deactivation`](Plugin.md) which fires when the plugin is
  deactivated.
- [`Unloading`](Plugin.md) which fires immediately before the
  plugin is unloaded or reloaded via uninstallation, deactivation, or
  updating.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `()`

### Plugin:GetJoinMode

Returns the [`Enum.JointCreationMode`](../enums/JointCreationMode.md) the user has set in Studio's toolbar.

Returns the [`Enum.JointCreationMode`](../enums/JointCreationMode.md) the user has set in Studio's toolbar.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `JointCreationMode` — The current [`Enum.JointCreationMode`](../enums/JointCreationMode.md) value based on the user's joint creation setting.

### Plugin:GetMouse

Returns a [`Class.Mouse`](Mouse.md) that can be used while the plugin is active.

This method returns a [`Class.PluginMouse`](PluginMouse.md) that can be used while the
plugin is active through [`Activate()`](Plugin.md).

- **Code samples:** Plugin-GetMouse1
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `PluginMouse` — A [`Class.PluginMouse`](PluginMouse.md) that can be used while the plugin is active.

### Plugin:GetSelectedRibbonTool

Returns the currently selected [`Enum.RibbonTool`](../enums/RibbonTool.md).

This method returns the currently selected [`Enum.RibbonTool`](../enums/RibbonTool.md).

- **Code samples:** Plugin-GetSelectedRibbonTool1
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `RibbonTool` — The currently selected [`Enum.RibbonTool`](../enums/RibbonTool.md).

### Plugin:GetSetting

Retrieves a previously stored value with the given key, or `nil` if the
given key doesn't exist.

Retrieves a previously stored value with the given key, or `nil` if the
given key doesn't exist.

Because multiple instances of the same plugin can run simultaneously (for
example, if multiple Studio windows are open), you shouldn't depend on
this value staying the same over time. The other plugin instances can
update the setting at any time.

This call can silently fail and return `nil` if multiple instances of the
same plugin are actively reading and writing data. If your plugin expects
to write to settings frequently, you should double-check the returned
value from this call after a short while to distinguish between a setting
being temporarily unavailable and a setting not existing.

- **Code samples:** Plugin-GetSetting1
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `key` (`string`) — The string key that was previously passed to [`SetSetting()`](Plugin.md).

**Returns**

- `Variant` — The value previously stored under the given key, or `nil` if the key does not exist.

### Plugin:GetStudioUserId

Returns the Studio user's userId if they're logged in, otherwise
returns 0.

Returns the Studio user's userId if they're logged in, otherwise
returns 0.

- **Tags:** Deprecated
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `int64` — The logged-in Studio user's userId, or `0` if the user is not logged in.

### Plugin:ImportFbxAnimation

Prompts the user to open a `.fbx` animation file that can be loaded onto
the `rigModel`, then proceeds to insert the animation as a
[`Class.KeyframeSequence`](KeyframeSequence.md) in the [`Class.Workspace`](Workspace.md).

This method prompts the user to open a `.fbx` animation file that can be
loaded onto the `rigModel`, then proceeds to insert the animation as a
[`Class.KeyframeSequence`](KeyframeSequence.md) named "ImportedAnimation" in the
[`Class.Workspace`](Workspace.md). The `isR15` parameter determines whether the file is
interpreted as an R15 rig and defaults to `true`.

Returns the resulting [`Class.KeyframeSequence`](KeyframeSequence.md) instance. Errors if
`rigModel` is `nil` or if the user cancels the file dialog without
selecting a file.

- **Tags:** Yields, Deprecated
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `rigModel` (`Instance`) — The rig model that the imported animation will be applied to.
- `isR15` (`boolean`, default `true`) — Whether the animation file should be interpreted as an R15 rig. Defaults to `true`.

**Returns**

- `Instance` — The imported [`Class.KeyframeSequence`](KeyframeSequence.md) instance inserted into the [`Class.Workspace`](Workspace.md).

### Plugin:ImportFbxAnimationAsync

Prompts the user to open a `.fbx` animation file that can be loaded onto
the `rigModel`, then proceeds to insert the animation as a
[`Class.KeyframeSequence`](KeyframeSequence.md) in the [`Class.Workspace`](Workspace.md).

This function prompts the user to open a `.fbx` animation file that can be
loaded onto the `rigModel`, then proceeds to insert the animation as a
[`Class.KeyframeSequence`](KeyframeSequence.md) in the [`Class.Workspace`](Workspace.md).

- **Tags:** Yields
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `rigModel` (`Instance`) — The rig model that the imported animation will be applied to.
- `isR15` (`boolean`, default `true`) — Whether the animation file should be interpreted as an R15 rig. Defaults to `true`.

**Returns**

- `Instance` — The imported [`Class.KeyframeSequence`](KeyframeSequence.md) instance inserted into the [`Class.Workspace`](Workspace.md).

### Plugin:ImportFbxRig

Prompts the user to open a `.fbx` file, uploads the individual components
of the model as meshes, and generates a character rig for use in
animation, which is loaded into the [`Class.Workspace`](Workspace.md).

This method has been superseded by
[`ImportFbxRigAsync()`](Plugin.md). It prompts the
user to open a `.fbx` file, uploads the individual components of the model
as meshes, and generates a character rig for use in animation, which is
loaded into the [`Class.Workspace`](Workspace.md).

- **Tags:** Yields, Deprecated
- **Deprecated:** This method has been superseded by
[`ImportFbxRigAsync()`](Plugin.md).
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `isR15` (`boolean`, default `true`) — Whether the rig file should be interpreted as R15. Defaults to `true`.

**Returns**

- `Instance` — The generated character rig [`Class.Model`](Model.md) loaded into the [`Class.Workspace`](Workspace.md).

### Plugin:ImportFbxRigAsync

Prompts the user to open a `.fbx` file, uploads the individual components
of the model as meshes, and generates a character rig for use in
animation, which is loaded into the [`Class.Workspace`](Workspace.md).

Prompts the user to open a `.fbx` file, uploads the individual components
of the model as meshes, and generates a character rig for use in
animation, which is loaded into the [`Class.Workspace`](Workspace.md).

- **Tags:** Yields
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `isR15` (`boolean`, default `true`) — Whether the rig file should be interpreted as R15. Defaults to `true`.

**Returns**

- `Instance` — The generated character rig [`Class.Model`](Model.md) loaded into the [`Class.Workspace`](Workspace.md).

### Plugin:Intersect

Intersects the given parts and returns the resulting
[`Class.IntersectOperation`](IntersectOperation.md).

Intersects the given parts and returns the resulting
[`Class.IntersectOperation`](IntersectOperation.md).

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `objects` (`Instances`) — The array of [`BaseParts`](BasePart.md) to intersect.

**Returns**

- `Instance` — The resulting [`Class.IntersectOperation`](IntersectOperation.md) from the intersection of the given parts.

### Plugin:IsActivated

Returns `true` if this plugin is currently active, after having been
activated via the [`Activate()`](Plugin.md) function.

This function returns true if this plugin is currently active, after
having been activated via the [`Activate()`](Plugin.md)
function.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `boolean` — A boolean indicating whether the plugin is currently active.

### Plugin:IsActivatedWithExclusiveMouse

Returns `true` if this plugin is currently active with an exclusive mouse.

This function returns `true` if this plugin is currently active with an
exclusive mouse, after having been activated via the
[`Activate()`](Plugin.md) function. If this returns `true`, a
[`Class.PluginMouse`](PluginMouse.md) can be retrieved via
[`GetMouse()`](Plugin.md).

###### See Also

- [`Deactivation`](Plugin.md) which fires when the plugin is
  deactivated.
- [`Unloading`](Plugin.md) which fires immediately before the
  plugin is unloaded or reloaded via uninstallation, deactivation, or
  updating.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `boolean` — Whether this plugin is currently active with an exclusive mouse.

### Plugin:Negate

Negates the given parts and returns the resulting
[`NegateOperations`](NegateOperation.md).

Negates the given parts and returns the resulting
[`NegateOperations`](NegateOperation.md).

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `objects` (`Instances`) — The array of [`BaseParts`](BasePart.md) to negate.

**Returns**

- `Instances` — An array of [`NegateOperations`](NegateOperation.md) resulting from the negation.

### Plugin:OpenScript

Used to open the given script instance in an editor window, in Roblox
studio, at the given line. If no line is given as an argument it will
default to 1.

Used to open the given script instance in an editor window, in Roblox
studio, at the given line. If no line is given as an argument it will
default to 1.

Prefer
[`ScriptEditorService:OpenScriptDocumentAsync()`](ScriptEditorService.md),
which provides better integration with other script editor APIs and is
more extensible.

- **Tags:** Deprecated
- **Deprecated:** This function is deprecated and should not be used in new work. Use
[`ScriptEditorService:OpenScriptDocumentAsync()`](ScriptEditorService.md)
instead.
- **Code samples:** Plugin-OpenScript1
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `script` (`LuaSourceContainer`) — The [`Class.LuaSourceContainer`](LuaSourceContainer.md) script instance to open.
- `lineNumber` (`int`, default `1`) — The line number to navigate to in the editor. Defaults to `1`.

**Returns**

- `()`

### Plugin:OpenWikiPage

Opens the context help window to the wiki page that `url` links to.

Opens the context help window to the wiki page that `url` links to.

- **Code samples:** Plugin-OpenWikiPage1
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `url` (`string`) — The URL of the wiki/documentation page to open.

**Returns**

- `()`

### Plugin:PromptForExistingAssetId

Opens a window in Roblox Studio that prompts the user to select an
existing [`Enum.AssetType.Animation`](../enums/AssetType.md) asset. The `assetType` parameter must
be `Animation`; other values are not supported and cause an error.

Opens a window in Roblox Studio that prompts the user to select an
existing animation asset from the user's inventory. Pass `Animation` as
the `assetType` argument.

Returns the selected animation asset ID as an `int64`, or `-1` if the user
closes the dialog without selecting an asset. If `assetType` is not
`Animation`, this method errors.

- **Tags:** Yields
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `assetType` (`string`) — The asset type to browse. Only `Animation` is supported.

**Returns**

- `int64` — The selected asset ID, or `-1` if the user closes the dialog without selecting an asset.

### Plugin:PromptForExistingAssetIdAsync

Opens a window in Roblox Studio that prompts the user to select an
existing [`Enum.AssetType.Animation`](../enums/AssetType.md) asset. The `assetType` parameter must
be `Animation`; other values are not supported and cause an error.

Opens a window in Roblox Studio that prompts the user to select an
existing animation asset from the user's inventory. Pass `Animation` as
the `assetType` argument.

Returns the selected animation asset ID as an `int64`, or `-1` if the user
closes the dialog without selecting an asset. If `assetType` is not
`Animation`, this method errors.

- **Tags:** Yields
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `assetType` (`string`) — The asset type to browse. Only `Animation` is supported.

**Returns**

- `int64` — The selected asset ID, or `-1` if the user closes the dialog without selecting an asset.

### Plugin:PromptSaveSelection

Prompts the user to save their current selection with the specified file
name.

This method has been superseded by
[`PromptSaveSelectionAsync()`](Plugin.md). It
prompts the user to save their current selection with the specified file
name and returns whether the user completed the save.

- **Tags:** Yields, Deprecated
- **Deprecated:** This method has been superseded by
[`PromptSaveSelectionAsync()`](Plugin.md).
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `suggestedFileName` (`string`) — The default file name shown in the save dialog. Defaults to an empty string.

**Returns**

- `boolean` — `true` if the user completed the save, `false` otherwise.

### Plugin:PromptSaveSelectionAsync

Prompts the user to save their current selection with the specified file
name.

Prompts the user to save their current selection with the specified file
name. Returns `true` if the user did save the file.

- **Tags:** Yields
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `suggestedFileName` (`string`) — The default file name shown in the save dialog. Defaults to an empty string.

**Returns**

- `boolean` — `true` if the user completed the save, `false` otherwise.

### Plugin:SaveSelectedToRoblox

Opens an upload window for the user's current selection.

Opens an upload window for the user's current selection.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `()`

### Plugin:SelectRibbonTool

Activates the specified Roblox Studio tool.

Activates the specified Roblox Studio tool. If the tool opens a window,
the position parameter specifies where it should be shown on the screen.

An object must be selected in order for this to work correctly. Also note
that altering the scale fields of the `position` property will not affect
the dialog popups.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `tool` (`RibbonTool`) — The [`Enum.RibbonTool`](../enums/RibbonTool.md) to activate.
- `position` (`UDim2`) — The [`Datatype.UDim2`](../datatypes/UDim2.md) screen position at which to show the tool's dialog window, if applicable.

**Returns**

- `()`

### Plugin:Separate

Separates the given [`UnionOperations`](UnionOperation.md) and returns the
resulting parts.

Separates the given [`UnionOperations`](UnionOperation.md) and returns the
resulting parts.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `objects` (`Instances`) — The array of [`UnionOperations`](UnionOperation.md) to separate.

**Returns**

- `Instances` — An array of the individual [`BaseParts`](BasePart.md) produced by separating the unions.

### Plugin:SetSetting

Stores a given value for later use under the given key. The value will
persist even after Studio is closed.

Stores a given value for later use under the given key. The value will
persist even after Roblox Studio is closed. These settings are saved in
`.json` format as a map with string keys. Arrays are automatically
converted to maps by converting the numeric keys to strings first.

Note that the `.json` format imposes additional restrictions, including
the following characters which can corrupt the settings file:

- Backslashes (`\`) in keys or values, in particular escaped quotes
  (`\"`).
- Newlines (`\n`) in keys.
- Quotes (`"`) in keys.
- Periods (`.`) in keys.

This call can silently fail if multiple instances of the same plugin are
actively reading and writing data. If your plugin expects to write to
settings frequently, you may check that the data has been properly written
by calling [`GetSetting()`](Plugin.md).

- **Code samples:** Plugin-SetSetting1
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `key` (`string`) — The string key to store the value under.
- `value` (`Variant`) — The value to store. Must be JSON-serializable (string, number, boolean, table, or `nil`).

**Returns**

- `()`

### Plugin:StartDrag

Starts a drag action given a dictionary of parameters.

This method initiates a drag action using a dictionary of parameters. The
parameters are as follows:

<table>
    <thead>
        <tr>
            <th>Name</th>
            <th>Type</th>
            <th>Default</th>
            <th>Description</th>
        </tr>
    </thead>
    <tbody>
      <tr>
        <td><code>Sender</code></td>
        <td>string</td>
        <td><code>""</code></td>
        <td>
            Identifies the source of the drag action to the drop target
        </td>
        </tr>
        <tr>
        <td><code>MimeType</code></td>
        <td>string</td>
        <td><code>""</code></td>
        <td>
            The MIME type of <code>Data</code>.
        </td>
        </tr>
        <tr>
        <td><code>Data</code></td>
        <td>string</td>
        <td><code>""</code></td>
        <td>
            Information about the drag action, for example what is being dragged. Should be used by the drop target.
        </td>
        </tr>
        <tr>
        <td><code>MouseIcon</code></td>
        <td><code>Datatype.Content</code></td>
        <td><code>""</code></td>
        <td>
            The icon to use for the mouse cursor during the drag. If empty, uses the default cursor.
        </td>
        </tr>
        <tr>
        <td><code>DragIcon</code></td>
        <td><code>Datatype.Content</code></td>
        <td><code>""</code></td>
        <td>
        	An image to render under the mouse cursor during the drag. This should represent the item being dragged.
        </td>
        </tr>
        <tr>
        <td><code>HotSpot</code></td>
        <td><code>Datatype.Vector2</code></td>
        <td><code>Datatype.Vector2.new(0, 0)</code></td>
        <td>
        	The pixel offset from the top-left where the cursor should "hold" the <code>DragIcon</code>.
        </td>
        </tr>
    </tbody>
</table>

See also [`Class.PluginGui.PluginDragEntered`](PluginGui.md),
[`Class.PluginGui.PluginDragMoved`](PluginGui.md), [`Class.PluginGui.PluginDragDropped`](PluginGui.md),
and [`Class.PluginGui.PluginDragLeft`](PluginGui.md).

- **Code samples:** plugin-drag-and-drop
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `dragData` (`Dictionary`) — A dictionary describing the drag, including fields such as `Sender`, `MimeType`, `Data`, `MouseIcon`, `DragIcon`, and `HotSpot`.

**Returns**

- `()`

### Plugin:Union

Unions the given parts and returns the resulting [`Class.UnionOperation`](UnionOperation.md).

Unions the given parts and returns the resulting [`Class.UnionOperation`](UnionOperation.md).

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `objects` (`Instances`) — The array of [`BaseParts`](BasePart.md) to union together.

**Returns**

- `Instance` — The resulting [`Class.UnionOperation`](UnionOperation.md) from the union of the given parts.

## Events

### Plugin.Deactivation

Fired when the plugin is deactivated.

Fired when the [`Class.Plugin`](Plugin.md) is deactivated. This occurs when either the
plugin code calls [`Deactivate()`](Plugin.md), or because
some other plugin called [`Activate()`](Plugin.md), which
forces all other plugins to lose their active state.

See also [`Unloading`](Plugin.md) which fires immediately before
the plugin is unloaded or reloaded via uninstallation, deactivation, or
updating.

- **security:** PluginSecurity

### Plugin.Unloading

Fires immediately before the [`Class.Plugin`](Plugin.md) stops running.

This event fires immediately before the [`Class.Plugin`](Plugin.md) stops running.
Plugins are unloaded when disabled, uninstalled, about to be updated, or
when the place is closing.

It enables a plugin to clean up after itself before its scripts stop
running, e.g. to remove unnecessary instances from the [`Class.DataModel`](DataModel.md).
If a plugin does not clean up properly, the old copies will remain. When
this occurs, users may be forced to close and reopen the place which is a
bad user experience.

Plugin-related instances such as
[`PluginToolbarButtons`](PluginToolbarButton.md),
[`DockWidgetPluginGuis`](DockWidgetPluginGui.md), and
[`PluginGuis`](PluginGui.md) are automatically cleaned up when the plugin
is unloaded so there is no need to remove them.

- **security:** PluginSecurity
