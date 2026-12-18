---
title: "NegateOperationHiddenHistory"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/NegateOperationHiddenHistory.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/NegateOperationHiddenHistory.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/NegateOperationHiddenHistory
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 561eb055fbccdce41e89e48d4a8bc479a7ba18b886fe10d48a6a4c91e072a861
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# NegateOperationHiddenHistory

Records the CSG combination operation — Union or Intersection — that
previously merged multiple [`Class.NegateOperation`](../classes/NegateOperation.md) parts, allowing the engine
to restore the correct result type when those parts are later separated.

- **Kind:** enum

## Description

Type of the `PreviousOperation` property. Records which CSG combination
produced this [`Class.NegateOperation`](../classes/NegateOperation.md) —
[`Enum.NegateOperationHiddenHistory.NegatedUnion`](NegateOperationHiddenHistory.md) or
[`Enum.NegateOperationHiddenHistory.NegatedIntersection`](NegateOperationHiddenHistory.md) — so the engine can
restore the correct output type when the solid is later separated. Defaults to
[`Enum.NegateOperationHiddenHistory.None`](NegateOperationHiddenHistory.md) when no prior combination history is
recorded.

## Items

- **None** (value 0) — Indicates no previous CSG combination operation is recorded for this [`Class.NegateOperation`](../classes/NegateOperation.md) part. This is the default value of `PreviousOperation`.
- **NegatedUnion** (value 1) — Indicates this [`Class.NegateOperation`](../classes/NegateOperation.md) was previously produced by a Union operation applied to multiple negated parts.
- **NegatedIntersection** (value 2) — Indicates this [`Class.NegateOperation`](../classes/NegateOperation.md) was previously produced by an Intersection operation applied to multiple negated parts.
