---
title: "CreatorTypeFilter"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/CreatorTypeFilter.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/CreatorTypeFilter.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/CreatorTypeFilter
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7f3733eb597f0df923b0b1f224b3f343cf3ea3f0898b4894199f136578b1c8de
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CreatorTypeFilter

Specifies which creator type to include when filtering catalog search results
in [`Datatype.CatalogSearchParams`](../datatypes/CatalogSearchParams.md).

- **Kind:** enum

## Description

Specifies which creator type to include when filtering catalog search results.
Used with the [`Datatype.CatalogSearchParams.CreatorType`](../datatypes/CatalogSearchParams.md) property to narrow
results to items made by individual users, groups, or any creator. The default
value of [`Datatype.CatalogSearchParams.CreatorType`](../datatypes/CatalogSearchParams.md) is
[`Enum.CreatorTypeFilter.All`](CreatorTypeFilter.md).

## Items

- **User** (value 0) — Limits catalog search results to items created by individual users.
- **Group** (value 1) — Limits catalog search results to items created by groups.
- **All** (value 2) — Includes items from all creator types; no filtering by creator is applied.
