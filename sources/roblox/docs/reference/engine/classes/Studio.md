---
title: "Studio"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Studio.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Studio.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Studio
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2bf614d33d3b7e2c184efd66169a95b32a9dc184c919c9ff97e67d7cd204ec1a
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Studio

Represents Roblox Studio's script editor settings.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated

## Description

The Studio object is a settings object that is exclusive to Roblox Studio. It
can be found in Roblox Studio's settings under the Studio tab.

## Properties

### Studio."function" Color

Sets the color of the `function` keyword in the script editor.

Sets the color of the `function` keyword in the script editor. This must
be set in Studio Settings > Studio tab.

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor Colors
- **serialization:** `{"can_load":false,"can_save":false}`

### Studio."local" Color

Sets the color of the `local` keyword in the script editor.

Sets the color of the `local` keyword in the script editor. This must be
set in Studio Settings > Studio tab.

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor Colors
- **serialization:** `{"can_load":false,"can_save":false}`

### Studio."nil" Color

Sets the color of the `nil` keyword in the script editor.

Sets the color of the `nil` keyword in the script editor. This must be set
in Studio Settings > Studio tab.

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor Colors
- **serialization:** `{"can_load":false,"can_save":false}`

### Studio."self" Color

Sets the color of the `self` keyword in the script editor.

Sets the color of the `self` keyword in the script editor. This must be
set in Studio Settings > Studio tab.

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor Colors
- **serialization:** `{"can_load":false,"can_save":false}`

### Studio."TODO" Color

Sets the color of TODO comments in the script editor.

Sets the color of TODO comments in the script editor. This must be set in
Studio Settings > Studio tab.

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor Colors
- **serialization:** `{"can_load":false,"can_save":false}`

### Studio.ActionOnStopSync

Sets the action Studio takes when stopping file sync.

Sets the action Studio takes when stopping file sync. This must be set in
Studio Settings > Studio tab.

- **Type:** `ActionOnStopSync`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Directories
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Active Color

Sets the color of active UI elements in Studio.

Sets the color of active UI elements in Studio. This must be set in Studio
Settings > Studio tab.

- **Type:** `Color3`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Tools
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Active Hover Over Color

Sets the color of active UI elements when hovered in Studio.

Sets the color of active UI elements when hovered in Studio. This must be
set in Studio Settings > Studio tab.

- **Type:** `Color3`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Tools
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Always Save Script Changes

If set to true, Roblox Studio will attempt to transfer script changes that
were made during a Play Solo session to the opened place.

If set to true, Roblox Studio will attempt to transfer script changes that
were made during a Play Solo session to the opened place.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** General
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Animate Hover Over

If set to true, the hover selection box that is shown when mousing over
selectable objects in the [`Class.Workspace`](Workspace.md) will flash between
`Hover Over Color` and `Select Color` based on the `Hover Animate Speed`.

If set to true, the hover selection box that is shown when mousing over
selectable objects in the [`Class.Workspace`](Workspace.md) will flash between
`Hover Over Color` and `Select Color` based on the `Hover Animate Speed`.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Tools
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Auto Clean Empty Line

Controls whether trailing whitespace is automatically removed from empty
lines in the script editor.

Controls whether trailing whitespace is automatically removed from empty
lines in the script editor. This must be set in Studio Settings > Studio
tab.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Auto Closing Brackets

Controls whether the script editor automatically inserts a matching
closing bracket.

Controls whether the script editor automatically inserts a matching
closing bracket. This must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Auto Closing Quotes

Controls whether the script editor automatically inserts a matching
closing quote.

Controls whether the script editor automatically inserts a matching
closing quote. This must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Auto Delete Closing Brackets and Quotes

Controls whether deleting an opening bracket or quote also removes its
closing counterpart.

Controls whether deleting an opening bracket or quote also removes its
closing counterpart. This must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Auto Indent Rule

Sets the rule used to determine automatic indentation in the script
editor.

Sets the rule used to determine automatic indentation in the script
editor. This must be set in Studio Settings > Studio tab.

- **Type:** `AutoIndentRule`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Auto-Recovery Enabled

Controls whether Studio automatically saves recovery files at a set
interval.

Controls whether Studio automatically saves recovery files at a set
interval. This must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Auto-Recovery
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Auto-Recovery Interval (Minutes)

Sets the interval in minutes at which Studio saves auto-recovery files.

Sets the interval in minutes at which Studio saves auto-recovery files.
This must be set in Studio Settings > Studio tab.

- **Type:** `int`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Auto-Recovery
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.AutocompleteAcceptanceBehavior

Sets the key used to accept autocomplete suggestions in the script editor.

Sets the key used to accept autocomplete suggestions in the script editor.
This must be set in Studio Settings > Studio tab.

- **Type:** `CompletionAcceptanceBehavior`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Automatically trigger AI Code Completion

Controls whether AI code completion suggestions trigger automatically
while typing.

