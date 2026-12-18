---
title: "StudioPlaceUpdateFailureReason"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/StudioPlaceUpdateFailureReason.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/StudioPlaceUpdateFailureReason.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/StudioPlaceUpdateFailureReason
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 693724aac660bd33eeb98fb431837045c6e443f823bb16a78d6f6f7d49ff38d2
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# StudioPlaceUpdateFailureReason

Describes why a place publish or update operation failed in Roblox Studio.

- **Kind:** enum

## Description

Describes why a place publish or update operation failed in Roblox Studio.
This enum is passed as the `reason` parameter of the `GamePublishFinished`
event when `success` is `false`.

## Items

- **Other** (value 0) — The place publish or update failed for an unspecified or generic reason.
- **TeamCreateConflict** (value 1) — The place publish failed because a Team Create server currently holds a lock on the place.
