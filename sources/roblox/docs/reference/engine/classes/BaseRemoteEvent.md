---
title: "BaseRemoteEvent"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/BaseRemoteEvent.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/BaseRemoteEvent.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/BaseRemoteEvent
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 758bb9b3a266c78424e4608451ebfc1adc9a87a8338991f2d25907666c0426cf
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# BaseRemoteEvent

Abstract base class inherited by [`Class.RemoteEvent`](RemoteEvent.md) and
[`Class.UnreliableRemoteEvent`](UnreliableRemoteEvent.md) for asynchronous, one-way communication across
the client-server boundary.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable
- **Descendants:** RemoteEvent, UnreliableRemoteEvent

## Description

Abstract base class inherited by [`Class.RemoteEvent`](RemoteEvent.md) and
[`Class.UnreliableRemoteEvent`](UnreliableRemoteEvent.md). It defines shared behavior for asynchronous,
one-way communication across the
[client-server](../../../projects/client-server.md) boundary without yielding
for a response — from a client to the server, from the server to a specific
client, or from the server to all clients.

This class isn't creatable. Use [`Class.RemoteEvent`](RemoteEvent.md) for reliable, ordered
delivery, or [`Class.UnreliableRemoteEvent`](UnreliableRemoteEvent.md) when reduced latency and network
traffic matter more than guaranteed delivery. Fire and receive APIs
(`FireServer`, `FireClient`, `FireAllClients`, `OnServerEvent`,
`OnClientEvent`) are defined on those subclasses. If you need a return value,
use a [`Class.RemoteFunction`](RemoteFunction.md) instead.
