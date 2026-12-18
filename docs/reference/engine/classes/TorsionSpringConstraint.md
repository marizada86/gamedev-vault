---
title: "TorsionSpringConstraint"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/TorsionSpringConstraint.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/TorsionSpringConstraint.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/TorsionSpringConstraint
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b6c5f64d531e64e7452942b99afbb2be72a689cb0cb2b2434d08d9401ede55d7
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TorsionSpringConstraint

A rotational spring that opposes the angular motion between two axes.

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** Constraint

## Description

A **TorsionSpringConstraint** applies a torque based on a relative angle and a
relative angular velocity. Specifically, torsion springs try to bring two axes
from two parts together in a compliant way.

Correct orientation of a torsion spring's attachments is important. The
constraint will attempt to bring the
[`SecondaryAxis`](Attachment.md) of each attachment into
alignment. When building mechanisms like swinging doors, ensure that the
secondary axes are **perpendicular** to the intended axis of rotation.

When configuring this constraint, it may be helpful to study
[Roblox Units](../../../physics/units.md) to understand how Roblox units
compare to metric units.

###### Damping

The [`Damping`](TorsionSpringConstraint.md) value controls how fast
the spring's oscillation dies down. A value of 0 allows the spring to
oscillate endlessly, while higher values bring the spring to a rest more
quickly.

###### Stiffness

[`Stiffness`](TorsionSpringConstraint.md) sets the torsional
strength of the spring. Higher values create a spring that responds with more
force.

###### Limits

Enabling the [`LimitsEnabled`](TorsionSpringConstraint.md)
property exposes the [`MaxAngle`](TorsionSpringConstraint.md) value
to restrict the spring's range within a cone; it also exposes the
[`Restitution`](TorsionSpringConstraint.md) value which defines
the elasticity of the attachments when they reach their limit.

## Properties

### TorsionSpringConstraint.Coils

The number of coils visualized for the constraint.

This property indicates the number of spring coils for visualization.
Default value is 8.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### TorsionSpringConstraint.CurrentAngle

The current angle, in degrees, of the limiting cone.

The current angle, in degrees, of the torsion spring's limiting cone. The
limiting cone is formed at the position of the constraint's
[`Attachment0`](Constraint.md) around its secondary axis with
an angle equal to [`MaxAngle`](TorsionSpringConstraint.md).

- **Type:** `float`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Derived
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### TorsionSpringConstraint.Damping

Damping constant for the [`Class.TorsionSpringConstraint`](TorsionSpringConstraint.md). Multiplied to
the velocity of the constraint's [`Attachments`](Attachment.md) to reduce
the spring force applied.

Damping constant for the [`Class.TorsionSpringConstraint`](TorsionSpringConstraint.md). Multiplied to
the velocity of the constraint's [`Attachments`](Attachment.md) to reduce
the spring force applied.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Spring
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### TorsionSpringConstraint.LimitEnabled

- **Type:** `boolean`
- **Tags:** Hidden, Deprecated
- **Deprecated:** This property is deprecated. Use
[`LimitsEnabled`](TorsionSpringConstraint.md) instead.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Spring
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### TorsionSpringConstraint.LimitsEnabled

Limits the relative angular motion of the secondary axes of attachments
through a cone constraint.

This property, when enabled, limits the relative angular motion of the
secondary axes of attachments through a cone constraint. The default value
is false.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Spring
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### TorsionSpringConstraint.MaxAngle

The maximum angle of the constraint's limiting cone.

This property determines the maximum angle (in degrees) of the torsion
spring's limiting cone. The limiting cone is formed at the position of the
constraint's [`Attachment0`](Constraint.md) around its
secondary axis with an angle equal to
[`MaxAngle`](TorsionSpringConstraint.md). Default value is 45
degrees.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Limits
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### TorsionSpringConstraint.MaxTorque

The maximum allowable torque provided by the torsion spring.

This property determines the maximum torque supported by the torsion
spring. Defaults to 1000.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Spring
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### TorsionSpringConstraint.Radius

The visualization radius of the spring.

This property indicates the visualization radius of the spring, in studs.
Default value is 0.4.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### TorsionSpringConstraint.Restitution

The restitution coefficient of the cone constraint.

This property defines how elastic [`Attachments`](Attachment.md) connected
by a [`Class.TorsionSpringConstraint`](TorsionSpringConstraint.md) are when they reach the end of the
range specified by [`MaxAngle`](TorsionSpringConstraint.md), when
[`LimitEnabled`](TorsionSpringConstraint.md) is true. The
value defaults to 0 and can be any floating number within the range of 0
and 1.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Limits
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### TorsionSpringConstraint.Stiffness

The torsional stiffness of the spring.

In the absence of damping, this property is proportional to the opposing
torque of the spring. For instance, higher stiffness results in a larger
opposing torque, and smaller stiffness results in a smaller opposing
torque. The larger the torque value, the faster the axes are pushed
together when the relative angle is positive (or away from each other if
the relative angle is negative). The value defaults to 100.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Spring
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true
