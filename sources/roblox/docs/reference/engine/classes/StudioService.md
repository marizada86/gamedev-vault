---
title: "StudioService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/StudioService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/StudioService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/StudioService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f7e9a5ad6bd697851650fe11cda310cbfe105b6ad02acec1e2107a618260da2a
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# StudioService

Provides access to configuration of Roblox Studio and allows importing files
from the user's file system.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated

## Description

**StudioService** provides access to configuration of Roblox Studio, allows
importing files from the user's file system, and other miscellaneous
information. It is intended to be used by [`Plugins`](Plugin.md) in order to
provide a consistent user experience.

- Plugins that allow the user to move objects may find
  [`GridSize`](StudioService.md),
  [`RotateIncrement`](StudioService.md) and
  [`UseLocalSpace`](StudioService.md) useful.
- Plugins that require the user to import files should use
  [`PromptImportFileAsync`](StudioService.md) or
  [`PromptImportFilesAsync`](StudioService.md) in
  order to receive [`Class.File`](File.md) objects.
- Plugins that display icons of Instance classes can use
  [`GetClassIcon`](StudioService.md).
- Plugins that care about which script is currently being edited (if any) can
  read this from [`ActiveScript`](StudioService.md).

## Properties

### StudioService.ActiveScript

Reflects the [`Class.LuaSourceContainer`](LuaSourceContainer.md) currently being edited (if any).

**ActiveScript** refers to the [`Class.LuaSourceContainer`](LuaSourceContainer.md) currently being
edited by the user. If the user is not editing a script, this will be
`nil`. Below is an example that shows how you can use this property to
measure for how long a script was active.

- **Type:** `Instance`
- **Tags:** ReadOnly, NotReplicated
- **Code samples:** StudioService-ActiveScript
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":false,"can_save":false}`

### StudioService.DraggerSolveConstraints

Reflects whether Studio's draggers solve constraints while moving objects.

Reflects whether Studio's move, scale, and rotate draggers solve
constraints while dragging, so that manipulating one part of a constrained
mechanism moves the connected parts according to their constraints. This
property is read-only and defaults to `false`. Plugins that implement
their own dragging tools can read it to match the user's current dragger
behavior.

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### StudioService.DrawConstraintsOnTop

Deprecated property that previously controlled whether constraints were
drawn on top of other objects in the viewport.

This property is deprecated and no longer has any effect: constraints can
no longer be drawn "on top" of other objects in the 3D viewport.

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated, Deprecated
- **Deprecated:** This property is deprecated; constraints can no longer be drawn "on top"
of other objects.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### StudioService.GridSize

Determines the distance in studs by which Studio's drag and move tools
move objects each tick.

**GridSize** determines the distance in studs by which Studio's drag and
move tools move objects each tick. This is set in the user's toolbar's
**Model** tab.

- **Type:** `float`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### StudioService.RotateIncrement

Determines the degrees by which Studio's rotation tool will rotate
selected objects each tick.

**RotateIncrement** determines the angle in degrees by which Studio's
rotation tool will rotate selected objects each tick. This is set in the
user's toolbar's **Model** tab.

- **Type:** `float`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### StudioService.Secrets

A JSON string storing the local secrets for the current experience, used
by Studio to support HttpService:GetSecret().

**Secrets** stores the [local secrets](../../../cloud-services/secrets.md)
configured for the current experience. This property is not accessible to
creators; secrets are consumed at runtime through
`HttpService:GetSecret()`.

- **Type:** `string`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### StudioService.ShowConstraintDetails

Reflects whether constraint details are drawn in the 3D viewport.

Reflects whether Studio draws constraint details in the 3D viewport,
mirroring the **Constraint Details** toggle in the toolbar's **Model**
tab. When enabled, constraints such as
[`WeldConstraints`](WeldConstraint.md) and
[`NoCollisionConstraints`](NoCollisionConstraint.md) are drawn and become
selectable in the viewport. This property is read-only and defaults to
`false`.

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### StudioService.ShowWeldDetails

Reflects whether weld details are drawn in the 3D viewport.

Reflects whether Studio draws weld details in the 3D viewport. When
enabled, [`WeldConstraints`](WeldConstraint.md) between parts are
visualized. This property is read-only and defaults to `false`.

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### StudioService.StudioLocaleId

The locale currently in-use by Studio, e.g. `en_US`.

The **StudioLocaleId** property contains the locale currently in-use by
Studio, e.g. `en_US`. It is useful when localizing plugins.

Below is a trivial example of localization based on the value returned by
this function.

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **Code samples:** StudioService-StudioLocaleId
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":false,"can_save":false}`

### StudioService.UseLocalSpace

Determines whether Studio tools will use local space of an object or
global space.

**UseLocalSpace** determines whether the Studio movement/rotation tools
will manipulate a part's [`CFrame`](BasePart.md) using the local
space of an object or global space. By default, this setting is toggled
with <kbd>Ctrl</kbd><kbd>L</kbd> or <kbd>⌘</kbd><kbd>L</kbd>. Plugins can
read from this property if they implement their own object movement tools.

