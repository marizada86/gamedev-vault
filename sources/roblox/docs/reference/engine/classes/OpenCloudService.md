---
title: "OpenCloudService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/OpenCloudService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/OpenCloudService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/OpenCloudService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: cd2f05208388b264c9e2e3c4e5f7aaa43a010554754cf91a7d016c55d6a56b4a
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# OpenCloudService

Deprecated. Do not use for new work; prefer [`Class.HttpService`](HttpService.md) for
in-experience HTTP requests.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated, Deprecated
- **Deprecated:** This class is deprecated and should not be used for new work. Use
[`Class.HttpService`](HttpService.md) instead and see the
[In-experience HTTP requests guide](../../../cloud-services/http-service.md).

## Description

Deprecated. Do not use for new work; prefer [`Class.HttpService`](HttpService.md) for
in-experience HTTP requests. See the
[In-experience HTTP requests guide](../../../cloud-services/http-service.md).

## Methods

### OpenCloudService:GetApiV1

Returns an [`Class.OpenCloudApiV1`](OpenCloudApiV1.md) object. Always raises an error.

Deprecated. Always raises an error with the message
`"API is not enabled"`.

- **Tags:** Deprecated
- **Deprecated:** This method is deprecated. Do not use it for new work.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Network

**Returns**

- `OpenCloudApiV1`

### OpenCloudService:InvokeAsync

Deprecated. Dispatches a named Open Cloud call and returns its result.

Deprecated. Do not use for new work.

Dispatches a server-side Open Cloud call identified by `version` and
`methodName` with the given `arguments` and optional `headers`, and
returns the response dictionary.

- **Tags:** Yields, Deprecated
- **Deprecated:** This method is deprecated. Do not use it for new work.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Network

**Parameters**

- `version` (`string`) — API version string identifying the call surface.
- `methodName` (`string`) — Name of the Open Cloud method to invoke.
- `arguments` (`Dictionary`) — A dictionary of arguments forwarded with the call.
- `headers` (`Dictionary`, default `nil`) — Optional request headers dictionary.

**Returns**

- `Dictionary` — A dictionary containing the response.
