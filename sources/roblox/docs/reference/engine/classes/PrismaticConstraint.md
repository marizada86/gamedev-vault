---
title: "PrismaticConstraint"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/PrismaticConstraint.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/PrismaticConstraint.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/PrismaticConstraint
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c89d823e2cde15d8e78a96f64ae79d27f0b9457316390349c5391cf782b234da
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PrismaticConstraint

Constraint which creates a rigid joint between two
[`Attachments`](Attachment.md), allowing them to slide along one axis but not
rotate.

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** SlidingBallConstraint

## Description

A **PrismaticConstraint** creates a rigid joint between two
[`Attachments`](Attachment.md), allowing them to slide along one axis but not
rotate. This constrains the attachments so that their **X** axes are collinear
but pointing in opposite directions. It also constrains the attachments so
that their **Y** axes are parallel.

This constraint inherits many properties from [`Class.SlidingBallConstraint`](SlidingBallConstraint.md)
including [`ActuatorType`](SlidingBallConstraint.md),
[`LimitsEnabled`](SlidingBallConstraint.md),
[`Velocity`](SlidingBallConstraint.md), and more. Please refer to
[`Class.SlidingBallConstraint`](SlidingBallConstraint.md) for details on configuring a
[`Class.PrismaticConstraint`](PrismaticConstraint.md).

When configuring this constraint, it may be helpful to study
[Roblox Units](../../../physics/units.md) to understand how Roblox units
compare to metric units.
