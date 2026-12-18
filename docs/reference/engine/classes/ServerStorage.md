---
title: "ServerStorage"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ServerStorage.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ServerStorage.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ServerStorage
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3dec367ac3e4feb4a69c46ee425b2a57757b4807f0349c23aca87c7d311effc5
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ServerStorage

A container whose contents are only accessible on the server. Objects
descending from ServerStorage will not replicate to the client and will not be
accessible from [`LocalScripts`](LocalScript.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated
- **Code samples:** ServerStorage-Maps

## Description

A container whose contents are only accessible on the server. Objects
descending from ServerStorage will not replicate to the client and will not be
accessible from [`LocalScripts`](LocalScript.md).

As ServerStorage is a service it can only be accessed using the
[`Class.DataModel.GetService`](DataModel.md) method.

By storing large objects such as maps in ServerStorage until they are needed,
network traffic will not be used up transmitting these objects to the client
when they join the game.

[`Scripts`](Script.md) will not run when they are parented to ServerStorage,
although [`ModuleScripts`](ModuleScript.md) contained within can be accessed
and ran. It is recommended developers use [`Class.ServerScriptService`](ServerScriptService.md) to hold
[`Scripts`](Script.md) they wish the server to execute.

Note that as the contents of ServerStorage can only be accessed by the server,
its contents will need to be parented elsewhere (such as [`Class.Workspace`](Workspace.md))
before clients can access them. Developers who require a container that is
accessible by both the server and client are advised to use
[`Class.ReplicatedStorage`](ReplicatedStorage.md) instead.
