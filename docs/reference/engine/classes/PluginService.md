---
title: "PluginService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/PluginService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/PluginService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/PluginService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b5f1aa19eb9746d7196f9f5dea83e4924d9109b40d0953ed66ee19176ffcb4ba
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PluginService

Service for inspecting, creating, deleting, installing, and uninstalling
plugins.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated

## Description

Studio-only service that controls the running local and cloud plugins.
Combined with the debugging methods of [`Class.PluginDebugService`](PluginDebugService.md), this
service enables AI agents to author plugins.

Only the Studio Assistant and external tools connected through Studio's MCP
server can call these methods, all of which only work in Edit mode, and cannot
be used in a playtest.

###### Plugin IDs

Methods identify a plugin by its ID:

- A local plugin's ID is `user_` followed by the path of its file within the
  local plugins folder, such as `user_GridAligner.rbxmx`.
- A cloud plugin's ID is `cloud_` followed by its asset ID, such as
  `cloud_1234567`.
- A built-in plugin's ID starts with `builtin_` or `sabuiltin_`. Only
  [`Class.PluginService:ListBuiltInPluginsAsync()`](PluginService.md) deals with built-in plugins;
  the other methods refuse them.

Calls for the same plugin ID run one at a time.

## Methods

### PluginService:CreatePluginAsync

Starts a new local plugin as an unsaved draft and returns its ID.

Starts a new local plugin as a draft holding one empty [`Class.Folder`](Folder.md)
named `name`, and returns its ID. Pass the draft's ID to
[`Class.PluginDebugService:DebugPluginAsync()`](PluginDebugService.md) to load it and make its
instances available for editing under [`Class.PluginDebugService`](PluginDebugService.md). To save
the draft in the local plugins folder, use
[`Class.PluginDebugService:SavePluginAsync()`](PluginDebugService.md) with no revision. Until it's
saved, the draft plugin has no revision, won't be listed by
[`Class.PluginService:ListLocalPluginsAsync()`](PluginService.md), and will be unloaded and
dropped permanently by [`Class.PluginDebugService:DiscardPluginAsync()`](PluginDebugService.md).

Errors if `name` can't be used as a file name on every platform Studio
runs on, if `<name>.rbxmx` already exists as a local plugin, or if another
draft has the same name.

This method is temporary and may change or be removed in any release.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Assistant
- **release_state:** Ephemeral

**Parameters**

- `name` (`string`) — The plugin's name. The draft holds one empty [`Class.Folder`](Folder.md) with this name, and saving it writes `<name>.rbxmx` to the local plugins folder.

**Returns**

- `string` — The draft's ID, `user_<name>.rbxmx`.

### PluginService:DeleteLocalPluginAsync

Moves a local plugin's file to the trash and unloads the plugin.

Moves a local plugin's file to the trash and waits for the plugin to
unload. Fails with a `RevisionMismatch` error, unless the file is still at
`expectedRevision`, so it never unintentionally deletes changes made since
that revision was read.

A draft from [`Class.PluginService:CreatePluginAsync()`](PluginService.md) has no file to
delete and should be dropped with
[`Class.PluginDebugService:DiscardPluginAsync()`](PluginDebugService.md) instead.

This method is temporary and may change or be removed in any release.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Assistant
- **release_state:** Ephemeral

**Parameters**

- `pluginId` (`string`) — The ID of the local plugin to delete.
- `expectedRevision` (`string`) — The revision the plugin's file must be at, from [`Class.PluginService:GetLocalPluginRevisionAsync()`](PluginService.md) or [`Class.PluginDebugService:SavePluginAsync()`](PluginDebugService.md).

**Returns**

- `()`

### PluginService:GetLocalPluginRevisionAsync

Returns the revision of a local plugin's file.

Returns the revision of a local plugin's file, a string that identifies
the file's current contents. [`Class.PluginDebugService:SavePluginAsync()`](PluginDebugService.md)
and [`Class.PluginService:DeleteLocalPluginAsync()`](PluginService.md) take a revision and
fail unless the file still matches it, to avoid accidentally overwriting
or deleting changes made since a file was last read.

Errors for non-local plugins and drafts that haven't been saved yet, as
they have no local file to check.

This method is temporary and may change or be removed in any release.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Assistant
- **release_state:** Ephemeral

**Parameters**

- `pluginId` (`string`) — The ID of the local plugin.

**Returns**

- `string` — The revision of the plugin's file.

### PluginService:InstallCloudPluginAsync

Installs a cloud plugin, or updates an installed one to its current
published version.

Installs a cloud plugin that the logged in user owns or can edit, or
updates an installed one to its current published version, and waits for
that version to load. If that version is already installed and running,
the call does nothing.

Once it returns, the plugin's scripts have started; errors those scripts
raise don't fail the call, but appear in [`Class.LogService.MessageOut`](LogService.md).

Note that if [`Class.PluginDebugService`](PluginDebugService.md) is debugging the plugin, the new
version is installed, but the debugged copy keeps running until
[`Class.PluginDebugService:DiscardPluginAsync()`](PluginDebugService.md).

Errors if the asset isn't a plugin, or if the user neither owns it nor can
edit it.

This method is temporary and may change or be removed in any release.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Assistant
- **release_state:** Ephemeral

**Parameters**

- `assetId` (`int64`) — The asset ID of the plugin.

**Returns**

- `()`

### PluginService:ListBuiltInPluginsAsync

Returns the IDs of the built-in plugins running in Edit mode.

Returns the IDs of the built-in plugins (the plugins that ship with
Studio) running in Edit mode.

This method is temporary and may change or be removed in any release.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Assistant
- **release_state:** Ephemeral

**Returns**

- `List<string>` — An array of built-in plugin IDs.

### PluginService:ListCloudPluginsAsync

Returns the IDs of the installed and enabled cloud plugins.

Returns the IDs of the cloud plugins that are currently installed and
enabled. Disabled plugins aren't listed.

This method is temporary and may change or be removed in any release.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Assistant
- **release_state:** Ephemeral

**Returns**

- `List<string>` — An array of cloud plugin IDs.

### PluginService:ListLocalPluginsAsync

Returns the IDs of the plugins in the local plugins folder.

Returns the IDs of the plugins in the local plugins folder. Drafts from
[`Class.PluginService:CreatePluginAsync()`](PluginService.md) aren't listed until they're
saved.

This method is temporary and may change or be removed in any release.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Assistant
- **release_state:** Ephemeral

**Returns**

- `List<string>` — An array of local plugin IDs.

### PluginService:UninstallCloudPluginAsync

Uninstalls a cloud plugin and waits for it to unload.

Uninstalls an installed cloud plugin and waits for it to unload. If
[`Class.PluginDebugService`](PluginDebugService.md) is debugging the plugin, its unsaved changes
are lost.

This method is temporary and may change or be removed in any release.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Assistant
- **release_state:** Ephemeral

**Parameters**

- `pluginId` (`string`) — The ID of the installed cloud plugin, `cloud_` followed by its asset ID.

**Returns**

- `()`
