---
title: "ReplicatedStorage"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ReplicatedStorage.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ReplicatedStorage.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ReplicatedStorage
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 368a5c0159b567d0709f55d4547bbc579279a43b91863c21d9e3a9722dea44bb
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ReplicatedStorage

A container service for objects that are replicated to all clients.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service

## Description

[`Class.ReplicatedStorage`](ReplicatedStorage.md) is a general container service for objects that are
available to both the server and connected clients. It is ideal for
[`Class.ModuleScript`](ModuleScript.md), [`Class.RemoteFunction`](RemoteFunction.md), [`Class.RemoteEvent`](RemoteEvent.md), and other
objects that are useful to both server-side [`Scripts`](Script.md) and
client-side [`LocalScripts`](LocalScript.md).

Objects parented to this service are fully replicated to clients, and normal
replication rules apply. Any changes that are made on the client persist but
aren't replicated to the server. Client changes may be overwritten if the
server does something that overwrites those changes.

Certain changes on the client, such as moving an object from the
[`Class.Workspace`](Workspace.md) to [`Class.ReplicatedStorage`](ReplicatedStorage.md), can lead to desynchronization
issues (for example, physics updates not being replicated to the object).

[`LocalScripts`](LocalScript.md) do not run when parented to this service,
even if they are [`Enabled`](BaseScript.md);
[`LocalScripts`](LocalScript.md) have various other locations where they
eventually run on a [`Class.Player`](Player.md) client such as
[`Class.StarterPlayerScripts`](StarterPlayerScripts.md), [`Class.StarterCharacterScripts`](StarterCharacterScripts.md), or
[`Class.StarterGui`](StarterGui.md).

Similarly, [`Scripts`](Script.md) do not run when parented to this service
unless you change their [`Enum.RunContext`](../enums/RunContext.md) property from the default value of
[`Legacy`](../enums/RunContext.md). Server [`Scripts`](Script.md) that run on
their own should be parented to [`Class.ServerScriptService`](ServerScriptService.md) instead.

If a [`Class.ModuleScript`](ModuleScript.md) within this service is required by any other script,
it runs as normal. Such modules typically house code that is shared by the
server and client.
