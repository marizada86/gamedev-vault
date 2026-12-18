---
title: "RopeConstraint"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/RopeConstraint.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/RopeConstraint.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/RopeConstraint
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5c71d826e696875cc2f1c7b2638ce7106bc112c317ef92026c5b91cb85d24f0b
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# RopeConstraint

Simulates rope dynamics, preventing two attachments from separating further
than a defined length.

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** Constraint

## Description

A **RopeConstraint** prevents two attachments from separating further than a
defined [`Length`](RopeConstraint.md). The attachments can move closer
together than this length and both can freely rotate. This constraint can also
be powered to behave as a motorized winch.

When configuring this constraint, it may be helpful to study
[Roblox Units](../../../physics/units.md) to understand how Roblox units
compare to metric units.

###### Winch

If a rope's [`WinchEnabled`](RopeConstraint.md) property is
enabled, it attempts to translate the attachments to a set separation
specified by [`WinchTarget`](RopeConstraint.md), effectively the
target length of the rope in studs. This translation is controlled by
[`WinchSpeed`](RopeConstraint.md),
[`WinchResponsiveness`](RopeConstraint.md), and
[`WinchForce`](RopeConstraint.md).

Note that [`WinchSpeed`](RopeConstraint.md) must be a **positive**
value, used to either contract or extend the rope length to
[`WinchTarget`](RopeConstraint.md). Setting a negative speed will
revert to 0, not reverse the winch servo direction.

## Properties

### RopeConstraint.CurrentDistance

The current distance between the constraint's
[`Attachments`](Attachment.md).

The current distance between the constraint's
[`Attachments`](Attachment.md).

- **Type:** `float`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Derived
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### RopeConstraint.Length

The maximum distance apart the two [`Attachments`](Attachment.md) can be.

The maximum distance apart the two [`Attachments`](Attachment.md) can be.
Measured in studs.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Rope
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### RopeConstraint.Restitution

Elasticity of the [`Attachments`](Attachment.md) connected by the
constraint when reaching the maximum defined
[`Length`](RopeConstraint.md). Constrained between 0 and 1.

Elasticity of the [`Attachments`](Attachment.md) connected by the
constraint when reaching the maximum defined
[`Length`](RopeConstraint.md). Constrained between 0 and 1.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Rope
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### RopeConstraint.Thickness

The visualized thickness of the [`Class.RopeConstraint`](RopeConstraint.md).

The visualized thickness of the [`Class.RopeConstraint`](RopeConstraint.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### RopeConstraint.WinchEnabled

Enables the winch motor.

Enables the winch motor which has the effect or reeling in/out the length
of the rope to [`WinchTarget`](RopeConstraint.md).

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Rope
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### RopeConstraint.WinchForce

The maximum force that the winch motor can apply.

The maximum force that the winch motor can apply.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Winch
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### RopeConstraint.WinchResponsiveness

The sharpness of the winch motor in reaching the
[`WinchTarget`](RopeConstraint.md).

The sharpness of the winch motor in reaching the
[`WinchTarget`](RopeConstraint.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Winch
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### RopeConstraint.WinchSpeed

A positive desired velocity at which the winch motor changes the rope
length.

A positive desired velocity at which the winch motor changes the rope
length.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Winch
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### RopeConstraint.WinchTarget

The target length for the winch motor.

The target length for the winch motor.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Winch
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true
