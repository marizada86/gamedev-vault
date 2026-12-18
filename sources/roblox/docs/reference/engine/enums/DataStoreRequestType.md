---
title: "DataStoreRequestType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/DataStoreRequestType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/DataStoreRequestType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/DataStoreRequestType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 94df564b7f4d804a933578baa088621b5543338b9256bd2e3878df7598ce285a
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DataStoreRequestType

Indicates the type of data store request being made.

- **Kind:** enum

## Description

Categorizes data store operations for use with
[`Class.DataStoreService:GetRequestBudgetForRequestType()`](../classes/DataStoreService.md), which returns the
remaining per-server request budget for a given category.

The enum contains two sets of values. The **legacy** values (`GetAsync`,
`SetIncrementAsync`, `UpdateAsync`, `GetSortedAsync`,
`SetIncrementSortedAsync`, `OnUpdate`, `ListAsync`, `GetVersionAsync`, and
`RemoveVersionAsync`) should not be used. The **modern** values
(`StandardRead`, `StandardWrite`, `StandardList`, `StandardRemove`,
`OrderedRead`, `OrderedWrite`, `OrderedList`, and `OrderedRemove`) correspond
to the newer [`Class.DataStore`](../classes/DataStore.md) and [`Class.OrderedDataStore`](../classes/OrderedDataStore.md) API families that
use universe-level and per-server limits.

## Items

- **GetAsync** (value 0) — Refers to [`GetAsync()`](../classes/GlobalDataStore.md) and the read of [`UpdateAsync()`](../classes/GlobalDataStore.md).
- **SetIncrementAsync** (value 1) — Refers to [`SetAsync()`](../classes/DataStore.md), [`IncrementAsync()`](../classes/DataStore.md), [`RemoveAsync()`](../classes/DataStore.md), and the write of [`UpdateAsync()`](../classes/DataStore.md) when it returns a non-`nil` value.
- **UpdateAsync** (value 2) — Refers to [`UpdateAsync()`](../classes/GlobalDataStore.md).
- **GetSortedAsync** (value 3) — Refers to [`GetSortedAsync()`](../classes/OrderedDataStore.md).
- **SetIncrementSortedAsync** (value 4) — Refers to [`SetAsync()`](../classes/OrderedDataStore.md) [`IncrementAsync()`](../classes/OrderedDataStore.md), [`RemoveAsync()`](../classes/OrderedDataStore.md), and the write of [`UpdateAsync()`](../classes/OrderedDataStore.md) while using an [`Class.OrderedDataStore`](../classes/OrderedDataStore.md).
- **OnUpdate** (value 5) — Refers to [`OnUpdate()`](../classes/GlobalDataStore.md).
- **ListAsync** (value 6) — Refers to [`ListKeysAsync()`](../classes/DataStore.md) and [`ListVersionsAsync()`](../classes/DataStore.md).
- **GetVersionAsync** (value 7) — Refers to [`GetVersionAsync()`](../classes/DataStore.md).
- **RemoveVersionAsync** (value 8) — Refers to [`RemoveVersionAsync()`](../classes/DataStore.md).
- **StandardRead** (value 9) — Refers to [`GetAsync()`](../classes/DataStore.md), [`GetVersionAsync()`](../classes/DataStore.md), [`GetVersionAtTimeAsync()`](../classes/DataStore.md), and the read of [`UpdateAsync()`](../classes/DataStore.md) for [`DataStore`](../classes/DataStore.md).
- **StandardWrite** (value 10) — Refers to [`SetAsync()`](../classes/DataStore.md), [`IncrementAsync()`](../classes/DataStore.md), and the write of [`UpdateAsync()`](../classes/DataStore.md) for [`DataStore`](../classes/DataStore.md).
- **StandardList** (value 11) — Refers to [`ListDataStoresAsync()`](../classes/DataStoreService.md), and [`ListKeysAsync()`](../classes/DataStore.md) and [`ListVersionsAsync()`](../classes/DataStore.md) for [`DataStore`](../classes/DataStore.md).
- **StandardRemove** (value 12) — Refers to [`RemoveAsync()`](../classes/DataStore.md) for [`DataStore`](../classes/DataStore.md).
- **OrderedRead** (value 13) — Refers to [`GetAsync()`](../classes/OrderedDataStore.md) and the read of [`UpdateAsync()`](../classes/OrderedDataStore.md) for [`OrderedDataStore`](../classes/OrderedDataStore.md).
- **OrderedWrite** (value 14) — Refers to [`SetAsync()`](../classes/OrderedDataStore.md), [`IncrementAsync()`](../classes/OrderedDataStore.md), and the write of [`UpdateAsync()`](../classes/OrderedDataStore.md) for [`OrderedDataStore`](../classes/OrderedDataStore.md).
- **OrderedList** (value 15) — Refers to [`GetSortedAsync()`](../classes/OrderedDataStore.md) for [`OrderedDataStore`](../classes/OrderedDataStore.md). GetRequestBudgetForRequestType()`with this enum will return`0`.
- **OrderedRemove** (value 16) — Refers to [`RemoveAsync()`](../classes/OrderedDataStore.md) for [`OrderedDataStore`](../classes/OrderedDataStore.md).