Controls whether AI code completion suggestions trigger automatically
while typing. This must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.AutoResumeSyncOnPlaceOpen

Controls whether file sync resumes automatically when a place is opened.

Controls whether file sync resumes automatically when a place is opened.
This must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Directories
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.AutoUpdateEnabled

Controls whether Studio updates itself automatically when a new version is
available.

Controls whether Studio updates itself automatically when a new version is
available. This must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Updates
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Background Color

Specifies the background color of Roblox Studio's script editor.

Specifies the background color of Roblox Studio's script editor.

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor Colors
- **serialization:** `{"can_load":false,"can_save":false}`

### Studio.Basic Objects Display Mode

Sets the scrolling mode of the `Advanced Objects` tab in Roblox Studio.

Sets the scrolling mode of the `Advanced Objects` tab in Roblox Studio.

- **Type:** `ListDisplayMode`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** General
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Bool Color

Sets the color of boolean literals in the script editor.

Sets the color of boolean literals in the script editor. This must be set
in Studio Settings > Studio tab.

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor Colors
- **serialization:** `{"can_load":false,"can_save":false}`

### Studio.Bracket Color

Sets the color of brackets in the script editor.

Sets the color of brackets in the script editor. This must be set in
Studio Settings > Studio tab.

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor Colors
- **serialization:** `{"can_load":false,"can_save":false}`

### Studio.Built-in Function Color

Sets the color of built-in functions and keywords in the script editor.

Sets the color of built-in functions and keywords in the script editor.

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor Colors
- **serialization:** `{"can_load":false,"can_save":false}`

### Studio.Camera Mouse Wheel Speed

Sets how many studs the camera will move forward or backwards when using
the mouse wheel.

Sets how many studs the camera will move forward or backwards when using
the mouse wheel.

- **Type:** `float`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Camera
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Camera Pan Speed

Sets the speed of camera panning in Studio.

Sets the speed of camera panning in Studio. This must be set in Studio
Settings > Studio tab.

- **Type:** `float`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Camera
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Camera Shift Speed

Sets the speed in studs/sec that the camera moves while holding down Shift
with the movement keys.

Sets the speed in studs/sec that the camera moves while holding down Shift
with the movement keys.

- **Type:** `float`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Camera
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Camera Speed

Sets the speed in studs/sec that the camera moves when movement keys are
pressed.

Sets the speed in studs/sec that the camera moves when movement keys are
pressed.

- **Type:** `float`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Camera
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Camera Speed Adjust Binding

Sets the mouse button used to adjust the camera speed in Studio.

Sets the mouse button used to adjust the camera speed in Studio. This must
be set in Studio Settings > Studio tab.

- **Type:** `CameraSpeedAdjustBinding`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Camera
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Camera Zoom to Mouse Position

Controls whether the camera zooms toward the mouse cursor position.

Controls whether the camera zooms toward the mouse cursor position. This
must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Camera
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.CameraNavigationModel

Sets the navigation model used for camera movement in Studio.

Sets the navigation model used for camera movement in Studio. This must be
set in Studio Settings > Studio tab.

- **Type:** `CameraNavigationModel`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Camera
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.CameraShiftFactor

Sets the speed multiplier applied to camera movement when Shift is held.

Sets the speed multiplier applied to camera movement when Shift is held.
This must be set in Studio Settings > Studio tab.

- **Type:** `float`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Camera
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.CameraTweenFocus

Controls whether the camera smoothly tweens when refocusing on a selected
object.

Controls whether the camera smoothly tweens when refocusing on a selected
object. This must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Camera
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Clear Output On Start

If set to true, the output will be automatically cleared when game
sessions are switched.

If set to true, the output will be automatically cleared when game
sessions are switched.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Output
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.CommandBarEnterExec

Controls whether pressing Enter immediately executes the command bar
input.

Controls whether pressing Enter immediately executes the command bar
input. This must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.CommandBarFont

Sets the font used in the Studio command bar.

Sets the font used in the Studio command bar. This must be set in Studio
Settings > Studio tab.

- **Type:** `QFont`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.CommandBarLocalState

Controls whether the command bar retains its input state between sessions.

Controls whether the command bar retains its input state between sessions.
This must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Lua Debugger
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Comment Color

Specifies the color of comments in Roblox Studio's script editor.

Specifies the color of comments in Roblox Studio's script editor.

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor Colors
- **serialization:** `{"can_load":false,"can_save":false}`

### Studio.Current Line Highlight Color

Sets the color of the current line highlight in the script editor.

Sets the color of the current line highlight in the script editor. This
must be set in Studio Settings > Studio tab.

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor Colors
- **serialization:** `{"can_load":false,"can_save":false}`

### Studio.Debugger Current Line Color

Sets the color of the current debugger line in the script editor.

Sets the color of the current debugger line in the script editor. This
must be set in Studio Settings > Studio tab.

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor Colors
- **serialization:** `{"can_load":false,"can_save":false}`

### Studio.Debugger Error Line Color

Sets the color of debugger error lines in the script editor.

