---
title: "WebStreamClient"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/WebStreamClient.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/WebStreamClient.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/WebStreamClient
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d91a8e326eb15220709e2da068da262aa293c30df66c76e8886dbcab1e4ea51e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# WebStreamClient

Maintains a streaming connection.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Object
- **Tags:** NotCreatable, NotReplicated

## Description

Maintains a streaming connection. To process stream events as they arrive,
connect callback functions to each event using
[`Datatype.RBXScriptSignal:Connect()`](../datatypes/RBXScriptSignal.md).

## Properties

### WebStreamClient.ConnectionState

The current [`Enum.WebStreamClientState`](../enums/WebStreamClientState.md) of the client.

The current [`Enum.WebStreamClientState`](../enums/WebStreamClientState.md) of the client.

- **Type:** `WebStreamClientState`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Network

## Methods

### WebStreamClient:Close

Closes the client, aborting the ongoing request.

Closes the client, aborting the ongoing request. If successful, fires the
[`Class.WebStreamClient.Closed`](WebStreamClient.md) event.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Network

**Returns**

- `()`

### WebStreamClient:Send

Enqueues data to be transmitted to the server over the streaming
connection.

Enqueues data to be transmitted to the server over the connection. Only
works on clients created with [`Enum.WebStreamClientType.WebSocket`](../enums/WebStreamClientType.md). For
other client types it does nothing.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Network

**Parameters**

- `data` (`string`) — Text string to send to the server.

**Returns**

- `()`

## Events

### WebStreamClient.Closed

Fires when the streaming connection is closed, either by the server or by
a call to [`Class.WebStreamClient:Close()`](WebStreamClient.md).

Fires when the server closes the connection successfully or the user calls
[`Class.WebStreamClient:Close()`](WebStreamClient.md)

- **security:** None
- **capabilities:** Network

### WebStreamClient.Error

Fires if an error is received while establishing the connection or during
the connection lifetime.

Fires if an error is received while establishing the connection or during
the connection lifetime.

- **security:** None
- **capabilities:** Network

**Parameters**

- `responseStatusCode` (`int`) — The standard HTTP error status code (e.g., 404, 500).
- `errorMessage` (`string`) — A descriptive message containing details about the error.

### WebStreamClient.MessageReceived

Fires each time a message is received from the server.

Fires each time a message is received from the server. The format differs
based on the [`Enum.WebStreamClientType`](../enums/WebStreamClientType.md).

- **security:** None
- **capabilities:** Network

**Parameters**

- `message` (`string`) — The message data payload received from the server stream.

### WebStreamClient.Opened

Fires when the a connection is successfully established between the client
and server, allowing for events to begin streaming.

Fires when the a connection is successfully established between the client
and server, allowing for events to begin streaming. Provides any response
headers in raw format, which can be used for validation.

- **security:** None
- **capabilities:** Network

**Parameters**

- `responseStatusCode` (`int`) — The standard HTTP success status code (e.g., 200).
- `headers` (`string`) — The raw HTTP response headers from the server.
