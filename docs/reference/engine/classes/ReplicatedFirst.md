---
title: "ReplicatedFirst"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ReplicatedFirst.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ReplicatedFirst.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ReplicatedFirst
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1aa89c16cca3d4270eabd00d838fa217d6a90dcb68a1e7587a2aa747587c910b
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ReplicatedFirst

A container whose contents are replicated to all clients (but not back to the
server) first before anything else.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service

## Description

`ReplicatedFirst` is a container whose contents are replicated to all clients
(but not back to the server) before anything else. It's most commonly used to
store [`LocalScripts`](LocalScript.md) and other elements that are essential
for the experience's start such as
[loading screens](../../../players/loading-screens.md).

For objects that do **not** need to be replicated before anything else, use
the [`Class.ReplicatedStorage`](ReplicatedStorage.md) container instead.

There are some key considerations for running [`LocalScripts`](LocalScript.md)
in `ReplicatedFirst`:

- Since its contents replicate before anything else in the experience,
  [`LocalScripts`](LocalScript.md) running in `ReplicatedFirst` will need to
  wait for any objects they require to replicate using
  [`Class.Instance:WaitForChild()`](Instance.md)
- Any objects that are to be used by a [`Class.LocalScript`](LocalScript.md) in
  `ReplicatedFirst` should also be parented to `ReplicatedFirst`. Otherwise,
  they may replicate to the client late, yielding the script and negating the
  benefit of initial replication.

## Methods

### ReplicatedFirst:RemoveDefaultLoadingScreen

Immediately removes the default Roblox loading screen.

Immediately removes the default Roblox loading screen. Note that if any
object has been placed in `ReplicatedFirst`, the default loading screen
will be removed after a few seconds regardless if this method has been
called or not.

You should **not** remove the default loading screen unless you want to
display your own. If you remove the default screen without a replacement,
players will be able to see geometry loading in the background.

- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `()`
