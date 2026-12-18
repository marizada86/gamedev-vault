---
title: "AdFormat"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AdFormat.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AdFormat.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AdFormat
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: dd862f3ef60e4afac6b75c285af9de444e85ea8cec0999d79d7a36c614a7676e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AdFormat

Specifies the format of an ad used with [`Class.AdService`](../classes/AdService.md) methods.

- **Kind:** enum

## Description

Specifies the format of an ad passed to [`Class.AdService`](../classes/AdService.md) methods such as
[`Class.AdService:GetAdAvailabilityNowAsync()`](../classes/AdService.md).

## Items

- **RewardedVideo** (value 0) — A full-screen video ad that plays to completion and rewards the viewer, used as the `adFormat` argument for [`Class.AdService`](../classes/AdService.md) methods.
