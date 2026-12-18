---
title: "BodyThrust"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/BodyThrust.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/BodyThrust.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/BodyThrust
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 54dab08d7a31d81358a05d105861bbc3747d887c8160462091f14afc44a55ace
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# BodyThrust

Applies a constant force to an object at a specific point.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** BodyMover
- **Tags:** Deprecated
- **Deprecated:** This object is deprecated and should not be used for new work. Use
[`Class.VectorForce`](VectorForce.md) instead, and see the
[legacy conversion notes](../../../physics/mover-constraints.md#legacy-mover-conversion).

## Description

The `BodyThrust` object applies a force relative to the assembly to which it
is parented at a specific location. It behaves similar to a [`Class.BodyForce`](BodyForce.md)
except that this object's force applies at a specific point
([`Location`](BodyThrust.md)), allowing you to exert a torque
(rotational force). To apply a force dynamically so that an assembly maintains
a constant angular velocity, use a [`Class.BodyAngularVelocity`](BodyAngularVelocity.md) instead. To
apply a force dynamically so that an assembly maintains a constant orientation
(angular position), use a [`Class.BodyGyro`](BodyGyro.md).

## Properties

### BodyThrust.Force

Determines the amount of force exerted on each axis relative to the
assembly.

This property determines the amount of force exerted on each axis relative
to the assembly. The force is exerted at the
[`Location`](BodyThrust.md) which is also relative to the
assembly.

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Goals
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics

### BodyThrust.force

- **Type:** `Vector3`
- **Tags:** NotReplicated, Deprecated
- **Deprecated:** This property is a deprecated variant of [`Force`](BodyThrust.md)
which should be used instead.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Goals
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Physics

### BodyThrust.Location

Determines the relative position where the [`Force`](BodyThrust.md)
is exerted.

This property determines the relative position where the
[`Force`](BodyThrust.md) is exerted. This is the primary means for
turning force into torque.

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Goals
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics

### BodyThrust.location

- **Type:** `Vector3`
- **Tags:** NotReplicated, Deprecated
- **Deprecated:** This property is a deprecated variant of [`Class.BodyThrust.Location`](BodyThrust.md) which
should be used instead.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Goals
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Physics