Sets the color of debugger error lines in the script editor. This must be
set in Studio Settings > Studio tab.

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor Colors
- **serialization:** `{"can_load":false,"can_save":false}`

### Studio.DefaultInstancesDir

Sets the default directory where Studio saves instance files.

Sets the default directory where Studio saves instance files. This must be
set in Studio Settings > Studio tab.

- **Type:** `QDir`
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Directories
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.DefaultScriptSyncFileType

Sets the default file type used when syncing scripts to the file system.

Sets the default file type used when syncing scripts to the file system.
This must be set in Studio Settings > Studio tab.

- **Type:** `DefaultScriptSyncFileType`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Directories
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.DeprecatedObjectsShown

If set to true, deprecated objects will be shown in the Advanced Objects
window, as well as the Object Browser.

If set to true, deprecated objects will be shown in the Advanced Objects
window, as well as the Object Browser.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Browsing
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.DisplayLanguage

Sets the display language used by the Studio interface.

Sets the display language used by the Studio interface. This must be set
in Studio Settings > Studio tab.

- **Type:** `string`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** General
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.DraggerActiveColor

Sets the color of the active dragger handle in Studio.

Sets the color of the active dragger handle in Studio. This must be set in
Studio Settings > Studio tab.

- **Type:** `Color3`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.DraggerLengthFactor

Sets the length scale factor of dragger handles in Studio.

Sets the length scale factor of dragger handles in Studio. This must be
set in Studio Settings > Studio tab.

- **Type:** `float`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.DraggerMajorGridIncrement

Sets the major grid increment used when snapping with the dragger.

Sets the major grid increment used when snapping with the dragger. This
must be set in Studio Settings > Studio tab.

- **Type:** `int`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.DraggerMaxSoftSnaps

Sets the maximum number of soft snap points shown by the dragger.

Sets the maximum number of soft snap points shown by the dragger. This
must be set in Studio Settings > Studio tab.

- **Type:** `int`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.DraggerPassiveColor

Sets the color of inactive dragger handles in Studio.

Sets the color of inactive dragger handles in Studio. This must be set in
Studio Settings > Studio tab.

- **Type:** `Color3`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.DraggerScaleFactor

Sets the scale factor controlling the overall size of dragger handles.

Sets the scale factor controlling the overall size of dragger handles.
This must be set in Studio Settings > Studio tab.

- **Type:** `float`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.DraggerShowAxisTicks

Controls whether tick marks are shown on dragger axis lines.

Controls whether tick marks are shown on dragger axis lines. This must be
set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.DraggerShowHoverRuler

Controls whether a ruler is shown when hovering near the dragger.

Controls whether a ruler is shown when hovering near the dragger. This
must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.DraggerShowMeasurement

Controls whether distance measurements are shown while dragging.

Controls whether distance measurements are shown while dragging. This must
be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.DraggerShowNegativeAxes

Controls whether negative axis handles are shown on the dragger.

Controls whether negative axis handles are shown on the dragger. This must
be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.DraggerShowPlanes

Controls whether planar translation handles are shown on the dragger.

Controls whether planar translation handles are shown on the dragger. This
must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.DraggerShowTargetSnap

Controls whether the target snap indicator is shown on the dragger.

Controls whether the target snap indicator is shown on the dragger. This
must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.DraggerShowTrackball

Controls whether the trackball handle is shown on the rotation dragger.

Controls whether the trackball handle is shown on the rotation dragger.
This must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.DraggerShowWhileDragging

Controls whether dragger handles remain visible while actively dragging.

Controls whether dragger handles remain visible while actively dragging.
This must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.DraggerSoftSnapMarginFactor

Sets the margin factor used to determine proximity for soft snapping.

Sets the margin factor used to determine proximity for soft snapping. This
must be set in Studio Settings > Studio tab.

- **Type:** `float`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.DraggerSummonMarginFactor

Sets the margin factor used to summon the dragger near a surface.

Sets the margin factor used to summon the dragger near a surface. This
must be set in Studio Settings > Studio tab.

- **Type:** `float`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.DraggerTiltRotateDuration

Sets the duration in seconds of the tilt rotation animation in the
dragger.

Sets the duration in seconds of the tilt rotation animation in the
dragger. This must be set in Studio Settings > Studio tab.

- **Type:** `float`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Enable Autocomplete

When set to true, the script editor and command bar will show an
autocomplete menu while writing.

When set to true, the script editor and command bar will show an
autocomplete menu while writing.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Enable Autocomplete Doc View

Controls whether documentation is shown alongside autocomplete
suggestions.

Controls whether documentation is shown alongside autocomplete
suggestions. This must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Enable CoreScript Debugger

Controls whether the CoreScript debugger is available in Studio.

Controls whether the CoreScript debugger is available in Studio. This must
be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Advanced
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Enable Http Sandboxing

Controls whether HTTP requests from plugins are sandboxed.

Controls whether HTTP requests from plugins are sandboxed. This must be
set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Advanced
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Enable Internal Beta Features

