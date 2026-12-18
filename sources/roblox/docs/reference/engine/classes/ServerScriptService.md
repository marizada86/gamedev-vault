---
title: "ServerScriptService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ServerScriptService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ServerScriptService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ServerScriptService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6911c8d77f144a6776888505a5816099aa5cd22f540a8322b9856205d0c563d2
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ServerScriptService

A container service for server-only [`Class.Script`](Script.md) objects.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated

## Description

**ServerScriptService** is a container service for [`Class.Script`](Script.md),
[`Class.ModuleScript`](ModuleScript.md) and other scripting-related assets that are only meant
for server use. The contents are never replicated to player clients at all,
which allows for a secure storage of important game logic. Script objects will
run if they are within this service and not
[`Disabled`](BaseScript.md).

This service houses just one property,
[`LoadStringEnabled`](ServerScriptService.md), which
determines whether the `loadstring` function in Luau is enabled. It's
recommended to keep this disabled for security reasons, as misusing this
function can lead to remote code execution vulnerabilities.

Scripts running in ServerScriptService may need access to various other assets
which are not scripting-related, such as prefabricated models to be
[`cloned`](Instance.md). Such assets should go in
[`Class.ServerStorage`](ServerStorage.md), which behaves similarly to this service except that
[`Class.Script`](Script.md) objects will not run even if they are not
[`Disabled`](BaseScript.md). Assets and [`Class.ModuleScript`](ModuleScript.md) that are
useful to both the server and clients should go in [`Class.ReplicatedStorage`](ReplicatedStorage.md)
instead. Finally, you can further organize objects within this service through
the use of [`Folders`](Folder.md) without affecting the way it behaves.

## Properties

### ServerScriptService.LoadStringEnabled

Toggles whether or not the `loadstring` function can be used by server
scripts. Defaults to false.

Toggles whether or not the `loadstring` function can be used by server
scripts. Defaults to false.

- **Type:** `boolean`
- **Tags:** NotReplicated, NotScriptable
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
