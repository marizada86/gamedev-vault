---
title: "ActuatorRelativeTo"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ActuatorRelativeTo.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ActuatorRelativeTo.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ActuatorRelativeTo
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f6911849b20e73c07acb0cc1cdf3c45203c46218754abc340c11c473ba966e3d
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ActuatorRelativeTo

Determines the coordinate frame in which a mover constraint's directional
properties are expressed.

- **Kind:** enum

## Description

Determines the coordinate frame in which a mover constraint's directional
properties — such as force, velocity, or torque vectors — are interpreted.
Used by the [`Class.VectorForce.RelativeTo`](../classes/VectorForce.md), [`Class.LinearVelocity.RelativeTo`](../classes/LinearVelocity.md),
[`Class.Torque.RelativeTo`](../classes/Torque.md), and [`Class.AngularVelocity.RelativeTo`](../classes/AngularVelocity.md) properties,
as well as [`Class.AlignPosition.ForceRelativeTo`](../classes/AlignPosition.md). When set to
[`Attachment0`](ActuatorRelativeTo.md) or
[`Attachment1`](ActuatorRelativeTo.md), the direction rotates with the
referenced attachment's orientation; when set to
[`World`](ActuatorRelativeTo.md), it remains fixed in world space.

## Items

- **Attachment0** (value 0) — The directional property is interpreted in the local coordinate frame of [`Attachment0`](../classes/Constraint.md), rotating with its parent part.
- **Attachment1** (value 1) — The directional property is interpreted in the local coordinate frame of [`Attachment1`](../classes/Constraint.md), rotating with its parent part.
- **World** (value 2) — The directional property is interpreted in world-space coordinates, remaining constant regardless of part orientation.
