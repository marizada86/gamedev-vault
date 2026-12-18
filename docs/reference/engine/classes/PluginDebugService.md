---
title: "PluginDebugService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/PluginDebugService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/PluginDebugService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/PluginDebugService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7bf31d7583579644f5f82128cfa7b80a374cedfa46553e88eabccf432c7c55c5
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PluginDebugService

A service that holds the debuggable [`Class.Plugin`](Plugin.md) instances that are
currently being debugged in Studio, parenting them into the data model.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated

## Description

Studio-only service for plugin debugging — not available in published games.
It holds the [`Class.Plugin`](Plugin.md) instances currently being debugged and parents
them into the data model so the debugger can treat stepped scripts as
data-model descendants, while keeping them out of serialization and under
Studio Explorer visibility control.

Only a [`Class.Plugin`](Plugin.md) marked as debuggable can be parented here; any other
child raises an error. Debugging is opt-in: when Studio starts with
[`Class.Studio.PluginDebuggingEnabled`](Studio.md) on, every local plugin in the local
plugins directory is debuggable, and AI agents can debug individual local or
cloud plugins with [`Class.PluginDebugService:DebugPluginAsync()`](PluginDebugService.md).

## Methods

### PluginDebugService:DebugPluginAsync

Loads a local plugin, or a cloud plugin the user can edit, as a debuggable
plugin under this service.

Loads a plugin as debuggable, so that its [`Class.Plugin`](Plugin.md) is a child of
[`Class.PluginDebugService`](PluginDebugService.md) named after the plugin's ID. Edit the plugin's
instances there, run them with
[`Class.PluginDebugService:ReloadPluginAsync()`](PluginDebugService.md), and save them with
[`Class.PluginDebugService:SavePluginAsync()`](PluginDebugService.md). Unlike
[`Class.Studio.PluginDebuggingEnabled`](Studio.md), which makes every local plugin
debuggable when Studio starts with it on, this method debugs an individual
local or cloud plugin. If the plugin is already debuggable, the call does
nothing.

Once it returns, the plugin's scripts have started; errors those scripts
raise don't fail the call, but appear in [`Class.LogService.MessageOut`](LogService.md).

A cloud plugin runs from a copy of its current published version, such
that the installed copy is never changed directly. It keeps running that
copy, even when a new version is installed, until
[`Class.PluginDebugService:DiscardPluginAsync()`](PluginDebugService.md) is called.

While [`Class.Studio.ReloadLocalPluginsOnChange`](Studio.md) is on, an external change
to a debugged local plugin's file drops the plugin's unsaved changes and
reloads it from the file.

This method is temporary and may change or be removed in any release.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Assistant
- **release_state:** Ephemeral

**Parameters**

- `pluginId` (`string`) — The ID of a local plugin, a draft from [`Class.PluginService:CreatePluginAsync()`](PluginService.md), or an installed cloud plugin the user can edit. See [`Class.PluginService`](PluginService.md) for the ID formats.

**Returns**

- `()`

### PluginDebugService:DiscardPluginAsync

Reloads a debugged plugin from its saved version, dropping its unsaved
changes.

Drops a debugged plugin's unsaved changes and reloads it. Local and cloud
plugins stay debuggable after the call, while drafts that were never saved
are dropped and unloaded.

Once it returns, the reloaded plugin's scripts have started; errors those
scripts raise don't fail the call, but appear in
[`Class.LogService.MessageOut`](LogService.md).

This method is temporary and may change or be removed in any release.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Assistant
- **release_state:** Ephemeral

**Parameters**

- `pluginId` (`string`) — The ID of the debugged plugin, or of a draft from [`Class.PluginService:CreatePluginAsync()`](PluginService.md).

**Returns**

- `()`

### PluginDebugService:ReloadPluginAsync

Reruns a debugged plugin from its instances under this service, without
saving them.

Reruns a debugged plugin from its current instances under
[`Class.PluginDebugService`](PluginDebugService.md), so you can test edits before saving them.

Once it returns, the plugin's scripts have started; errors those scripts
raise don't fail the call, but appear in [`Class.LogService.MessageOut`](LogService.md).

If the modified instances fail to load, the call will error, and the
plugin will continue running its previous version. For example, a plugin
stored as a `.lua` file must remain a single [`Class.Script`](Script.md) with no
children and non-empty source. If the plugin no longer satisfies that when
reloaded, it will fail to load, and will error with `LuaPluginShape` or
`EmptyPlugin`.

This method is temporary and may change or be removed in any release.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Assistant
- **release_state:** Ephemeral

**Parameters**

- `pluginId` (`string`) — The ID of a plugin that [`Class.PluginDebugService:DebugPluginAsync()`](PluginDebugService.md) loaded.

**Returns**

- `()`

### PluginDebugService:SavePluginAsync

Saves a debugged plugin's instances under this service to disk, and
returns the file's new revision.

Saves a debugged plugin's current instances under
[`Class.PluginDebugService`](PluginDebugService.md) to its file. Fails with a `RevisionMismatch`
error, unless the file is at `expectedRevision` before saving, so that it
never unintentionally overwrites changes made since that revision was
read. Without `expectedRevision`, it saves only if the file doesn't exist
yet, as for a cloud plugin or a draft from
[`Class.PluginService:CreatePluginAsync()`](PluginService.md).

Saving does not reload the plugin. To run the instances you saved, call
[`Class.PluginDebugService:ReloadPluginAsync()`](PluginDebugService.md).

A cloud plugin is saved to a new local plugin named after it, and the
cloud plugin keeps running. Note that saving a cloud plugin doesn't
publish it; to update the cloud plugin, publish a new version with
[`Class.AssetService:CreateAssetVersionAsync()`](AssetService.md).

Errors if the plugin has no instances to save. A plugin stored as a `.lua`
file must also remain a single [`Class.Script`](Script.md) with no children and
non-empty source.

This method is temporary and may change or be removed in any release.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Assistant
- **release_state:** Ephemeral

**Parameters**

- `pluginId` (`string`) — The ID of a plugin that [`Class.PluginDebugService:DebugPluginAsync()`](PluginDebugService.md) loaded.
- `expectedRevision` (`string?`) — The revision the plugin's file must be at, from [`Class.PluginService:GetLocalPluginRevisionAsync()`](PluginService.md) or an earlier save. Pass `nil` to save a draft for the first time, or to save a cloud plugin.

**Returns**

- `(string, string)` — A tuple of the file's new revision and the ID of the plugin it saved to.
