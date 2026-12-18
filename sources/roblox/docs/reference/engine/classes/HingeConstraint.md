---
title: "HingeConstraint"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/HingeConstraint.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/HingeConstraint.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/HingeConstraint
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1609f94884e9c4468e3cf05911fb215369158ef998725d4057d6c285865a1251
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# HingeConstraint

Constrains its attachments to rotate about a single axis.

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** Constraint

## Description

A **HingeConstraint** allows two [`Attachments`](Attachment.md) to rotate
about one axis, constraining the two [`Attachments`](Attachment.md) so that
they both occupy the same position and that their **X** axes point in the same
direction.

Note that if this constraint attaches one part (**A**) to another part (**B**)
that is anchored or connected to an anchored part (**Z**), part **A** will not
be locally simulated when interacting with a player.

When configuring this constraint, it may be helpful to study
[Roblox Units](../../../physics/units.md) to understand how Roblox units
compare to metric units.

###### Angular Power

Hinges can be configured to actuate rotation. If a hinge's
[`ActuatorType`](HingeConstraint.md) is set to
[`Motor`](../enums/ActuatorType.md), it attempts to rotate the attachments with the goal
of reaching its [`AngularVelocity`](HingeConstraint.md). You
can further control this rotation through both
[`MotorMaxAcceleration`](HingeConstraint.md) and
[`MotorMaxTorque`](HingeConstraint.md). If a hinge's
[`ActuatorType`](HingeConstraint.md) is set to
[`Servo`](../enums/ActuatorType.md), it attempts to rotate to an angle specified by
[`TargetAngle`](HingeConstraint.md). This rotation is controlled
by both [`AngularSpeed`](HingeConstraint.md) and
[`ServoMaxTorque`](HingeConstraint.md).

###### Limits

You can set limits to restrict the rotation of a hinge, useful for mechanisms
like doors which should only swing open or closed within a set range. Enabling
the [`LimitsEnabled`](HingeConstraint.md) property exposes the
[`LowerAngle`](HingeConstraint.md) and
[`UpperAngle`](HingeConstraint.md) limits, as well as
[`Restitution`](HingeConstraint.md) which defines the elasticity
of the attachments when they reach either limit.

## Properties

### HingeConstraint.ActuatorType

Sets whether the rotation of the [`Class.HingeConstraint`](HingeConstraint.md) is actuated and,
if so, what kind of actuation it uses.

Sets whether the rotation of the [`Class.HingeConstraint`](HingeConstraint.md) is actuated and,
if so, what kind of actuation.

- If [`ActuatorType`](HingeConstraint.md) is set to
  [`Motor`](../enums/ActuatorType.md), the hinge will attempt to rotate the
  attachments with the goal of reaching
  [`AngularVelocity`](HingeConstraint.md). This rotation
  is limited by both
  [`MotorMaxAcceleration`](HingeConstraint.md) and
  [`MotorMaxTorque`](HingeConstraint.md).
- If [`ActuatorType`](HingeConstraint.md) is set to
  [`Servo`](../enums/ActuatorType.md), the hinge will attempt to rotate to an angle
  specified by [`TargetAngle`](HingeConstraint.md). This
  rotation is limited by both
  [`AngularSpeed`](HingeConstraint.md) and
  [`ServoMaxTorque`](HingeConstraint.md).

Note that both actuated and free spinning rotation can be limited by
setting [`LimitsEnabled`](HingeConstraint.md) to true.

- **Type:** `ActuatorType`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Hinge
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### HingeConstraint.AngularResponsiveness

Specifies the sharpness of the servo motor in reaching the
[`TargetAngle`](HingeConstraint.md).

This property specifies the sharpness of the servo motor in reaching the
[`TargetAngle`](HingeConstraint.md), when
[`ActuatorType`](HingeConstraint.md) is set to
[`Servo`](../enums/ActuatorType.md). Larger values correspond to a faster response
and smaller values results in more damping and a slower response.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Servo
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### HingeConstraint.AngularSpeed

The desired angular speed a [`Class.HingeConstraint`](HingeConstraint.md) with
[`ActuatorType`](HingeConstraint.md) set to
[`Servo`](../enums/ActuatorType.md) will attempt to maintain while rotating towards
its [`TargetAngle`](HingeConstraint.md). Measured in
radians/second.

The desired angular speed a [`Class.HingeConstraint`](HingeConstraint.md) with
[`ActuatorType`](HingeConstraint.md) set to
[`Servo`](../enums/ActuatorType.md) will attempt to maintain while rotating towards
its [`TargetAngle`](HingeConstraint.md). Measured in
radians/second.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Servo
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### HingeConstraint.AngularVelocity

The angular velocity a [`Class.HingeConstraint`](HingeConstraint.md) with
[`ActuatorType`](HingeConstraint.md) set to
[`Motor`](../enums/ActuatorType.md) will attempt to achieve. Measured in
radians/second.

The angular velocity a [`Class.HingeConstraint`](HingeConstraint.md) with
[`ActuatorType`](HingeConstraint.md) set to
[`Motor`](../enums/ActuatorType.md) will attempt to achieve. Measured in
radians/second.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Motor
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### HingeConstraint.CurrentAngle

