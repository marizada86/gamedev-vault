---
title: "VelocityConstraintMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/VelocityConstraintMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/VelocityConstraintMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/VelocityConstraintMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8f90663138ebe3095aa745964384f8583fd78d1fb83d420a209fc244f86a1ac3
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# VelocityConstraintMode

The velocity constraint mode property controls how the linear velocity of the
attachment(s) is constrained.

- **Kind:** enum

## Description

The velocity constraint mode sets how the attachment velocity is constrained.
The velocity can be constrained to a line, a plane or a vector. See each mode
for more details.

## Items

- **Line** (value 0) — The velocity component in the direction of the line is constrained to the specified value. The line direction is based on the [`RelativeTo`](../classes/LinearVelocity.md) property: - [`Attachment0`](ActuatorRelativeTo.md) - The line direction is the   primary axis of [`Attachment0`](../classes/Constraint.md). - [`Attachment1`](ActuatorRelativeTo.md) - The line direction is the   primary axis of [`Attachment1`](../classes/Constraint.md). - [`World`](ActuatorRelativeTo.md) - The line direction must be specified.
- **Plane** (value 1) — The velocity components in the plane are constrained to the specified values. The plane tangents are based on the [`RelativeTo`](../classes/LinearVelocity.md) property: - [`Attachment0`](ActuatorRelativeTo.md) - The plane tangents are the two   axes of [`Attachment0`](../classes/Constraint.md). - [`Attachment1`](ActuatorRelativeTo.md) - The plane tangents are the two   axes of [`Attachment1`](../classes/Constraint.md). - [`World`](ActuatorRelativeTo.md) - The two plane tangents must be   specified
- **Vector** (value 2) — The velocity components must be equal to the vector components specified. The coordinate system of the vector is based on the [`RelativeTo`](../classes/LinearVelocity.md) property: - [`Attachment0`](ActuatorRelativeTo.md) - The vector components are in the   coordinate system defined by the axes of   [`Attachment0`](../classes/Constraint.md). - [`Attachment1`](ActuatorRelativeTo.md) - The vector components are in the   coordinate system defined by the axes of   [`Attachment1`](../classes/Constraint.md). - [`World`](ActuatorRelativeTo.md) - The coordinate system is in the world   and the vector components must be specified.
