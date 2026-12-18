---
title: "ModuleScript"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ModuleScript.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ModuleScript.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ModuleScript
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 825f02f9025ffb852d76046db75bf1f67a7cf5cd7197c4a53a4072b1a596e472
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ModuleScript

A script type that runs once when [`Global.LuaGlobals.require()`](../globals/LuaGlobals.md) is called with
it. Returns exactly one value, usually a table of functions, to used by other
scripts. Useful for compartmentalizing code.

- **Kind:** class
- **Memory category:** Script
- **Inherits:** LuaSourceContainer
- **Code samples:** Simple-ModuleScript-Example, Simple-ModuleScript-Usage

## Description

A [`Class.ModuleScript`](ModuleScript.md) is a script type that returns exactly one value by a
call to [`Global.LuaGlobals.require()`](../globals/LuaGlobals.md). [`ModuleScripts`](ModuleScript.md) run
once and only once per Luau environment and return the exact same value for
subsequent calls to [`Global.LuaGlobals.require()`](../globals/LuaGlobals.md).

[`ModuleScripts`](ModuleScript.md) are essential objects for adhering to the
"Don't Repeat Yourself" (DRY) principle, allowing you to write a function only
once and use it everywhere. Having multiple copies of a function is
problematic when you need to change their behavior, so you should define
functions or groups of functions in [`ModuleScripts`](ModuleScript.md) and
have your [`Scripts`](Script.md) and [`LocalScripts`](LocalScript.md) call
[`Global.LuaGlobals.require()`](../globals/LuaGlobals.md) on those modules.

It's important to know that return values from
[`ModuleScripts`](ModuleScript.md) are independent with regards to
[`Scripts`](Script.md) and [`LocalScripts`](LocalScript.md), and other
environments like the
[Command&nbsp;Bar](../../../studio/ui-overview.md#command-bar). Using
[`Global.LuaGlobals.require()`](../globals/LuaGlobals.md) on a [`Class.ModuleScript`](ModuleScript.md) in a
[`Class.LocalScript`](LocalScript.md) will run the code on the client, even if a [`Class.Script`](Script.md)
did so already on the server. Therefore, be careful if you're using a
[`Class.ModuleScript`](ModuleScript.md) on the client and server at the same time, or debugging
it within Studio.

Note that the first call to [`Global.LuaGlobals.require()`](../globals/LuaGlobals.md) will not yield
(halt) unless the [`Class.ModuleScript`](ModuleScript.md) yields (calls [`Library.task.wait()`](../libraries/task.md) for
example), in which case the current thread that called
[`Global.LuaGlobals.require()`](../globals/LuaGlobals.md) will yield until the [`Class.ModuleScript`](ModuleScript.md)
returns a value. If a [`Class.ModuleScript`](ModuleScript.md) is attempting to
[`Global.LuaGlobals.require()`](../globals/LuaGlobals.md) another [`Class.ModuleScript`](ModuleScript.md) that in turn tries
to [`Global.LuaGlobals.require()`](../globals/LuaGlobals.md) it, the thread will **hang and never halt**
(cyclic [`Global.LuaGlobals.require()`](../globals/LuaGlobals.md) calls do not generate errors). Be
mindful of your module dependencies in large projects!

If a [`Class.ModuleScript`](ModuleScript.md) is uploaded to Roblox and the root module has the
name set to `MainModule`, it can be uploaded as a model and required using
[`Global.LuaGlobals.require()`](../globals/LuaGlobals.md) with the model's asset ID. Then it can be loaded
into your experience, although this logic only works on the server and will
error on the client. If other users want to use the module, it must be public.

## Properties

### ModuleScript.LinkedSource

Used to store a URL that points to an online script source. Binds the
online code to the script's [`Class.Script.Source`](Script.md).

Used to store a URL that points to an online script source. Binds the
online code to the script's [`Class.Script.Source`](Script.md).

- **Type:** `ContentId`
- **Tags:** Deprecated
- **Deprecated:** This property is now replaced by
[packages](../../../projects/assets/packages.md) which has greater
functionality.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** LoadUnownedAsset

### ModuleScript.Source

The code to be executed.

The code to be executed.

If you want to read or modify a script that the user has open, consider
using the [`Class.ScriptEditorService`](ScriptEditorService.md) to interact with the Script Editor
instead.

- **Type:** `ProtectedString`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** PluginOrOpenCloud
