---
title: "CreateAssetResult"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/CreateAssetResult.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/CreateAssetResult.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/CreateAssetResult
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 19495a09978c35d898589fb9fada9b4b866353b4683ded69c303ac8e4b697fad
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CreateAssetResult

Indicates the outcome of a call to [`Class.AssetService:CreateAssetAsync()`](../classes/AssetService.md) or
[`Class.AssetService:CreateAssetVersionAsync()`](../classes/AssetService.md).

- **Kind:** enum

## Description

[`Enum.CreateAssetResult`](CreateAssetResult.md) is returned as the first element of the tuple from
[`Class.AssetService:CreateAssetAsync()`](../classes/AssetService.md) and
[`Class.AssetService:CreateAssetVersionAsync()`](../classes/AssetService.md). It indicates whether the asset
was created or updated successfully, or why the operation failed. On success,
the second tuple element is the new asset ID (for `CreateAssetAsync`) or the
new version number (for `CreateAssetVersionAsync`); on failure, the second
element is a string with additional diagnostic information.

For new code, [`Class.AssetService:CreatePlatformContentAsync()`](../classes/AssetService.md) is recommended
instead. It returns [`Datatype.Content`](../datatypes/Content.md) pinned to the created version and
raises a Structured Error on failure, whose `Code` gives the reason, so it
doesn't use this enum.

## Items

- **Success** (value 1) — The asset was created or updated successfully.
- **PermissionDenied** (value 2) — The caller does not have permission to create or update an asset in the target inventory.
- **UploadFailed** (value 3) — The upload request to the Roblox asset service failed for a reason other than a permission error.
- **Unknown** (value 4) — An unexpected error occurred and the operation could not complete.
