---
title: "WeldConstraintPreserve"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/WeldConstraintPreserve.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/WeldConstraintPreserve.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/WeldConstraintPreserve
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b4700b65fb5164b8c9ca9a6ea894918625c2feac64d055c08c404a8bc6372612
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# WeldConstraintPreserve

Controls which [`WeldConstraints`](../classes/WeldConstraint.md) are included in the
recommendation table returned by
[`Class.GeometryService:CalculateConstraintsToPreserve()`](../classes/GeometryService.md).

- **Kind:** enum

## Description

Controls which [`WeldConstraints`](../classes/WeldConstraint.md) are included in the
recommendation table returned by
[`Class.GeometryService:CalculateConstraintsToPreserve()`](../classes/GeometryService.md) after a solid
modeling operation such as [`Class.GeometryService:UnionAsync()`](../classes/GeometryService.md),
[`Class.GeometryService:SubtractAsync()`](../classes/GeometryService.md), or
[`Class.GeometryService:IntersectAsync()`](../classes/GeometryService.md). Pass this enum as the
`weldConstraintPreserve` key inside the `options` dictionary argument to that
method. The default value used when no option is specified is
[`Enum.WeldConstraintPreserve.Touching`](WeldConstraintPreserve.md).

## Items

- **All** (value 0) — All [`WeldConstraints`](../classes/WeldConstraint.md) will be returned in the recommended table.
- **None** (value 1) — [`WeldConstraints`](../classes/WeldConstraint.md) will be ignored and not returned in the recommended table.
- **Touching** (value 2) — Only [`WeldConstraints`](../classes/WeldConstraint.md) that connect touching parts in the performed operation will be returned in the recommended table.
