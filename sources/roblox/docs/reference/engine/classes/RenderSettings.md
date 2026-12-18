---
title: "RenderSettings"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/RenderSettings.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/RenderSettings.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/RenderSettings
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8de06beddb9c448dba03d2edeea1d2bcc86f4517e53437b190382c0c87f434ae
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# RenderSettings

A singleton settings class that exposes rendering configuration for graphics
quality, framerate management, and debug visualization in Roblox Studio.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated, NotBrowsable

## Description

`RenderSettings` is a singleton class which lets developers debug components
of Roblox's graphics engine. It can be found in Roblox Studio's settings under
the **Rendering** tab.

## Properties

### RenderSettings.AutoFRMLevel

Sets the starting quality level of the framerate manager.

Sets the starting quality level of the framerate manager when
[`EnableFRM`](RenderSettings.md) is set to `true`.

- **Type:** `int`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Debug
- **serialization:** `{"can_load":true,"can_save":true}`

### RenderSettings.EagerBulkExecution

Whether all scene updates will be given an unlimited budget, regardless of
how computationally expensive it may be.

When set to `true`, all scene updates will be given an unlimited budget,
regardless of how computationally expensive it may be. This ensures each
frame will look as it should, at the cost of a more unstable frame rate.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Performance
- **serialization:** `{"can_load":true,"can_save":true}`

### RenderSettings.EditQualityLevel

Sets the graphics quality level in Roblox Studio.

Sets the graphics quality level in Roblox Studio when
[`EnableFRM`](RenderSettings.md) is set to `false`.

- **Type:** `QualityLevel`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Performance
- **serialization:** `{"can_load":true,"can_save":true}`

### RenderSettings.Enable VR Mode

Toggles whether virtual reality (VR) mode is enabled.

When set to `true`, virtual reality (VR) mode is enabled. This property
reflects the same underlying setting as
[`Class.UserGameSettings.VREnabled`](UserGameSettings.md), so reading or writing it reads or
writes that shared value. Defaults to `false`.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** General
- **serialization:** `{"can_load":true,"can_save":true}`

### RenderSettings.EnableFRM

Toggles the enabled state of the framerate manager.

When set to `true`, the framerate manager (FRM) dynamically adjusts the
rendering quality level during gameplay to maintain a stable framerate.
When set to `false`, the quality level is fixed at
[`Class.RenderSettings.EditQualityLevel`](RenderSettings.md) and no automatic adjustment
occurs. Defaults to `true`.

The [`AutoFRMLevel`](RenderSettings.md) property reports the
current quality level that the FRM has assigned when this property is
enabled.

- **Type:** `boolean`
- **Tags:** Hidden, NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Debug
- **serialization:** `{"can_load":true,"can_save":false}`

### RenderSettings.ExportMergeByMaterial

Sets whether materials should be generated per part, or per unique
appearance in Roblox's exporter.

Controls how materials are written during `.obj` export from Studio. When
set to `true`, parts that share the same material appearance are merged
into shared material definitions in the exported `.obj` file, reducing
material count. When set to `false`, each part receives its own
independent material definition. Defaults to `false`.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** General
- **serialization:** `{"can_load":true,"can_save":true}`

### RenderSettings.FrameRateManager

Specifies the behavior of the framerate manager.

Determines how the framerate manager (FRM) manages rendering quality using
a [`Enum.FramerateManagerMode`](../enums/FramerateManagerMode.md) value. When set to
[`Enum.FramerateManagerMode.Automatic`](../enums/FramerateManagerMode.md), the engine decides whether to
enable FRM quality adjustment based on context (typically enabled during
gameplay). When set to [`Enum.FramerateManagerMode.On`](../enums/FramerateManagerMode.md), the FRM is always
active. When set to [`Enum.FramerateManagerMode.Off`](../enums/FramerateManagerMode.md), the FRM does not
adjust quality and block culling is forced to the lowest-quality distance
setting. Defaults to [`Enum.FramerateManagerMode.Automatic`](../enums/FramerateManagerMode.md).

- **Type:** `FramerateManagerMode`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** General
- **serialization:** `{"can_load":true,"can_save":true}`

### RenderSettings.GraphicsMode

The graphics API that Roblox will use on startup.

