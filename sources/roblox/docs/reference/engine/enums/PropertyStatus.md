---
title: "PropertyStatus"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/PropertyStatus.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/PropertyStatus.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/PropertyStatus
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3d840df46dc31737fb32bc02442934f7aa865744ce26ffebc644745688c25ff7
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PropertyStatus

Indicates the validation state of a property as displayed in Roblox Studio's
Properties panel.

- **Kind:** enum

## Description

Indicates the validation state of a property as displayed in Roblox Studio's
Properties panel. This enum is returned by the `PropertyStatusStudio` property
on [`Class.Instance`](../classes/Instance.md) and by `GetOverrideStatus()` on [`Class.MaterialService`](../classes/MaterialService.md) to
communicate whether a property's current value is valid, has a recoverable
issue, or is in an error state.

## Items

- **Ok** (value 0) — The property value is valid; no status indicator is shown in Studio.
- **Warning** (value 1) — The property value has a recoverable issue; Studio displays a warning indicator on the instance.
- **Error** (value 2) — The property value is invalid and cannot be resolved; Studio displays an error indicator on the instance.
