---
title: "PluginManagerInterface"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/PluginManagerInterface.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/PluginManagerInterface.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/PluginManagerInterface
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b9c7adf54aa70f5d2b76532873663807813881e4d250c2aa039dd7b2fedc3dc9
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PluginManagerInterface

The singleton object returned by the global `PluginManager()` function,
exposing a small set of legacy Studio plugin utilities.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, NotReplicated

## Description

`PluginManagerInterface` is the singleton object returned by the global
`PluginManager()` function, which can be called from a plugin or from Studio's
[Command Bar](../../../studio/ui-overview.md#command-bar). It provides a small
set of legacy Studio utilities for exporting geometry —
[`Class.PluginManagerInterface:ExportPlace()`](PluginManagerInterface.md) and
[`Class.PluginManagerInterface:ExportSelection()`](PluginManagerInterface.md) — along with the deprecated
[`Class.PluginManagerInterface:CreatePlugin()`](PluginManagerInterface.md) method. Calling the
`PluginManager()` global requires plugin security.

## Methods

### PluginManagerInterface:CreatePlugin

Deprecated. Creates and returns a new [`Class.Plugin`](Plugin.md); use [`Class.Plugin`](Plugin.md)
instead.

Creates and returns a new [`Class.Plugin`](Plugin.md) object, attached to the current
place's data model. The returned plugin is associated with the plugin that
called this method, so it unloads together with its creator.

This method is deprecated. The steps to create a plugin have changed, and
new work should use [`Class.Plugin`](Plugin.md) directly rather than constructing one
through `PluginManager()`. Calling this method requires plugin security.

- **Tags:** Deprecated, CustomLuaState
- **Deprecated:** The steps to create a plugin have changed. To learn more, see
[`Class.Plugin`](Plugin.md).
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `Instance` — The newly created [`Class.Plugin`](Plugin.md).

### PluginManagerInterface:ExportPlace

Exports the entire place to an `.obj` file saved to a path chosen by the
user in a file save dialog.

Exports all geometry in the place to an `.obj` file. The file is saved to
the path chosen by the user in a file save dialog; the `filePath` argument
is ignored.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `filePath` (`string`) — Ignored. A file save dialog determines the export path.

**Returns**

- `()`

### PluginManagerInterface:ExportSelection

Exports the current [`Class.Selection`](Selection.md) to an `.obj` file saved to a path
chosen by the user in a file save dialog.

Exports all geometry in the current [`Class.Selection`](Selection.md) to an `.obj` file.
The file is saved to the path chosen by the user in a file save dialog;
the `filePath` argument is ignored.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `filePath` (`string`) — Ignored. A file save dialog determines the export path.

**Returns**

- `()`
