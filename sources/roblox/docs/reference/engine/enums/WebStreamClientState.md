---
title: "WebStreamClientState"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/WebStreamClientState.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/WebStreamClientState.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/WebStreamClientState
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 645da76cd95d49c3ad93891d67da092946ed6bd06416c57d1a01d2fa067531e1
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# WebStreamClientState

WebStreamClientState indicates the current state of a WebStreamClient object.

- **Kind:** enum

## Description

`WebStreamClientState` describes the lifecycle state of a
[`Class.WebStreamClient`](../classes/WebStreamClient.md) connection, readable through the
[`Class.WebStreamClient.ConnectionState`](../classes/WebStreamClient.md) property.

A newly created [`Class.WebStreamClient`](../classes/WebStreamClient.md) begins in the `Connecting` state. On a
successful handshake the state advances to `Open`, after which messages can be
received (and sent, for WebSocket connections). The connection terminates in
either `Closed` (clean shutdown) or `Error` (unrecoverable failure). Listening
to the [`Class.WebStreamClient.Opened`](../classes/WebStreamClient.md), [`Class.WebStreamClient.Closed`](../classes/WebStreamClient.md), and
[`Class.WebStreamClient.Error`](../classes/WebStreamClient.md) events is the recommended way to react to these
transitions.

## Items

- **Connecting** (value 0) — The client has sent a request to connect with the server and is waiting for a response.
- **Open** (value 1) — The client is connected to the server, allowing for data to be streamed between the server and client.
- **Error** (value 2) — An unrecoverable error has occured while setting up the connection orduring the connection lifetime, cutting off the stream.
- **Closed** (value 3) — The connection has run to completion without issues, either closed naturally by the server or manually by the user.
