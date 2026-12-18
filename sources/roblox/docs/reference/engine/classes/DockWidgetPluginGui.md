---
title: "DockWidgetPluginGui"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/DockWidgetPluginGui.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/DockWidgetPluginGui.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/DockWidgetPluginGui
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 91df08bb0984cb5102c8e8639ca95240e371b2e8271fbde9fee73221e1508266
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DockWidgetPluginGui

A [`Class.PluginGui`](PluginGui.md) that displays its contents in a dockable, resizable Roblox
Studio window.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** PluginGui
- **Tags:** NotCreatable, NotReplicated

## Description

**DockWidgetPluginGui** is a [`Class.PluginGui`](PluginGui.md) that displays its contents
inside a dockable Roblox Studio window. It is used to create widgets similar
to the built-in **Animation Editor** and **Terrain Tools**.

This GUI can be created using [`Class.Plugin:CreateDockWidgetPluginGuiAsync()`](Plugin.md).

## Properties

### DockWidgetPluginGui.HostWidgetWasRestored

Describes whether the previous state of this DockWidgetPluginGui was
restored when it was created.

Describes whether the previous state of this [`Class.DockWidgetPluginGui`](DockWidgetPluginGui.md)
was restored when it was created.

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** UI