Controls whether internal beta features are accessible in Studio.

Controls whether internal beta features are accessible in Studio. This
must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Advanced
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Enable Internal Features

Controls whether internal developer features are accessible in Studio.

Controls whether internal developer features are accessible in Studio.
This must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Advanced
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Enable Script Analysis

Controls whether the script editor performs real-time Luau script
analysis.

Controls whether the script editor performs real-time Luau script
analysis. This must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Enable Scrollbar Markers

Controls whether error and warning markers are shown on the script editor
scrollbar.

Controls whether error and warning markers are shown on the script editor
scrollbar. This must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Enable Signature Help

Controls whether function signature help popups are shown while typing.

Controls whether function signature help popups are shown while typing.
This must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Enable Signature Help Doc View

Controls whether documentation is shown alongside signature help popups.

Controls whether documentation is shown alongside signature help popups.
This must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Enable Temporary Tabs

Controls whether opening a script creates a temporary tab that is replaced
on the next open.

Controls whether opening a script creates a temporary tab that is replaced
on the next open. This must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Enable Temporary Tabs In Explorer

Controls whether clicking a script in the Explorer opens it in a temporary
tab.

Controls whether clicking a script in the Explorer opens it in a temporary
tab. This must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Enable Type Hover

Controls whether hovering over an identifier shows its inferred type.

Controls whether hovering over an identifier shows its inferred type. This
must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.EnableCodeAssist

Controls whether AI-powered code assist features are enabled in the script
editor.

Controls whether AI-powered code assist features are enabled in the script
editor. This must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.EnableFindOnType

Controls whether the Find bar activates when typing in the script editor.

Controls whether the Find bar activates when typing in the script editor.
This must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.EnableIndentationRulers

Controls whether indentation ruler lines are shown in the script editor.

Controls whether indentation ruler lines are shown in the script editor.
This must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.EnableSelectionTooltips

Controls whether tooltips are shown when hovering over selected objects.

Controls whether tooltips are shown when hovering over selected objects.
This must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.EnableStudioStreaming

Controls whether Studio streaming mode is enabled.

Controls whether Studio streaming mode is enabled. This must be set in
Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Streaming
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Error Color

Specifies the color of the wavy underline shown when malformed code is
detected in the script editor.

Specifies the color of the wavy underline shown when malformed code is
detected in the script editor.

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor Colors
- **serialization:** `{"can_load":false,"can_save":false}`

### Studio.ExternalEditorMode

Sets the mode used when opening scripts in an external editor.

Sets the mode used when opening scripts in an external editor. This must
be set in Studio Settings > Studio tab.

- **Type:** `ExternalEditorMode`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Directories
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.ExternalEditorSelection

Sets which external editor Studio opens scripts with.

Sets which external editor Studio opens scripts with. This must be set in
Studio Settings > Studio tab.

- **Type:** `QDir`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Directories
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Find Selection Background Color

Sets the highlight color of matches in the script editor's Find Selection
operation (Ctrl+F).

Sets the highlight color of matches in the script editor's Find Selection
operation (Ctrl+F).

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor Colors
- **serialization:** `{"can_load":false,"can_save":false}`

### Studio.Font

Specifies the font used in the script editor.

Specifies the font used in the script editor.

- **Type:** `QFont`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Format On Paste

Controls whether pasted code is automatically formatted in the script
editor.

Controls whether pasted code is automatically formatted in the script
editor. This must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Format On Type

Controls whether code is automatically formatted as you type in the script
editor.

Controls whether code is automatically formatted as you type in the script
editor. This must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Function Name Color

Sets the color of function names in the script editor.

Sets the color of function names in the script editor. This must be set in
Studio Settings > Studio tab.

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor Colors
- **serialization:** `{"can_load":false,"can_save":false}`

### Studio.Highlight Current Line

Controls whether the current line is highlighted in the script editor.

Controls whether the current line is highlighted in the script editor.
This must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Highlight Occurances

Controls whether other occurrences of the word under the cursor are
highlighted.

Controls whether other occurrences of the word under the cursor are
highlighted. This must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.HintColor

Sets the color of hint diagnostics in the script editor.

Sets the color of hint diagnostics in the script editor. This must be set
in Studio Settings > Studio tab.

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor Colors
- **serialization:** `{"can_load":false,"can_save":false}`

### Studio.Hover Animate Speed

Specifies how frequently the hover animation flashes when the mouse is
hovering over a selectable object in the [`Class.Workspace`](Workspace.md).

Specifies how frequently the hover animation flashes when the mouse is
hovering over a selectable object in the [`Class.Workspace`](Workspace.md).

- **Type:** `HoverAnimateSpeed`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Tools
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Hover Box Thickness

Sets the thickness of the selection box shown when hovering over objects.

Sets the thickness of the selection box shown when hovering over objects.
This must be set in Studio Settings > Studio tab.

- **Type:** `float`
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Tools
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Hover Line Thickness

