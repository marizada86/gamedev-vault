---
title: "CatalogSortAggregation"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/CatalogSortAggregation.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/CatalogSortAggregation.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/CatalogSortAggregation
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1fb1ecab5ed8213b15b9e8d944c0090b17fa5dc3cdfd90b972de2f3993e386c7
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CatalogSortAggregation

Specifies the time window over which catalog items are aggregated when sorting
[`Datatype.CatalogSearchParams`](../datatypes/CatalogSearchParams.md) results.

- **Kind:** enum

## Description

Specifies the time window used to aggregate catalog item data when sorting
search results via [`Datatype.CatalogSearchParams.SortAggregation`](../datatypes/CatalogSearchParams.md). The
selected period determines which sales, popularity, or relevance signals are
counted toward the sort order. [`Enum.CatalogSortAggregation.AllTime`](CatalogSortAggregation.md) is the
default.

## Items

- **Past12Hours** (value 1) — Aggregates catalog data from the past 12 hours when sorting search results.
- **PastDay** (value 2) — Aggregates catalog data from the past day when sorting search results.
- **Past3Days** (value 3) — Aggregates catalog data from the past 3 days when sorting search results.
- **PastWeek** (value 4) — Aggregates catalog data from the past week when sorting search results.
- **PastMonth** (value 5) — Aggregates catalog data from the past month when sorting search results.
- **AllTime** (value 6) — Aggregates catalog data across all time when sorting search results.
