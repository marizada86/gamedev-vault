---
title: "CreateContentResult"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/CreateContentResult.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/CreateContentResult.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/CreateContentResult
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ff1d5ba4246abe827df33bccf476a70e670e2d2e5d5121f2a2bd0ea32c0901d8
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CreateContentResult

Indicates the result of a [`Class.AssetService:CreateDataModelContentAsync()`](../classes/AssetService.md)
call.

- **Kind:** enum

## Description

Returned as the first value in the tuple from
[`Class.AssetService:CreateDataModelContentAsync()`](../classes/AssetService.md), which creates a
`DataModel`-scoped runtime content object at runtime. A value of
[`Success`](CreateContentResult.md) means the content was created and
stored successfully; any other value describes why the operation failed.

## Items

- **Success** (value 1) — The content object was created and stored successfully.
- **PermissionDenied** (value 2) — The user does not have the required permissions to perform this operation.
- **UploadFailed** (value 3) — Asset failed to upload.
- **StorageLimitExceeded** (value 4) — The storage budget limit for [`Class.DataModel`](../classes/DataModel.md)-scoped content was exceeded.
- **Unknown** (value 5) — An unknown error occurred.
