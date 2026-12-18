---
title: "TableMajorAxis"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/TableMajorAxis.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/TableMajorAxis.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/TableMajorAxis
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f00ca2a7fc0b863207c0cf27249ca540a97bbec12b1d18f17152e33bd03352e8
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TableMajorAxis

Used by [`Class.UITableLayout.MajorAxis`](../classes/UITableLayout.md) to decide whether direct siblings are
rows or columns.

- **Kind:** enum

## Description

Used to indicate whether the direct siblings of a [`Class.UITableLayout`](../classes/UITableLayout.md) are
considered the rows or the columns. The children of the direct siblings are
the columns or rows, respectively.

## Items

- **RowMajor** (value 0) — The direct siblings are considered rows.
- **ColumnMajor** (value 1) — The direct siblings are considered columns.
