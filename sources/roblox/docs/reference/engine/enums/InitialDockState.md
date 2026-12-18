---
title: "InitialDockState"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/InitialDockState.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/InitialDockState.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/InitialDockState
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b66de4959a4b543ed34cdeea032131efcb2042646fe0691a4683d23f4eee6abb
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# InitialDockState

Describes the initial docking state of a [`Class.DockWidgetPluginGui`](../classes/DockWidgetPluginGui.md).

- **Kind:** enum

## Description

Specifies where a [`Class.DockWidgetPluginGui`](../classes/DockWidgetPluginGui.md) is initially positioned in
Roblox Studio when it is created for the first time. The value is supplied as
the `initialDockState` field of [`Datatype.DockWidgetPluginGuiInfo`](../datatypes/DockWidgetPluginGuiInfo.md), which is
passed to [`Class.Plugin:CreateDockWidgetPluginGuiAsync()`](../classes/Plugin.md). If Roblox Studio
has a saved layout entry for the plugin widget, that saved layout takes
precedence and this value is ignored;
[`Class.DockWidgetPluginGui.HostWidgetWasRestored`](../classes/DockWidgetPluginGui.md) is `true` in that case.

## Items

- **Top** (value 0) — The widget will appear docked above the game screen.
- **Bottom** (value 1) — The widget will appear docked below the game screen.
- **Left** (value 2) — The widget will appear docked to the left of the game screen.
- **Right** (value 3) — The widget will appear docked to the right of the game screen.
- **Float** (value 4) — The widget will not be docked to any side of the game screen, and instead can be freely dragged around.
