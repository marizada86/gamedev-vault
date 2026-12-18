---
title: "BodyForce"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/BodyForce.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/BodyForce.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/BodyForce
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3f41dbcdb2549e528d61a6c1208f46ae9702257a77dc165a5218327d043e8f12
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# BodyForce

Applies a constant force to an object.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** BodyMover
- **Tags:** Deprecated
- **Deprecated:** This object is deprecated and should not be used for new work. Use
[`Class.VectorForce`](VectorForce.md) instead, and see the
[legacy conversion notes](../../../physics/mover-constraints.md#legacy-mover-conversion).

## Description

The `BodyForce` object applies (or exerts) a force on the assembly to which it
is parented. If the magnitude of such a force is great enough, assemblies can
begin to accelerate. The force is determined by the
[`Force`](BodyForce.md) property, and is defined on the three world
axes.

A `BodyForce` alone cannot apply a torque (it cannot cause the parent to
rotate on its own). To apply a force at a specific point or apply forces
relative to the orientation of the assembly, use a [`Class.BodyThrust`](BodyThrust.md) instead.

## Properties

### BodyForce.Force

Determines the force exerted on each axis.

This property determines the magnitude of force exerted on each axis,
relative to the world.

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Goals
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics

### BodyForce.force

Determines the amount of force applied on each axis.

A deprecated variant of [`Class.BodyForce.Force`](BodyForce.md) that indicates the amount
of force applied on each axis.

- **Type:** `Vector3`
- **Tags:** NotReplicated, Deprecated
- **Deprecated:** This deprecated property is a variant of [`Class.BodyForce.Force`](BodyForce.md) which
should be used instead.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Goals
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Physics
