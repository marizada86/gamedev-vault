---
title: "NetworkServer"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/NetworkServer.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/NetworkServer.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/NetworkServer
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9744840446176fdc3e0dc2a8610b1ce437c6988fe99325321dfa3f9b31fc7ff4
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# NetworkServer

A server-side service that manages all [`Class.NetworkReplicator`](NetworkReplicator.md) instances and
handles incoming client connections.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** NetworkPeer
- **Tags:** NotCreatable, Service, NotReplicated

## Description

The [`Class.NetworkServer`](NetworkServer.md) stores all the [`Class.NetworkReplicator`](NetworkReplicator.md) in the game
and handles all connections. [`Class.NetworkPeer:SetOutgoingKBPSLimit()`](NetworkPeer.md) can be
used to imitate latency while using Start Server.

## Methods

### NetworkServer:EncryptStringForPlayerId

Encrypts a string with the session key of the connection belonging to the
player with the given `playerId`, returning the ciphertext.

Encrypts `toEncrypt` using the per-session encryption key of the connected
player whose [`Class.Player.UserId`](Player.md) equals `playerId`, then returns the
ciphertext. Only that player's client can decrypt the result.

This supports the encrypted-assets workflow: the server session-encrypts
an asset encryption key for a single player, and that client decrypts and
registers it through
[`Class.ContentProvider:RegisterSessionEncryptedAsset()`](ContentProvider.md) (or
[`Class.ContentProvider:RegisterDefaultSessionKey()`](ContentProvider.md)), so the raw key is
never transmitted in plain text.

Returns an empty string when no player with the given `playerId` is
currently connected.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Network

**Parameters**

- `toEncrypt` (`string`) — The plain text string to encrypt, typically an asset encryption key.
- `playerId` (`int64`) — The [`Class.Player.UserId`](Player.md) of the connected player whose session key is used to encrypt the string.

**Returns**

- `string` — The session-encrypted string, or an empty string if no player with the given `playerId` is currently connected.
