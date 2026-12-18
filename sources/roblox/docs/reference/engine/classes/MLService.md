---
title: "MLService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/MLService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/MLService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/MLService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: df897a3322c307cbf10104b40adfdcea682526d7a94eb7a63506c16c925f56fd
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# MLService

A service that runs in-engine machine learning inference by loading model
bundles and creating inference sessions.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated

## Description

`MLService` loads machine learning model bundles and produces
[`Class.MLSession`](MLSession.md) objects used to run inference on the client. It fetches a
model asset and constructs a neural network session from the downloaded
bundle, which the returned [`Class.MLSession`](MLSession.md) then executes.

## Methods

### MLService:CreateSessionAsync

Creates an [`Class.MLSession`](MLSession.md) for the model bundle identified by the given
asset ID.

Fetches the model bundle identified by `assetId`, constructs a neural
network session from it, and resolves with a [`Class.MLSession`](MLSession.md) wrapping
that session. As a yield function, it returns only once the model has been
downloaded and the session created; if the asset cannot be fetched or the
bundle is invalid, it raises an error instead of returning a session.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `assetId` (`string`) — The asset ID of the model bundle to load.

**Returns**

- `MLSession` — An [`Class.MLSession`](MLSession.md) created from the loaded model bundle.
