---
title: "Script"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Script.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Script.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Script
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: fae5454788f60e5b1f4cd1dd4df2a5ee2ce2b3ec2f88e8f1e32355de2de06eda
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Script

An object that contains and runs Luau code on the server.

- **Kind:** class
- **Memory category:** Script
- **Inherits:** BaseScript
- **Descendants:** LocalScript

## Description

A [`Class.Script`](Script.md) is a Luau source container that can access server-side
objects, properties, and events, such as to award badges to players using
[`Class.BadgeService`](BadgeService.md), while [`LocalScripts`](LocalScript.md) on the client
cannot.

The instant that the following conditions are met, a script's code is run in a
new thread:

- Its [`Enabled`](Script.md) property is `true`.
- The [`Class.Script`](Script.md) object is a descendant of the [`Class.Workspace`](Workspace.md) or
  [`Class.ServerScriptService`](ServerScriptService.md).

The script will continue to run until the above conditions are **not** met, it
terminates, or it raises an error (unless that error is raised by a function
connected to some event that is firing). Additionally, the thread will be
stopped if the script or one of its ancestors is destroyed. A script will
continue to run even if the [`Parent`](Instance.md) property is set to
`nil` and the [`Class.Script`](Script.md) is not destroyed.

## Properties

### Script.Source

The code to be executed.

Represents the code to be executed. It's protected and discouraged for
editing directly. Attempting to access this property in a [`Class.Script`](Script.md)
or [`Class.LocalScript`](LocalScript.md) causes errors.

If you want to read or modify the source of a script that a user has open,
use [`Class.ScriptEditorService`](ScriptEditorService.md) to interact with the
[Script Editor](../../../studio/script-editor.md) rather than directly
modifying this property. Both
[`Class.ScriptEditorService:UpdateSourceAsync()`](ScriptEditorService.md) and
[`Class.ScriptEditorService:GetEditorSource()`](ScriptEditorService.md) can read or modify script
content from the script editor if the script is opened. You can also read
the source from the
[command line](../../../studio/ui-overview.md#command-bar).

- **Type:** `ProtectedString`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** PluginOrOpenCloud