Sets the line thickness of the hover selection box.

Sets the line thickness of the hover selection box. This must be set in
Studio Settings > Studio tab.

- **Type:** `int`
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Tools
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Hover Over Color

Specifies the color that the hover selection box uses.

Specifies the color that the hover selection box uses.

- **Type:** `Color3`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Tools
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.IconOverrideDir

Sets the directory Studio uses to load icon overrides.

Sets the directory Studio uses to load icon overrides. This must be set in
Studio Settings > Studio tab.

- **Type:** `QDir`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Directories
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Indent Using Spaces

Controls whether the script editor uses spaces instead of tabs for
indentation.

Controls whether the script editor uses spaces instead of tabs for
indentation. This must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.IndentationRulerColor

Sets the color of indentation rulers in the script editor.

Sets the color of indentation rulers in the script editor. This must be
set in Studio Settings > Studio tab.

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor Colors
- **serialization:** `{"can_load":false,"can_save":false}`

### Studio.InformationColor

Sets the color of information diagnostics in the script editor.

Sets the color of information diagnostics in the script editor. This must
be set in Studio Settings > Studio tab.

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor Colors
- **serialization:** `{"can_load":false,"can_save":false}`

### Studio.Keyword Color

Sets the text color of built-in Luau keywords.

Sets the text color of built-in Luau keywords.

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor Colors
- **serialization:** `{"can_load":false,"can_save":false}`

### Studio.LargeFileLineCountThreshold

Sets the line count at which a script is treated as a large file by the
script editor.

Sets the line count at which a script is treated as a large file by the
script editor. This must be set in Studio Settings > Studio tab.

- **Type:** `int`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.LargeFileThreshold

Sets the byte size at which a script is treated as a large file by the
script editor.

Sets the byte size at which a script is treated as a large file by the
script editor. This must be set in Studio Settings > Studio tab.

- **Type:** `int`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Line Thickness

Sets the thickness of the [`Class.Model.PrimaryPart`](Model.md) selection adornee.
This value is constrained between 0 and 0.05.

Sets the thickness of the [`Class.Model.PrimaryPart`](Model.md) selection adornee.
This value is constrained between 0 and 0.05.

- **Type:** `float`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Primary Part
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.LoadAllBuiltinPluginsInRunModes

Controls whether all built-in plugins are loaded when using run modes.

Controls whether all built-in plugins are loaded when using run modes.
This must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.LoadInternalPlugins

Controls whether internal Roblox plugins are loaded in Studio.

Controls whether internal Roblox plugins are loaded in Studio. This must
be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.LoadUserPluginsInRunModes

Controls whether user-installed plugins are loaded when using run modes.

Controls whether user-installed plugins are loaded when using run modes.
This must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.LocalAssetsFolder

Sets the local folder Studio uses for local asset storage.

Sets the local folder Studio uses for local asset storage. This must be
set in Studio Settings > Studio tab.

