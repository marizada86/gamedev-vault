---
title: "DockWidgetPluginGuiInfo"
tags:
  - roblox
  - roblox/api/datatype
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/datatypes/DockWidgetPluginGuiInfo.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/datatypes/DockWidgetPluginGuiInfo.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/datatypes/DockWidgetPluginGuiInfo
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d3e5ed9faa1f5f66bbf636b643b5185e6f3190189182b064fb277a3a5a1fbdd5
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DockWidgetPluginGuiInfo

Describes details for a [`Class.DockWidgetPluginGui`](../classes/DockWidgetPluginGui.md).

- **Kind:** datatype

## Description

The [`Datatype.DockWidgetPluginGuiInfo`](DockWidgetPluginGuiInfo.md) data type describes details for a
[`Class.DockWidgetPluginGui`](../classes/DockWidgetPluginGui.md). This data type is used when constructing a
[`Class.PluginGui`](../classes/PluginGui.md) via the plugin's
[`Class.Plugin:CreateDockWidgetPluginGuiAsync()`](../classes/Plugin.md) method.

## Constructors

### DockWidgetPluginGuiInfo.new

Returns a new DockWidgetPluginGuiInfo object.

The main constructor function for the [`Datatype.DockWidgetPluginGuiInfo`](DockWidgetPluginGuiInfo.md).

**Parameters**

- `InitialDockState` (`InitialDockState`, default [`Enum.InitialDockState.Right`](../enums/InitialDockState.md))
- `InitialEnabled` (`bool`, default `false`)
- `InitialEnabledShouldOverrideRestore` (`bool`, default `false`)
- `FloatingXSize` (`number`, default `0`)
- `FloatingYSize` (`number`, default `0`)
- `MinWidth` (`number`, default `0`)
- `MinHeight` (`number`, default `0`)

## Properties

### DockWidgetPluginGuiInfo.InitialEnabled

The enabled state of the [`Class.PluginGui`](../classes/PluginGui.md) if it does not have a saved
state from a previous session.

The initial enabled state of a [`Class.PluginGui`](../classes/PluginGui.md) created using this
[`Datatype.DockWidgetPluginGuiInfo`](DockWidgetPluginGuiInfo.md). If a [`Class.PluginGui`](../classes/PluginGui.md) with the same
''pluginGuiId'' has previously been created in an earlier session of
Roblox Studio, then it will reload that saved enabled state (unless
`InitialEnabledShouldOverrideRestore` is true).

- **Type:** `bool`

### DockWidgetPluginGuiInfo.InitialEnabledShouldOverrideRestore

If true, will override any saved enabled state with the `InitialEnabled`
value.

If true, the value of `InitialEnabled` will override the previously saved
enabled state of a [`Class.PluginGui`](../classes/PluginGui.md) being created with this
[`Datatype.DockWidgetPluginGuiInfo`](DockWidgetPluginGuiInfo.md). The previously saved enabled state is
loaded based on the `pluginGuiId` argument of
[`Class.Plugin:CreateDockWidgetPluginGuiAsync()`](../classes/Plugin.md).

- **Type:** `bool`

### DockWidgetPluginGuiInfo.FloatingXSize

The initial pixel width of the PluginGui when floating.

The initial pixel width of a [`Class.PluginGui`](../classes/PluginGui.md) created using this
[`Datatype.DockWidgetPluginGuiInfo`](DockWidgetPluginGuiInfo.md), when the [`Enum.InitialDockState`](../enums/InitialDockState.md) is
set to `Float`.

- **Type:** `number`

### DockWidgetPluginGuiInfo.FloatingYSize

The initial pixel height of the PluginGui when floating.

The initial pixel height of a [`Class.PluginGui`](../classes/PluginGui.md) created using this
[`Datatype.DockWidgetPluginGuiInfo`](DockWidgetPluginGuiInfo.md), when the [`Enum.InitialDockState`](../enums/InitialDockState.md) is
set to `Float`.

- **Type:** `number`

### DockWidgetPluginGuiInfo.MinWidth

The minimum pixel width of the PluginGui.

The minimum width of a [`Class.PluginGui`](../classes/PluginGui.md) created using this
[`Datatype.DockWidgetPluginGuiInfo`](DockWidgetPluginGuiInfo.md), in pixels.

Each platform has its own absolute minimum that Roblox will enforce. These
variations exist to account for the contents of the title bar (which
varies by platform) when the widget is floating. For example, on a Mac,
the width can never be less than ~80 pixels to accommodate the
close/minimize/maximize buttons.

- **Type:** `number`

### DockWidgetPluginGuiInfo.MinHeight

The minimum pixel height of the PluginGui.

The minimum height of a [`Class.PluginGui`](../classes/PluginGui.md) created using this
[`Datatype.DockWidgetPluginGuiInfo`](DockWidgetPluginGuiInfo.md), in pixels.

- **Type:** `number`
