---
title: "AssetFetchStatus"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AssetFetchStatus.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AssetFetchStatus.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AssetFetchStatus
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 03e0860db6eab12225f0daea64e2053ea6bd15a6949004d41c8772cea0b46dee
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AssetFetchStatus

Describes the download state of an asset requested through
[`Class.ContentProvider`](../classes/ContentProvider.md).

- **Kind:** enum

## Description

Describes the download state of an asset requested through
[`Class.ContentProvider`](../classes/ContentProvider.md). Every content ID has exactly one status at any given
time, transitioning from [`Enum.AssetFetchStatus.None`](AssetFetchStatus.md) (never requested) to
[`Enum.AssetFetchStatus.Loading`](AssetFetchStatus.md) (fetch in progress) and finally to a terminal
state of [`Enum.AssetFetchStatus.Success`](AssetFetchStatus.md), [`Enum.AssetFetchStatus.Failure`](AssetFetchStatus.md), or
[`Enum.AssetFetchStatus.TimedOut`](AssetFetchStatus.md).

Query the current status with [`Class.ContentProvider:GetAssetFetchStatus()`](../classes/ContentProvider.md)
and listen for transitions with
[`Class.ContentProvider:GetAssetFetchStatusChangedSignal()`](../classes/ContentProvider.md).

## Items

- **Success** (value 0) — The asset loaded successfully.
- **Failure** (value 1) — The asset failed to load successfully. Subsequent attempts are likely to fail; there may be something wrong with the [`Content`](../datatypes/Content.md) string.
- **None** (value 2) — The engine has no information about this asset. The engine never tried to load it.
- **Loading** (value 3) — The engine is in the middle of trying to load this asset.
- **TimedOut** (value 4) — The engine tried to load this asset but timed out. Future attempts to load may succeed.
