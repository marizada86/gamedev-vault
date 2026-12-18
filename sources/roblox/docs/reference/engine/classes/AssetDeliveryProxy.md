---
title: "AssetDeliveryProxy"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AssetDeliveryProxy.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AssetDeliveryProxy.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AssetDeliveryProxy
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b677347c287874df4e78cdb58d8fa313cc33289b9043659c52e5b7d7f279f319
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AssetDeliveryProxy

Runs a local HTTP server that serves assets to real devices.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated

## Description

Internal service for remote asset delivery; not intended for game scripts. It
backs the remote hot-reload workflow: [`Class.IncrementalPatchBuilder`](IncrementalPatchBuilder.md) builds a
signed patch and this proxy serves it, along with any overridden assets, over
HTTP to the connected device. The server runs on its own thread and is
controlled through [`Class.AssetDeliveryProxy.StartServer`](AssetDeliveryProxy.md),
[`Class.AssetDeliveryProxy.Interface`](AssetDeliveryProxy.md), and [`Class.AssetDeliveryProxy.Port`](AssetDeliveryProxy.md).

## Properties

### AssetDeliveryProxy.Interface

The network interface address that the asset-delivery HTTP server binds
to.

Sets the local network interface (address) that the proxy's HTTP server
binds to when it starts. Defaults to an empty string. Assigning a value
schedules the server to restart, but a new interface only takes effect
while the server is running — that is, once
[`Class.AssetDeliveryProxy.StartServer`](AssetDeliveryProxy.md) is `true` (it defaults to `false`).

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### AssetDeliveryProxy.Port

The TCP port that the asset-delivery HTTP server listens on.

The TCP port the proxy's HTTP server listens on. Defaults to `0`, which
tells the server to pick an available port automatically. While the server
is running, reading this property returns the port actually in use rather
than the configured value. A new port only takes effect when the server
(re)starts via [`Class.AssetDeliveryProxy.StartServer`](AssetDeliveryProxy.md) (defaults to
`false`).

- **Type:** `int`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### AssetDeliveryProxy.StartServer

Controls whether the asset-delivery HTTP server is running.

Controls whether the proxy's HTTP server is running. Setting it to `true`
schedules the server to start; setting it to `false` stops it. Defaults to
`false`, so the server is off until you enable it. Because the server only
(re)starts while this is `true`, changes to
[`Class.AssetDeliveryProxy.Interface`](AssetDeliveryProxy.md) and [`Class.AssetDeliveryProxy.Port`](AssetDeliveryProxy.md)
take effect only when this property is `true`.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
