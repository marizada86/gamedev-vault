---
title: "SpringConstraint"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/SpringConstraint.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/SpringConstraint.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/SpringConstraint
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 11d205fc39228d79ddf0bbec64313309c0b7fbd97883b8b8b91b5863ba57e320
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SpringConstraint

Simulates spring and damper behavior between two attachments.

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** Constraint

## Description

A **SpringConstraint** applies a force to its [`Attachments`](Attachment.md)
based on spring and damper behavior. This constraint, along with a
[`Class.CylindricalConstraint`](CylindricalConstraint.md), is ideal for building vehicle suspension.

Note that if this constraint attaches one part (**A**) to another part (**B**)
that is anchored or connected to an anchored part (**Z**), part **A** will not
be locally simulated when interacting with a player.

When configuring this constraint, it may be helpful to study
[Roblox Units](../../../physics/units.md) to understand how Roblox units
compare to metric units.

###### Free Length

[`FreeLength`](SpringConstraint.md) defines the natural resting
length of the spring. If the attachments are further apart than the free
length, they are forced together; if the attachments are closer together than
the free length, they are forced apart.

###### Damping

The [`Damping`](SpringConstraint.md) value controls how fast the
spring's oscillation dies down. A value of 0 allows the spring to oscillate
endlessly, while higher values bring the spring to a rest more quickly.

###### Stiffness

[`Stiffness`](SpringConstraint.md) sets the strength of the spring.
Higher values create a spring that responds with more force when its
attachments are closer together or further apart than
[`FreeLength`](SpringConstraint.md).

###### Limits

Enabling the [`LimitsEnabled`](SpringConstraint.md) property
exposes the [`MinLength`](SpringConstraint.md) and
[`MaxLength`](SpringConstraint.md) values for setting the minimum
and maximum length of the spring. If the spring's attachments reach these
limits, they stop moving apart from one another without restitution.

## Properties

### SpringConstraint.Coils

The number of coils visualized on the [`Class.SpringConstraint`](SpringConstraint.md).

The number of coils visualized on the [`Class.SpringConstraint`](SpringConstraint.md). This can
only be set between 0 and 8.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### SpringConstraint.CurrentLength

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

### SpringConstraint.Damping

Damping constant for the [`Class.SpringConstraint`](SpringConstraint.md). Multiplied to the
velocity of the constraint's [`Attachments`](Attachment.md) to reduce the
spring force applied.

Damping constant for the [`Class.SpringConstraint`](SpringConstraint.md). Multiplied to the
velocity of the constraint's [`Attachments`](Attachment.md) to reduce the
spring force applied.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Spring
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### SpringConstraint.FreeLength

Natural resting length of the spring.

Natural resting length of the spring.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Spring
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### SpringConstraint.LimitsEnabled

Sets whether the [`Class.SpringConstraint`](SpringConstraint.md) enforces a minimum and maximum
length.

Sets whether the [`Class.SpringConstraint`](SpringConstraint.md) enforces a minimum and maximum
length. If the constraint's [`Attachments`](Attachment.md) reach these
limits, they will simply stop moving apart from one another without
restitution. If you need restitution or elasticity at the ends of the
range of motion, you can combine a [`Class.SpringConstraint`](SpringConstraint.md) with another
constraint that allows restitution at the end of its range, such as a
[`Class.PrismaticConstraint`](PrismaticConstraint.md) or [`Class.RopeConstraint`](RopeConstraint.md).

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Spring
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### SpringConstraint.MaxForce

The maximum force the [`Class.SpringConstraint`](SpringConstraint.md) can apply on its
[`Attachments`](Attachment.md).

The maximum force the [`Class.SpringConstraint`](SpringConstraint.md) can apply on its
[`Attachments`](Attachment.md). Some spring systems can give rise to
forces that grow fast leading to instability. In such cases it is
recommended to set MaxForce to a reasonable value.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Spring
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### SpringConstraint.MaxLength

The maximum separation the SpringConstraint will allow if
[`LimitsEnabled`](SpringConstraint.md) is true.

The maximum separation the [`Class.SpringConstraint`](SpringConstraint.md) will allow if
[`LimitsEnabled`](SpringConstraint.md) is true.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Limits
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### SpringConstraint.MinLength

The minimum separation the SpringConstraint will allow if
[`LimitsEnabled`](SpringConstraint.md) is true.

The minimum separation the [`Class.SpringConstraint`](SpringConstraint.md) will allow if
[`LimitsEnabled`](SpringConstraint.md) is true.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Limits
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### SpringConstraint.Radius

The visualized radius of the spring's coils.

The visualized radius of the spring's coils.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### SpringConstraint.Stiffness

The strength of the spring. The higher this value the more force will be
applied when the attachments are separated a different length than the
[`FreeLength`](SpringConstraint.md).

The strength of the spring. The higher this value the more force will be
applied when the attachments are separated a different length than the
[`FreeLength`](SpringConstraint.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Spring
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### SpringConstraint.Thickness

The visualized thickness of the spring's coils.

The visualized thickness of the spring's coils.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true
