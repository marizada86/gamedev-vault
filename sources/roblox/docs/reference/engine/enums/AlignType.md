---
title: "AlignType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AlignType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AlignType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AlignType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 08e34b2bb4d2536694cac75bb966ced01076045d40ad41bb361f3c781a4231c1
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AlignType

An enum that specifies how the constraint will attempt to align the body
associated with the constraint.

- **Kind:** enum

## Description

An enum that specifies how the constraint will attempt to align the body
associated with the constraint and attachment. Depending on the configuration,
it can be used to align specific axes to be parallel, perpendicular, or to
look at a specific point.

## Items

### Parallel

- **Value:** 0
- **Tags:** Deprecated
- **Deprecated:** Use **PrimaryAxisParallel** instead.

### Perpendicular

- **Value:** 1
- **Tags:** Deprecated
- **Deprecated:** Use **PrimaryAxisPerpendicular** instead.

### PrimaryAxisParallel

Aligns the primary axis to be parallel to the axis given by
[`Class.Constraint.Attachment1`](../classes/Constraint.md).

- **Value:** 2

### PrimaryAxisPerpendicular

Aligns the primary axis to be perpendicular to the axis given by
[`Class.Constraint.Attachment1`](../classes/Constraint.md).

- **Value:** 3

### PrimaryAxisLookAt

Aligns the primary axis to look at the point given by
[`Class.Constraint.Attachment1`](../classes/Constraint.md) or the
[`Class.AlignOrientation.LookAtPosition`](../classes/AlignOrientation.md).

- **Value:** 4

### AllAxes

Aligns all of the axes of [`Class.Constraint.Attachment0`](../classes/Constraint.md) to the axes given
by [`Class.Constraint.Attachment1`](../classes/Constraint.md) or to the target orientation provided by
[`Class.AlignOrientation.PrimaryAxis`](../classes/AlignOrientation.md) and
[`Class.AlignOrientation.SecondaryAxis`](../classes/AlignOrientation.md).

- **Value:** 5