Determines which graphics rendering API Roblox uses on startup, specified
as a [`Enum.GraphicsMode`](../enums/GraphicsMode.md) value. When set to [`Enum.GraphicsMode.Automatic`](../enums/GraphicsMode.md),
the engine selects the best available backend for the current platform.
Available options are platform-dependent; for example,
[`Enum.GraphicsMode.Metal`](../enums/GraphicsMode.md) is only available on macOS and
[`Enum.GraphicsMode.Direct3D11`](../enums/GraphicsMode.md) is only available on Windows. If an
unsupported mode is selected, the engine silently falls back to
[`Enum.GraphicsMode.Automatic`](../enums/GraphicsMode.md). Defaults to [`Enum.GraphicsMode.Automatic`](../enums/GraphicsMode.md).

Because the graphics API is initialized at startup, changing this property
only takes effect after restarting Roblox Studio.

- **Type:** `GraphicsMode`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** General
- **serialization:** `{"can_load":true,"can_save":true}`

### RenderSettings.MeshCacheSize

The size in bytes of the mesh cache.

The size in bytes of the mesh cache. Defaults to 32 MiB.

- **Type:** `int`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Cache
- **serialization:** `{"can_load":true,"can_save":true}`

### RenderSettings.MeshPartDetailLevel

Studio only. Used to visually verify the quality of
[`MeshParts`](MeshPart.md) at lower level of detail at close range.

Determines the mode for the selection of detail levels for mesh parts. For
a good balance between performance and fidelity, this should be set to
[`Enum.MeshPartDetailLevel.DistanceBased`](../enums/MeshPartDetailLevel.md) (default), which is what the
client uses.

Note that the [`Class.MeshPart.RenderFidelity`](MeshPart.md) needs to be set to
[`Enum.RenderFidelity.Automatic`](../enums/RenderFidelity.md) for this to work. If you set it to
[`Enum.RenderFidelity.Precise`](../enums/RenderFidelity.md), you will always see the higher resolution
version and the [`Enum.MeshPartDetailLevel`](../enums/MeshPartDetailLevel.md) value will be ignored for that
[`Class.MeshPart`](MeshPart.md).

- **Type:** `MeshPartDetailLevel`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Debug
- **serialization:** `{"can_load":true,"can_save":true}`

### RenderSettings.QualityLevel

Controls the quality level in Roblox Studio.

If [`EnableFRM`](RenderSettings.md) is set to `true`, this
property controls the quality level in Roblox Studio.

- **Type:** `QualityLevel`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Performance
- **serialization:** `{"can_load":true,"can_save":true}`

### RenderSettings.ReloadAssets

Whether Roblox Studio will automatically reload changes that are made to
files in Roblox's `content` folder.

When set to `true`, Roblox Studio will automatically reload changes that
are made to files in Roblox's `content` folder.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Debug
- **serialization:** `{"can_load":true,"can_save":true}`

### RenderSettings.RenderCSGTrianglesDebug

Whether a wireframe of polygons will be shown on all [`Class.PartOperation`](PartOperation.md)
objects.

When set to `true`, a wireframe of polygons will be shown on all
[`Class.PartOperation`](PartOperation.md) objects.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Debug
- **serialization:** `{"can_load":true,"can_save":true}`

### RenderSettings.ShowBoundingBoxes

Whether bounding boxes are rendered around each individual rendered entity
in the scene.

If set to `true`, renders bounding boxes around each individual rendered
entity in the scene.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Debug
- **serialization:** `{"can_load":true,"can_save":true}`

### RenderSettings.ViewMode

Studio only. Selects a debug rendering visualization overlay for the
viewport.

Studio only. Determines which debug rendering visualization is drawn over
the viewport, using a value of [`Enum.ViewMode`](../enums/ViewMode.md). Defaults to
[`Enum.ViewMode.None`](../enums/ViewMode.md), which disables the overlay. Other values enable
overdraw visualizations for geometry complexity, transparency, or decals.

- **Type:** `ViewMode`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Debug
- **serialization:** `{"can_load":true,"can_save":true}`

## Methods

### RenderSettings:GetMaxQualityLevel

Returns the maximum quality level.

Returns the total number of quality levels available in the rendering
quality system. Quality levels are numbered from
[`Enum.QualityLevel.Automatic`](../enums/QualityLevel.md) (0) through [`Enum.QualityLevel.Level21`](../enums/QualityLevel.md)
(21), so this method returns 22. Use `GetMaxQualityLevel() - 1` to obtain
the highest numeric quality level.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `int` — The total number of quality levels available in the rendering system.
