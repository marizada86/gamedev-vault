---
title: "PluginManager"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/PluginManager.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/PluginManager.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/PluginManager
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 11db5c04868af7d4b16fe5ee379504cc312892a005a710e45010037faddfa306
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PluginManager

A deprecated singleton that was previously required to create plugins.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable

## Description

`PluginManager` is a deprecated singleton that was previously required to
create plugins. It still has some applicable uses, such as if you need to
create a [`Class.Plugin`](Plugin.md) object from Studio's
[Command Bar](../../../studio/ui-overview.md#command-bar).

## Methods

### PluginManager:CreatePlugin

Creates a new [`Class.Plugin`](Plugin.md) object and returns it.

Creates a new [`Class.Plugin`](Plugin.md) object and returns it.

Creating plugins this way is deprecated; see [`Class.Plugin`](Plugin.md) for the
current process. `CreatePlugin` still has limited uses, such as creating a
[`Class.Plugin`](Plugin.md) from Studio's
[Command Bar](../../../studio/ui-overview.md#command-bar).

- **Tags:** Deprecated, CustomLuaState
- **Deprecated:** The steps to create a plugin have changed. To learn more, see
[`Class.Plugin`](Plugin.md).
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `Instance` — The newly created [`Class.Plugin`](Plugin.md).

### PluginManager:ExportPlace

Exports the place to an `.obj` file that is saved to the path chosen by
the user in a file save dialogue.

This method exports all geometry in the place to an `.obj` file. The file
is saved to the path chosen by the user in a file save dialogue (the
`filePath` argument is ignored).

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `filePath` (`string`) — Ignored. A file save dialogue determines the export path.

**Returns**

- `()`

### PluginManager:ExportSelection

Exports the current [`Class.Selection`](Selection.md) to an `.obj` file that is saved to
the path chosen by the user in a file save dialogue.

This method exports all geometry in the current [`Class.Selection`](Selection.md) to an
`.obj` file. The file is saved to the path chosen by the user in a file
save dialogue (the `filePath` argument is ignored).

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `filePath` (`string`) — Ignored. A file save dialogue determines the export path.

**Returns**

- `()`
