---
title: "NetworkClient"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/NetworkClient.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/NetworkClient.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/NetworkClient
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1869f013181d906f55614e2f31bce41f7f8a51591a7eb25b115ca3662e7b4cd4
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# NetworkClient

A service that manages a network connection's properties server.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** NetworkPeer
- **Tags:** NotCreatable, Service, NotReplicated

## Description

This service is responsible for connecting a client to a server.

## Events

### NetworkClient.ConnectionAccepted

Fired when the client successfully connects to a server. Returns a string
showing the server's IP and port, and the client's
[`Class.ClientReplicator`](ClientReplicator.md).

Fired when the client successfully connects to a server. Returns a string
showing the server's IP and Port, and the client's
[`Class.ClientReplicator`](ClientReplicator.md).

- **security:** None
- **capabilities:** Network

**Parameters**

- `peer` (`string`) — The server's IP and port.
- `replicator` (`Instance`) — The client's [`Class.ClientReplicator`](ClientReplicator.md).

### NetworkClient.ConnectionFailed

Fired if the client fails to connect to the server.

Fired if the client fails to connect to the server.

- **security:** None
- **capabilities:** Network

**Parameters**

- `peer` (`string`) — The server's IP and port.
- `code` (`int`) — The error code representing why the client failed to connect.