The current angle of the [`Class.HingeConstraint`](HingeConstraint.md).

The current angle of the [`Class.HingeConstraint`](HingeConstraint.md). This angle is calculated
by measuring the angle separation of the **Y** axes of the
[`Attachments`](Attachment.md).

- **Type:** `float`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Derived
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### HingeConstraint.LimitsEnabled

Sets whether the [`Class.HingeConstraint`](HingeConstraint.md) will limit the range of rotation.

Sets whether the [`Class.HingeConstraint`](HingeConstraint.md) will limit the range of rotation.
If enabled, the constraint will only allow the
[`CurrentAngle`](HingeConstraint.md) to be between
[`LowerAngle`](HingeConstraint.md) and
[`UpperAngle`](HingeConstraint.md). If the [`Class.Attachment`](Attachment.md)
reach the end of the limited range of rotation then they will stop
rotating. If [`Restitution`](HingeConstraint.md) is greater
than 0 then the attachments will bounce when they hit the ends of the
limited range.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Hinge
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### HingeConstraint.LowerAngle

The minimum rotation angle the [`Class.HingeConstraint`](HingeConstraint.md) will allow if
[`LimitsEnabled`](HingeConstraint.md) is true.

The minimum rotation angle the [`Class.HingeConstraint`](HingeConstraint.md) will allow if
[`LimitsEnabled`](HingeConstraint.md) is true. Measured in
degrees.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Limits
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### HingeConstraint.MotorMaxAcceleration

The maximum angular acceleration a [`Class.HingeConstraint`](HingeConstraint.md) with
[`ActuatorType`](HingeConstraint.md) set to
[`Motor`](../enums/ActuatorType.md) can apply to achieve its
[`AngularVelocity`](HingeConstraint.md). Measured in
radians/second&sup2;.

The maximum angular acceleration a [`Class.HingeConstraint`](HingeConstraint.md) with
[`ActuatorType`](HingeConstraint.md) set to
[`Motor`](../enums/ActuatorType.md) can apply to achieve its
[`AngularVelocity`](HingeConstraint.md). Measured in
radians/second&sup2;.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Motor
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### HingeConstraint.MotorMaxTorque

The maximum torque a [`Class.HingeConstraint`](HingeConstraint.md) with
[`ActuatorType`](HingeConstraint.md) set to
[`Motor`](../enums/ActuatorType.md) can apply when trying to reach its desired
[`AngularVelocity`](HingeConstraint.md).

The maximum torque a [`Class.HingeConstraint`](HingeConstraint.md) with
[`ActuatorType`](HingeConstraint.md) set to
[`Motor`](../enums/ActuatorType.md) can apply when trying to reach its desired
[`AngularVelocity`](HingeConstraint.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Motor
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### HingeConstraint.Radius

The visualized radius of the [`Class.HingeConstraint`](HingeConstraint.md).

The visualized radius of the [`Class.HingeConstraint`](HingeConstraint.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### HingeConstraint.Restitution

How elastic [`Class.Attachment`](Attachment.md) connected by a [`Class.HingeConstraint`](HingeConstraint.md) will
be when they reach the end of the range when
[`LimitsEnabled`](HingeConstraint.md) is true. Constrained
between 0 and 1.

How elastic [`Class.Attachment`](Attachment.md) connected by a [`Class.HingeConstraint`](HingeConstraint.md) will
be when they reach the end of the range when
[`LimitsEnabled`](HingeConstraint.md) is true. Constrained
between 0 and 1.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Limits
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### HingeConstraint.ServoMaxTorque

The maximum torque a [`Class.HingeConstraint`](HingeConstraint.md) with
[`ActuatorType`](HingeConstraint.md) set to
[`Servo`](../enums/ActuatorType.md) can apply when trying to reach its desired
[`TargetAngle`](HingeConstraint.md).

The maximum torque a [`Class.HingeConstraint`](HingeConstraint.md) with
[`ActuatorType`](HingeConstraint.md) set to
[`Servo`](../enums/ActuatorType.md) can apply when trying to reach its desired
[`TargetAngle`](HingeConstraint.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Servo
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### HingeConstraint.SoftlockServoUponReachingTarget

- **Type:** `boolean`
- **Tags:** Deprecated
- **Deprecated:** This property should not be used in new work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Servo
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### HingeConstraint.TargetAngle

The target angle a [`Class.HingeConstraint`](HingeConstraint.md) will attempt to rotate to if
its [`ActuatorType`](HingeConstraint.md) is set to
[`Servo`](../enums/ActuatorType.md). Measured in degrees.

The target angle a [`Class.HingeConstraint`](HingeConstraint.md) will attempt to rotate to if
its [`ActuatorType`](HingeConstraint.md) is set to
[`Servo`](../enums/ActuatorType.md). Measured in degrees.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Servo
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### HingeConstraint.UpperAngle

The maximum rotation angle the [`Class.HingeConstraint`](HingeConstraint.md) will allow if
[`LimitsEnabled`](HingeConstraint.md) is true.

The maximum rotation angle the [`Class.HingeConstraint`](HingeConstraint.md) will allow if
[`LimitsEnabled`](HingeConstraint.md) is true. Measured in
degrees.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Limits
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true
