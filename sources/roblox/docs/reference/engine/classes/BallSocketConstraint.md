---
title: "BallSocketConstraint"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/BallSocketConstraint.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/BallSocketConstraint.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/BallSocketConstraint
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: eae2d5f44a4bdd19eed2b1d8e12ebce3e43581e19d8457dca7a6cc1e9154209e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# BallSocketConstraint

Forces its two attachments into the same position and allows them to freely
rotate about all three axes, with optional limits to restrict both tilt and
twist.

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** Constraint

## Description

A `BallSocketConstraint` constrains its [`Attachments`](Attachment.md) so that
they occupy the same position. By default it allows both attachments to freely
rotate about all of their axes, but if
[`LimitsEnabled`](BallSocketConstraint.md) is `true`, the
attachments can only rotate in a limited cone.

Note that if this constraint attaches one part (**A**) to another part (**B**)
that is anchored or connected to an anchored part (**Z**), part **A** will not
be locally simulated when interacting with a player.

When configuring this constraint, it may be helpful to study
[Roblox Units](../../../physics/units.md) to understand how Roblox units
compare to metric units.

###### Limits

You can set limits to restrict both **tilt** and **twist** of a ball socket,
similar to how a human's head can tilt and turn within a limited axial range.
Enabling the [`LimitsEnabled`](BallSocketConstraint.md) property
exposes the [`UpperAngle`](BallSocketConstraint.md) value to
restrict **tilt** within a cone; it also exposes the
[`TwistLimitsEnabled`](BallSocketConstraint.md) property
which, when enabled, lets you restrict **twist** rotation through the
[`TwistLowerAngle`](BallSocketConstraint.md) and
[`TwistUpperAngle`](BallSocketConstraint.md) limits.

## Properties

### BallSocketConstraint.LimitsEnabled

Sets whether the `BallSocketConstraint` sets a limit on rotation based on
[`UpperAngle`](BallSocketConstraint.md).

Sets whether the `BallSocketConstraint` has a limit on rotation based on
[`UpperAngle`](BallSocketConstraint.md). When `true`, it
enforces that its [`Attachment1`](Constraint.md) isn't rotated
more than a set angle from its [`Attachment0`](Constraint.md).

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** BallSocket
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### BallSocketConstraint.MaxFrictionTorque

Sets the maximum frictional torque applied to keep its
[`Attachments`](Attachment.md) aligned.

Sets the maximum frictional torque applied to keep its
[`Attachments`](Attachment.md) aligned.

`MaxFrictionTorque` specifies the stiffness of the `BallSocketConstraint`
(how much it resists rotation around its [`Attachments`](Attachment.md)).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Friction
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Physics
- **simulationAccess:** true

### BallSocketConstraint.Radius

The visualized radius of the `BallSocketConstraint`.

The visualized radius of the `BallSocketConstraint`.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### BallSocketConstraint.Restitution

How elastic [`Attachments`](Attachment.md) connected by a
`BallSocketConstraint` will be when they reach the end of the range
specified by [`UpperAngle`](BallSocketConstraint.md) when
[`LimitsEnabled`](BallSocketConstraint.md) is `true`.

How elastic [`Attachments`](Attachment.md) connected by a
`BallSocketConstraint` will be when they reach the end of the range
specified by [`UpperAngle`](BallSocketConstraint.md) when
[`LimitsEnabled`](BallSocketConstraint.md) is `true`.
Constrained between 0 and 1.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Limits
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### BallSocketConstraint.TwistLimitsEnabled

Sets whether the `BallSocketConstraint` sets a limit on twist rotation
based on [`TwistUpperAngle`](BallSocketConstraint.md) and
[`TwistLowerAngle`](BallSocketConstraint.md).

Sets whether the `BallSocketConstraint` sets a limit on twist rotation
based on [`TwistUpperAngle`](BallSocketConstraint.md) and
[`TwistLowerAngle`](BallSocketConstraint.md). The twist
angle is defined as the angle between the **Y** axis of
[`Attachment1`](Constraint.md) and the **Y** axis of
[`Attachment0`](Constraint.md).

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Limits
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### BallSocketConstraint.TwistLowerAngle

Sets the lower twist rotation limit of the `BallSocketConstraint`, as long
as [`TwistLimitsEnabled`](BallSocketConstraint.md) is
`true`.

Sets the lower twist rotation limit of the `BallSocketConstraint`, as long
as [`TwistLimitsEnabled`](BallSocketConstraint.md) is
`true`.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** TwistLimits
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### BallSocketConstraint.TwistUpperAngle

Sets the upper twist rotation limit of the `BallSocketConstraint`, as long
as [`TwistLimitsEnabled`](BallSocketConstraint.md) is
`true`.

Sets the upper twist rotation limit of the `BallSocketConstraint`, as long
as [`TwistLimitsEnabled`](BallSocketConstraint.md) is
`true`.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** TwistLimits
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### BallSocketConstraint.UpperAngle

Sets the upper rotation limit of the `BallSocketConstraint`, as long as
[`LimitsEnabled`](BallSocketConstraint.md) is `true`.

Sets the upper rotation limit of the `BallSocketConstraint`, as long as
[`LimitsEnabled`](BallSocketConstraint.md) is `true`.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Limits
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true