- **Type:** `QDir`
- **security:** `{"read":"None","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Directories
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.LuaDebuggerEnabled

Specifies whether or not the Lua Debugger feature is enabled.

Specifies whether or not the Lua Debugger feature is enabled.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Lua Debugger
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.LuaDebuggerEnabledAtStartup

Controls whether the Lua debugger is enabled when Studio starts.

Controls whether the Lua debugger is enabled when Studio starts. This must
be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **Tags:** Hidden, ReadOnly, NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Lua Debugger
- **serialization:** `{"can_load":false,"can_save":false}`

### Studio.Luau Keyword Color

Sets the color of Luau-specific keywords in the script editor.

Sets the color of Luau-specific keywords in the script editor. This must
be set in Studio Settings > Studio tab.

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor Colors
- **serialization:** `{"can_load":false,"can_save":false}`

### Studio.Main Volume

Sets the main audio playback volume in Studio.

Sets the main audio playback volume in Studio. This must be set in Studio
Settings > Studio tab.

- **Type:** `float`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Audio
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Matching Word Background Color

Sets the highlight color of double-clicked variables in the script editor.

Sets the highlight color of double-clicked variables in the script editor.

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor Colors
- **serialization:** `{"can_load":false,"can_save":false}`

### Studio.MaxFindReplaceAllResults

Sets the maximum number of results returned by the Find All operation.

Sets the maximum number of results returned by the Find All operation.
This must be set in Studio Settings > Studio tab.

- **Type:** `int`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Maximum Output Lines

The maximum number of lines that can be displayed in the output.

The maximum number of lines that can be displayed in the output.

- **Type:** `int`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Output
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Menu Item Background Color

Sets the background color of menu items in Studio.

Sets the background color of menu items in Studio. This must be set in
Studio Settings > Studio tab.

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor Colors
- **serialization:** `{"can_load":false,"can_save":false}`

### Studio.Method Color

Sets the color of method names in the script editor.

Sets the color of method names in the script editor. This must be set in
Studio Settings > Studio tab.

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor Colors
- **serialization:** `{"can_load":false,"can_save":false}`

### Studio.Number Color

Specifies the color of numbers in Roblox Studio's script editor.

Specifies the color of numbers in Roblox Studio's script editor.

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor Colors
- **serialization:** `{"can_load":false,"can_save":false}`

### Studio.Only Play Audio from Window in Focus

If set to true, audio being played will only be heard if the game window
is being focused on.

If set to true, audio being played will only be heard if the game window
is being focused on.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Audio
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Operator Color

Sets the text color of operator characters in the script editor.

Sets the text color of operator characters in the script editor.

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor Colors
- **serialization:** `{"can_load":false,"can_save":false}`

### Studio.Output Font

Specifies the font used by the output.

Specifies the font used by the output.

- **Type:** `QFont`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Output
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Output Layout Mode

Sets the layout mode of the output.

Sets the layout mode of the output.

- **Type:** `OutputLayoutMode`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Output
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.PermissionLevelShown

Sets the highest permission level that APIs have to have in order to be
shown in the Object Browser. See [`Enum.PermissionLevelShown`](../enums/PermissionLevelShown.md) for more
info.

Sets the highest permission level that APIs have to have in order to be
shown in the Object Browser. See [`Enum.PermissionLevelShown`](../enums/PermissionLevelShown.md) for more
info.

- **Type:** `PermissionLevelShown`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Browsing
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Physical Draggers Select Scope By Default

Controls whether physical draggers default to selecting within the current
scope.

Controls whether physical draggers default to selecting within the current
scope. This must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Tools
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Pivot Snap To Geometry Color

Sets the color of the pivot snap-to-geometry indicator in Studio.

Sets the color of the pivot snap-to-geometry indicator in Studio. This
must be set in Studio Settings > Studio tab.

- **Type:** `Color3`
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Tools
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.PluginDebuggingEnabled

Controls whether plugin script debugging is enabled in Studio.

Controls whether plugin script debugging is enabled in Studio. This must
be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Lua Debugger
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.PluginsDir

The directory where local plugins are stored.

The directory where local plugins are stored.

- **Type:** `QDir`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Directories
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.PreferredTextSize

Sets the preferred font size in the script editor.

Sets the preferred font size in the script editor. This must be set in
Studio Settings > Studio tab.

- **Type:** `PreferredTextSize`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** General
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Primary Text Color

Sets the primary text color in Studio.

Sets the primary text color in Studio. This must be set in Studio
Settings > Studio tab.

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor Colors
- **serialization:** `{"can_load":false,"can_save":false}`

### Studio.Property Color

Sets the color of property names in the script editor.

Sets the color of property names in the script editor. This must be set in
Studio Settings > Studio tab.

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor Colors
- **serialization:** `{"can_load":false,"can_save":false}`

### Studio.ReloadBuiltinPluginsOnChange

Controls whether built-in plugins are automatically reloaded when their
files change.

Controls whether built-in plugins are automatically reloaded when their
files change. This must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Directories
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.ReloadLocalPluginsOnChange

Controls whether local plugins are automatically reloaded when their files
change.

Controls whether local plugins are automatically reloaded when their files
change. This must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Directories
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Respect Studio shortcuts when game has focus

When set to true, Roblox Studio shortcuts will take priority over inputs
being captured in the game window.

When set to true, Roblox Studio shortcuts will take priority over inputs
being captured in the game window.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Advanced
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Ruler Color

Sets the color of the column ruler in the script editor.

Sets the color of the column ruler in the script editor. This must be set
in Studio Settings > Studio tab.

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor Colors
- **serialization:** `{"can_load":false,"can_save":false}`

### Studio.Rulers

Sets the column positions at which vertical ruler lines are drawn in the
script editor.

Sets the column positions at which vertical ruler lines are drawn in the
script editor. This must be set in Studio Settings > Studio tab.

- **Type:** `string`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.RuntimeUndoBehavior

Sets how Studio handles undo operations during runtime playback.

Sets how Studio handles undo operations during runtime playback. This must
be set in Studio Settings > Studio tab.

- **Type:** `RuntimeUndoBehavior`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Undo
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Script Editor Color Preset

Sets the color preset applied to the script editor.

Sets the color preset applied to the script editor. This must be set in
Studio Settings > Studio tab.

- **Type:** `StudioScriptEditorColorPresets`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor Colors
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Script Editor Scrollbar Background Color

Sets the background color of the script editor scrollbar in Studio.

Sets the background color of the script editor scrollbar in Studio. This
must be set in Studio Settings > Studio tab.

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor Colors
- **serialization:** `{"can_load":false,"can_save":false}`

### Studio.Script Editor Scrollbar Handle Color

Sets the handle color of the script editor scrollbar in Studio.

Sets the handle color of the script editor scrollbar in Studio. This must
be set in Studio Settings > Studio tab.

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor Colors
- **serialization:** `{"can_load":false,"can_save":false}`

### Studio.ScriptTimeoutLength

The time (in seconds) a script can wait to be resumed before timing out.

The time (in seconds) a script can wait to be resumed before timing out.

- **Type:** `int`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Lua Debugger
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Scroll Past Last Line

Controls whether the script editor allows scrolling below the last line.

Controls whether the script editor allows scrolling below the last line.
This must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Secondary Text Color

Sets the secondary text color in Studio.

Sets the secondary text color in Studio. This must be set in Studio
Settings > Studio tab.

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor Colors
- **serialization:** `{"can_load":false,"can_save":false}`

### Studio.Select Color

The color of the selection box used with object selections in the
[`Class.Workspace`](Workspace.md).

The color of the selection box used with object selections in the
[`Class.Workspace`](Workspace.md)

- **Type:** `Color3`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Tools
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Select/Hover Color

Sets the color of the [`Class.Model.PrimaryPart`](Model.md) selection box.

Sets the color of the [`Class.Model.PrimaryPart`](Model.md) selection box.

- **Type:** `Color3`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Primary Part
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Selected Menu Item Background Color

Sets the background color of selected menu items in Studio.

Sets the background color of selected menu items in Studio. This must be
set in Studio Settings > Studio tab.

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor Colors
- **serialization:** `{"can_load":false,"can_save":false}`

### Studio.Selected Text Color

Sets the color of selected text in Studio.

Sets the color of selected text in Studio. This must be set in Studio
Settings > Studio tab.

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor Colors
- **serialization:** `{"can_load":false,"can_save":false}`

### Studio.Selection Background Color

Sets the background color of selected text in the script editor.

Sets the background color of selected text in the script editor.

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor Colors
- **serialization:** `{"can_load":false,"can_save":false}`

### Studio.Selection Box Thickness

Sets the thickness of the selection box around selected objects.

Sets the thickness of the selection box around selected objects. This must
be set in Studio Settings > Studio tab.

- **Type:** `float`
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Tools
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Selection Color

Sets the text color of selected text in the script editor.

Sets the text color of selected text in the script editor.

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor Colors
- **serialization:** `{"can_load":false,"can_save":false}`

### Studio.Selection Line Thickness

Sets the line thickness of the selection box around selected objects.

Sets the line thickness of the selection box around selected objects. This
must be set in Studio Settings > Studio tab.

- **Type:** `int`
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Tools
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Set Pivot of Imported Parts

Sets whether the pivot point is repositioned when parts are imported.

Sets whether the pivot point is repositioned when parts are imported. This
must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Advanced
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Show Core GUI in Explorer while Playing

If set to true, the [`Class.CoreGui`](CoreGui.md) will be visible in the Explorer while
the game is running.

If set to true, the [`Class.CoreGui`](CoreGui.md) will be visible in the Explorer while
the game is running.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Explorer
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Show Diagnostics Bar

If set to true, basic diagnostic information is shown in the bottom right.

If set to true, basic diagnostic information is shown in the bottom right.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Advanced
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Show FileSyncService

Controls whether FileSyncService is shown in the Explorer panel.

Controls whether FileSyncService is shown in the Explorer panel. This must
be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Explorer
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Show Hidden Objects in Explorer

Controls whether hidden objects are visible in the Explorer panel.

Controls whether hidden objects are visible in the Explorer panel. This
must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Explorer
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Show Hover Over

If set to true, hovering over an object in the [`Class.Workspace`](Workspace.md) will show
a selection box.

If set to true, hovering over an object in the [`Class.Workspace`](Workspace.md) will show
a selection box.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Tools
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Show Light Guides

Controls whether light guide visualizations are shown in the viewport.

Controls whether light guide visualizations are shown in the viewport.
This must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Visualization
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Show Navigation Labels

Controls whether navigation mesh region labels are shown in the viewport.

Controls whether navigation mesh region labels are shown in the viewport.
This must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Visualization
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Show Navigation Mesh

When set to true, the navigation mesh used by the
[`Class.PathfindingService`](PathfindingService.md) will be visualized.

When set to true, the navigation mesh used by the
[`Class.PathfindingService`](PathfindingService.md) will be visualized.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Visualization
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Show Pathfinding Links

Controls whether PathfindingLink visualizations are shown in the viewport.

Controls whether PathfindingLink visualizations are shown in the viewport.
This must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Visualization
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Show Plugin GUI Service in Explorer

When set to true, the [`Class.PluginGuiService`](PluginGuiService.md) will be shown in Roblox
Studio's explorer.

When set to true, the [`Class.PluginGuiService`](PluginGuiService.md) will be shown in Roblox
Studio's explorer.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Explorer
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Show plus button on hover in Explorer

Controls whether a plus button appears when hovering over items in the
Explorer.

Controls whether a plus button appears when hovering over items in the
Explorer. This must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Explorer
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Show Singly Selected Attachment Parent Frame

Controls whether the parent part frame is shown when a single attachment
is selected.

Controls whether the parent part frame is shown when a single attachment
is selected. This must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Visualization
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Show Whitespace

Controls whether whitespace characters are shown as visible glyphs in the
script editor.

Controls whether whitespace characters are shown as visible glyphs in the
script editor. This must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.ShowCorePackagesInExplorer

Controls whether core packages are shown in the Explorer panel.

Controls whether core packages are shown in the Explorer panel. This must
be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Explorer
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Skip Closing Brackets and Quotes

Controls whether the cursor skips over a typed closing bracket or quote if
one already exists.

Controls whether the cursor skips over a typed closing bracket or quote if
one already exists. This must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.String Color

Specifies the color of strings in the script editor.

Specifies the color of strings in the script editor.

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor Colors
- **serialization:** `{"can_load":false,"can_save":false}`

### Studio.Tab Width

Specifies how many spaces are used to represent a tab in the script
editor.

Specifies how many spaces are used to represent a tab in the script
editor.

- **Type:** `int`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Text Color

Specifies the color of normal text in the script editor.

Specifies the color of normal text in the script editor.

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor Colors
- **serialization:** `{"can_load":false,"can_save":false}`

### Studio.Text Wrapping

If set to true, text in the script editor will be wrapped.

If set to true, text in the script editor will be wrapped.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Theme

Used to get/set current [`theme`](StudioTheme.md) used by Studio.

The Theme property is used to get/set the current [`Class.StudioTheme`](StudioTheme.md) used
by [`Class.Studio`](Studio.md).

This is intended for use within [`Plugins`](Plugin.md), but will also
execute in the Command Line. You can access the function via:

```lua
settings().Studio.Theme
```

For instance, if you would like to print the current Studio theme:

```lua
print("The current Studio theme is:", settings().Studio.Theme)
```

- **Type:** `StudioTheme`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** General
- **serialization:** `{"can_load":false,"can_save":false}`

### Studio.TypeColor

Sets the color of type annotations in the script editor.

Sets the color of type annotations in the script editor. This must be set
in Studio Settings > Studio tab.

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor Colors
- **serialization:** `{"can_load":false,"can_save":false}`

### Studio.UI Theme

Specifies the color scheme of Roblox Studio.

Specifies the color scheme of Roblox Studio.

- **Type:** `UITheme`
- **Tags:** Hidden, ReadOnly, NotReplicated, Deprecated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** General
- **serialization:** `{"can_load":false,"can_save":true}`

### Studio.Use Bounding Box Move Handles

Controls whether move handles are placed at the bounding box edges instead
of the pivot.

Controls whether move handles are placed at the bounding box edges instead
of the pivot. This must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Tools
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.UseDefaultExternalEditor

Controls whether Studio uses the system's default application to open
scripts externally.

Controls whether Studio uses the system's default application to open
scripts externally. This must be set in Studio Settings > Studio tab.

- **Type:** `boolean`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Directories
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.VAxisColor

Sets the color of the V axis handle in Studio's draggers.

Sets the color of the V axis handle in Studio's draggers. This must be set
in Studio Settings > Studio tab.

- **Type:** `Color3`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.Warning Color

Specifies the color of the wavy underline shown when the script analyzer
picks up a problem that should be addressed in the script editor.

Specifies the color of the wavy underline shown when the script analyzer
picks up a problem that should be addressed in the script editor.

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor Colors
- **serialization:** `{"can_load":false,"can_save":false}`

### Studio.Whitespace Color

Sets the color of visible whitespace characters in the script editor.

Sets the color of visible whitespace characters in the script editor. This
must be set in Studio Settings > Studio tab.

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Script Editor Colors
- **serialization:** `{"can_load":false,"can_save":false}`

### Studio.XAxisColor

Sets the color of the X axis handle in Studio's draggers.

Sets the color of the X axis handle in Studio's draggers. This must be set
in Studio Settings > Studio tab.

- **Type:** `Color3`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.YAxisColor

Sets the color of the Y axis handle in Studio's draggers.

Sets the color of the Y axis handle in Studio's draggers. This must be set
in Studio Settings > Studio tab.

- **Type:** `Color3`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### Studio.ZAxisColor

Sets the color of the Z axis handle in Studio's draggers.

Sets the color of the Z axis handle in Studio's draggers. This must be set
in Studio Settings > Studio tab.

- **Type:** `Color3`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

## Methods

### Studio:GetAvailableThemes

Returns a list of [`themes`](StudioTheme.md) available in Studio.

The **GetAvailableThemes()** function returns a list of
[`StudioThemes`](StudioTheme.md) available in [`Class.Studio`](Studio.md). You can
access the function via:

- **Code samples:** getavailablethemes, Studio-GetAvailableThemes
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `Array` — A list of themes available in Studio.

## Events

### Studio.ThemeChanged

Event called when Studio's [`theme`](StudioTheme.md) changes.

The **ThemeChanged** event fires when Studio's [`Theme`](Studio.md)
changes. The best use of this event is to get the colors from the theme
that changed and update your plugin's UI accordingly.

- **security:** PluginSecurity
