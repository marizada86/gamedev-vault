---
title: "LocalScript"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/LocalScript.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/LocalScript.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/LocalScript
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: df687166bc8ee874a93af8bb11e552641961fb187aa3f7f01f545c99bfcdfb6b
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# LocalScript

An object that contains and runs Luau code on the client (player's device)
instead of the server.

- **Kind:** class
- **Memory category:** Script
- **Inherits:** Script

## Description

A [`Class.LocalScript`](LocalScript.md) is a Luau source container that runs its contents on the
client (player's device) instead of the server. It is used to access
client-only objects such as the player's [`Class.Camera`](Camera.md).

For code run through [`LocalScripts`](LocalScript.md), the
[`LocalPlayer`](Players.md) property of the [`Class.Players`](Players.md)
service will return the player whose client is running the script.

See [here](../../../projects/data-model.md#client) for a table of valid
container services from which [`LocalScripts`](LocalScript.md) will execute.
