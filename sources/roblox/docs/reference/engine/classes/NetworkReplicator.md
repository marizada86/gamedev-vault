---
title: "NetworkReplicator"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/NetworkReplicator.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/NetworkReplicator.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/NetworkReplicator
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 358210953d45f03c9f9979285d9056d675815af0a490f9b8c90a9a005f0278b6
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# NetworkReplicator

An object which handles the replication of other objects either from the
server to the client, or from the client to the server.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, NotReplicated
- **Descendants:** ClientReplicator, ServerReplicator

## Description

Each `NetworkReplicator` corresponds to a single network connection between
two peers and serializes, transmits, receives, and applies the stream of data
model changes (new instances, property and attribute changes, event
invocations, and instance removals) that keeps those peers in sync. It is the
base class for the two concrete replicators: a [`Class.ServerReplicator`](ServerReplicator.md) runs
on the server and replicates between the server and the connected client,
while a [`Class.ClientReplicator`](ClientReplicator.md) runs on a client and replicates between that
client and the server. A `NetworkReplicator` is created and managed by the
engine automatically as clients connect and disconnect, and is not
instantiated or manipulated by creator scripts.

## Methods

### NetworkReplicator:GetPlayer

Returns the player that is connected to the NetworkReplicator.

Returns the [`Class.Player`](Player.md) associated with the connection that this
`NetworkReplicator` serves. On a [`Class.ServerReplicator`](ServerReplicator.md), this is the
remote client's player; on a [`Class.ClientReplicator`](ClientReplicator.md) it is the local
player. Returns `nil` if the replicator has no target player, such as
before the connection has been assigned a player or after it has been torn
down.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Network, Players

**Returns**

- `Instance` — The [`Class.Player`](Player.md) associated with this `NetworkReplicator` connection, or `nil` if the replicator has no target player.
