---
title: "SortDirection"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/SortDirection.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/SortDirection.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/SortDirection
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9baac4f4e570d7408d665d4d58248f093e7edb339252b4ad5d0bb20a4abe6e1d
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SortDirection

Controls whether results are ordered from lowest to highest or from highest to
lowest.

- **Kind:** enum

## Description

Controls the ordering direction of results returned by APIs that support
sorted retrieval, such as [`Class.DataStore:ListVersionsAsync()`](../classes/DataStore.md) and
[`Class.MemoryStoreSortedMap:GetRangeAsync()`](../classes/MemoryStoreSortedMap.md). Pass
[`Enum.SortDirection.Ascending`](SortDirection.md) to receive items ordered from lowest to highest
(or oldest to newest), and [`Enum.SortDirection.Descending`](SortDirection.md) to receive them
from highest to lowest (or newest to oldest).

## Items

- **Ascending** (value 0) — Orders results from lowest to highest value, or from oldest to newest entry.
- **Descending** (value 1) — Orders results from highest to lowest value, or from newest to oldest entry.
