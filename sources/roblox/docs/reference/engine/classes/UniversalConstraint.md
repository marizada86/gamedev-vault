---
title: "UniversalConstraint"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/UniversalConstraint.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/UniversalConstraint.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/UniversalConstraint
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a5c8535dfbf89da65ddaa2f2a6bb42dec1318ac1ceebe6e96cfb5522771c162f
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# UniversalConstraint

Ensures two axes on two bodies remain perpendicular.

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** Constraint

## Description

A **UniversalConstraint** ensures two axes on two bodies remain perpendicular.
Contextually, this constraint is more restrictive than a
[`Class.BallSocketConstraint`](BallSocketConstraint.md) but less restrictive than a
[`Class.HingeConstraint`](HingeConstraint.md) by one degree of freedom.

Example applications of this constraint include transmitting power between the
transmission and drive shafts of cars, robotics, and more.

When configuring this constraint, it may be helpful to study
[Roblox Units](../../../physics/units.md) to understand how Roblox units
compare to metric units.

###### Limits

Enabling the [`LimitsEnabled`](UniversalConstraint.md) property
exposes the [`MaxAngle`](UniversalConstraint.md) limit to restrict
tilt within a cone, as well as
[`Restitution`](UniversalConstraint.md) which defines the
elasticity of the attachments when they reach the limit.

## Properties

### UniversalConstraint.LimitsEnabled

Determines whether the angular motion of attachments' primary axes is
limited.

This property, when enabled, limits the relative angular motion of the
primary axes of attachments through a cone constraint. The default value
is false.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Universal
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### UniversalConstraint.MaxAngle

The max angle, in degrees, of the constraint's limiting cone.

This property determines the max angle, in degrees, of the constraint's
limiting cone, formed from [`Attachment0`](Constraint.md) and
its primary axis. The default value is 45 degrees.

In order for this property to take affect, the constraint's
[`LimitsEnabled`](UniversalConstraint.md) property must be
set to true.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Limits
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### UniversalConstraint.Radius

The constraint's visualization radius.

This property indicates the constraint's visualization radius, in studs.
Default value is 0.2.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### UniversalConstraint.Restitution

The restitution coefficient of the cone constraint.

This property determines the restitution of the two
[`Attachments`](Attachment.md) connected by the
[`Class.UniversalConstraint`](UniversalConstraint.md) when they reach the end of the range specified
by [`MaxAngle`](UniversalConstraint.md). The value defaults to 0
and can be any floating number in the range of 0 to 1. Only applies when
[`LimitsEnabled`](UniversalConstraint.md) is set to true.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Limits
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true