- **Type:** `boolean`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":false}`

## Methods

### StudioService:GetClassIcon

Provides a dictionary that allows the display of a class' Explorer window
icon.

**GetClassIcon** provides a dictionary that allows the display of a class'
Explorer window icon, e.g. calling this function with "Part" returns
property values that display the part icon from the Explorer window.

Below is a literal table representation of the value returned when this
function is called with `"Part"`.

```
{
	Image = "rbxasset://textures/ClassImages.png",
	ImageRectOffset = Vector2.new(16, 0),
	ImageRectSize = Vector2.new(16, 16)
}
```

The utility function below may prove useful when displaying class icons:

```lua
local StudioService = game:GetService("StudioService")
local imageLabel = script.Parent
local function displayClassIcon(image, className)
	for k, v in StudioService:GetClassIcon(className) do
		image[k] = v -- Set property
	end
end
displayClassIcon(imageLabel, "Part")
```

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `className` (`string`) — The name of the Roblox class to retrieve the Explorer window icon for.

**Returns**

- `Dictionary` — A dictionary containing `Image`, `ImageRectOffset`, and `ImageRectSize` fields that can be applied to an [`Class.ImageLabel`](ImageLabel.md) to display the class icon.

### StudioService:GetUserId

Returns the Studio user's userId if they're logged in, otherwise
returns 0.

Returns the Studio user's userId if they're logged in, otherwise
returns 0.

- **Code samples:** studioservice-getuserid
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `int64` — The UserId of the logged-in Studio user, or 0 if the user is not logged in.

### StudioService:PromptImportFile

Prompts the current Studio user to select one file to add as a
[`Class.File`](File.md).

This function prompts the current Studio user to select one file, which
will then be loaded as a [`Class.File`](File.md).

See also:

- [`Class.StudioService:PromptImportFiles()`](StudioService.md), the same function but for
  loading a list of files instead of a single file

- **Tags:** Yields, Deprecated
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `fileTypeFilter` (`Array`, default `{}`) — A list of file types that the user is allowed to select. File types are formatted without a period. For example, {"jpg", "png"} would allow only a JPG or PNG file to be selected. If no filter is provided, the filter is `nil` and allows the user to select any file type.

**Returns**

- `Instance` — The imported [`Class.File`](File.md). Returns `nil` if no files were selected, or if the selected file was too large (FileSize greater than 100 megabytes).

### StudioService:PromptImportFileAsync

Prompts the current Studio user to select one file to add as a
[`Class.File`](File.md).

This function prompts the current Studio user to select one file, which
will then be loaded as a [`Class.File`](File.md).

See also:

- [`Class.StudioService:PromptImportFilesAsync()`](StudioService.md), the same function but
  for loading a list of files instead of a single file

- **Tags:** Yields
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `fileTypeFilter` (`Array`, default `{}`) — A list of file types that the user is allowed to select. File types are formatted without a period. For example, {"jpg", "png"} would allow only a JPG or PNG file to be selected. If no filter is provided, the filter is `nil` and allows the user to select any file type.

**Returns**

- `Instance` — The imported [`Class.File`](File.md). Returns `nil` if no files were selected, or if the selected file was too large (FileSize greater than 100 megabytes).

### StudioService:PromptImportFiles

Prompts the current Studio user to select files to add as
[`Files`](File.md).

This function prompts the current Studio user to select one or more files,
which will then be loaded as [`Files`](File.md).

Throws an error if the fileTypeFilter was an empty list.

See also:

- [`Class.StudioService:PromptImportFilesAsync()`](StudioService.md), the same function but
  for loading a list of files instead of a single file

- **Tags:** Yields, Deprecated
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `fileTypeFilter` (`Array`, default `{}`) — A list of file types that the user is allowed to select. File types are formatted without a period. For example, {"jpg", "png"} would allow only JPG and PNG files to be selected. If no filter is provided, the filter is `nil` and allows the user to select any file type.

**Returns**

- `Instances` — The imported [`Files`](File.md). Returns an empty list if no files were selected. Returns `nil` if the user selected one or more files that were too large (FileSize greater than 100 megabytes).

### StudioService:PromptImportFilesAsync

Prompts the current Studio user to select files to add as
[`Files`](File.md).

This function prompts the current Studio user to select one or more files,
which will then be loaded as [`Files`](File.md).

Throws an error if the fileTypeFilter was an empty list.

See also:

- [`Class.StudioService:PromptImportFileAsync()`](StudioService.md), the same function but for
  loading a single file instead of a list of files

- **Tags:** Yields
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `fileTypeFilter` (`Array`, default `{}`) — A list of file types that the user is allowed to select. File types are formatted without a period. For example, {"jpg", "png"} would allow only JPG and PNG files to be selected. If no filter is provided, the filter is `nil` and allows the user to select any file type.

**Returns**

- `Instances` — The imported [`Files`](File.md). Returns an empty list if no files were selected. Returns `nil` if the user selected one or more files that were too large (FileSize greater than 100 megabytes).
