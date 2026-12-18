---
title: "SlidingBallConstraint"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/SlidingBallConstraint.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/SlidingBallConstraint.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/SlidingBallConstraint
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b5ce698df9ec28233b836b89864812d174b1af65ed873d6b232f808a5bef5a62
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SlidingBallConstraint

The base class for constraints that allow their attachments to slide along an
axis.

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** Constraint
- **Tags:** NotCreatable
- **Descendants:** CylindricalConstraint, PrismaticConstraint

## Description

**SlidingBallConstraint** is the base class for constraints that allow their
attachments to slide along an axis, including [`Class.PrismaticConstraint`](PrismaticConstraint.md) and
[`Class.CylindricalConstraint`](CylindricalConstraint.md). The base class does not restrict rotation.
[`Class.PrismaticConstraint`](PrismaticConstraint.md) prevents rotation, while
[`Class.CylindricalConstraint`](CylindricalConstraint.md) allows rotation about an axis.

When configuring this constraint, it may be helpful to study
[Roblox Units](../../../physics/units.md) to understand how Roblox units
compare to metric units.

###### Linear Power

If this constraint's [`ActuatorType`](SlidingBallConstraint.md) is set to
[`Motor`](../enums/ActuatorType.md), it attempts to translate the attachments with the
goal of reaching [`Velocity`](SlidingBallConstraint.md). You can further
control this translation through both
[`MotorMaxAcceleration`](SlidingBallConstraint.md) and
[`MotorMaxForce`](SlidingBallConstraint.md).

If this constraint's [`ActuatorType`](SlidingBallConstraint.md) is set to
[`Servo`](../enums/ActuatorType.md), it attempts to translate the attachments to a set
separation specified by [`TargetPosition`](SlidingBallConstraint.md). This
translation is controlled by [`Speed`](SlidingBallConstraint.md),
[`LinearResponsiveness`](SlidingBallConstraint.md), and
[`ServoMaxForce`](SlidingBallConstraint.md).

###### Limits

You can set **limits** to restrict this constraint's sliding range. Enabling
the [`LimitsEnabled`](SlidingBallConstraint.md) property exposes the
[`LowerLimit`](SlidingBallConstraint.md) and
[`UpperLimit`](SlidingBallConstraint.md) values, as well as
[`Restitution`](SlidingBallConstraint.md) which defines the elasticity of the
attachments when they reach either limit.

## Properties

### SlidingBallConstraint.ActuatorType

Sets whether the translation of the [`Class.SlidingBallConstraint`](SlidingBallConstraint.md) is
actuated and, if so, what kind of actuation.

Sets whether the translation of the [`Class.SlidingBallConstraint`](SlidingBallConstraint.md) is
actuated and, if so, what kind of actuation.

- If [`ActuatorType`](SlidingBallConstraint.md) is set to
  [`None`](../enums/ActuatorType.md), the joint can slide freely.

- If [`ActuatorType`](SlidingBallConstraint.md) is set to
  [`Motor`](../enums/ActuatorType.md), it attempts to translate the attachments with
  the goal of reaching [`Velocity`](SlidingBallConstraint.md). You can
  further control this translation through both
  [`MotorMaxAcceleration`](SlidingBallConstraint.md) and
  [`MotorMaxForce`](SlidingBallConstraint.md).

- If this constraint's [`ActuatorType`](SlidingBallConstraint.md) is set
  to [`Servo`](../enums/ActuatorType.md), it attempts to translate the attachments
  to a set separation specified by
  [`TargetPosition`](SlidingBallConstraint.md). This translation is
  controlled by [`Speed`](SlidingBallConstraint.md),
  [`LinearResponsiveness`](SlidingBallConstraint.md), and
  [`ServoMaxForce`](SlidingBallConstraint.md).

- **Type:** `ActuatorType`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Slider
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### SlidingBallConstraint.CurrentPosition

The current offset between the constraint's
[`Attachments`](Attachment.md).

The current offset between the constraint's
[`Attachments`](Attachment.md).

- **Type:** `float`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Derived
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### SlidingBallConstraint.LimitsEnabled

Sets whether the [`Class.SlidingBallConstraint`](SlidingBallConstraint.md) will limit the range of
translation.

Sets whether the [`Class.SlidingBallConstraint`](SlidingBallConstraint.md) will limit the range of
translation. If true, this property exposes the
[`LowerLimit`](SlidingBallConstraint.md) and
[`UpperLimit`](SlidingBallConstraint.md) values, as well as
[`Restitution`](SlidingBallConstraint.md) which defines the elasticity of
the attachments when they reach either limit.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Slider
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### SlidingBallConstraint.LinearResponsiveness

Specifies the "sharpness" of the linear servo motor in reaching the
[`TargetPosition`](SlidingBallConstraint.md).

Specifies the "sharpness" of the linear servo motor in reaching the
[`TargetPosition`](SlidingBallConstraint.md) when the
derived classes' actuator type is set to [`Servo`](../enums/ActuatorType.md). Larger
values correspond to faster a response and smaller values results in more
damping and a slower response.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Servo
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### SlidingBallConstraint.LowerLimit

The lower positional limit along the **X** axis of
[`Attachment0`](Constraint.md) if
[`LimitsEnabled`](SlidingBallConstraint.md) is true.

The lower positional limit along the **X** axis of
[`Attachment0`](Constraint.md) if
[`LimitsEnabled`](SlidingBallConstraint.md) is true.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Limits
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### SlidingBallConstraint.MotorMaxAcceleration

The constraint's maximum acceleration when
[`ActuatorType`](SlidingBallConstraint.md) is set to
[`Motor`](../enums/ActuatorType.md) as the constraint attempts to reach its desired
[`Velocity`](SlidingBallConstraint.md).

The constraint's maximum acceleration when
[`ActuatorType`](SlidingBallConstraint.md) is set to
[`Motor`](../enums/ActuatorType.md), as the constraint attempts to reach its desired
[`Velocity`](SlidingBallConstraint.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Motor
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### SlidingBallConstraint.MotorMaxForce

The constraint's maximum force when
[`ActuatorType`](SlidingBallConstraint.md) is set to
[`Motor`](../enums/ActuatorType.md), as the constraint attempts to reach its desired
[`Velocity`](SlidingBallConstraint.md).

The constraint's maximum force when
[`ActuatorType`](SlidingBallConstraint.md) is set to
[`Motor`](../enums/ActuatorType.md), as the constraint attempts to reach its desired
[`Velocity`](SlidingBallConstraint.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Motor
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### SlidingBallConstraint.Restitution

The elasticity of the constraint's [`Attachments`](Attachment.md) when
they reach the end of the range specified by
[`UpperLimit`](SlidingBallConstraint.md) and
[`LowerLimit`](SlidingBallConstraint.md), assuming
[`LimitsEnabled`](SlidingBallConstraint.md) is set to true.

The elasticity of the constraint's [`Attachments`](Attachment.md) when
they reach the end of the range specified by
[`UpperLimit`](SlidingBallConstraint.md) and
[`LowerLimit`](SlidingBallConstraint.md), assuming
[`LimitsEnabled`](SlidingBallConstraint.md) is set to true.
The valid range is between 0&ndash;1.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Limits
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### SlidingBallConstraint.ServoMaxForce

The constraint's maximum force when
[`ActuatorType`](SlidingBallConstraint.md) is set to
[`Servo`](../enums/ActuatorType.md), as the constraint attempts to reach its desired
[`Speed`](SlidingBallConstraint.md).

The constraint's maximum force when
[`ActuatorType`](SlidingBallConstraint.md) is set to
[`Servo`](../enums/ActuatorType.md), as the constraint attempts to reach its desired
[`Speed`](SlidingBallConstraint.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Servo
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### SlidingBallConstraint.Size

The constraint's visualized size.

The constraint's visualized size.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### SlidingBallConstraint.SoftlockServoUponReachingTarget

- **Type:** `boolean`
- **Tags:** Deprecated
- **Deprecated:** This property should not be used in new work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Servo
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### SlidingBallConstraint.Speed

The constraint's desired speed when
[`ActuatorType`](SlidingBallConstraint.md) is set to
[`Servo`](../enums/ActuatorType.md), as the constraint translates towards its
[`TargetPosition`](SlidingBallConstraint.md). Measured in
studs per second.

The constraint's desired speed when
[`ActuatorType`](SlidingBallConstraint.md) is set to
[`Servo`](../enums/ActuatorType.md), as the constraint translates towards its
[`TargetPosition`](SlidingBallConstraint.md). Measured in
studs per second.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Servo
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### SlidingBallConstraint.TargetPosition

The constraint's attempted target position when
[`ActuatorType`](SlidingBallConstraint.md) is set to
[`Servo`](../enums/ActuatorType.md). Measured in studs.

The constraint's attempted target position when
[`ActuatorType`](SlidingBallConstraint.md) is set to
[`Servo`](../enums/ActuatorType.md) Measured in studs.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Servo
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### SlidingBallConstraint.UpperLimit

The upper positional limit along the **X** axis of
[`Attachment0`](Constraint.md) if
[`LimitsEnabled`](SlidingBallConstraint.md) is true.

The upper positional limit along the **X** axis of
[`Attachment0`](Constraint.md) if
[`LimitsEnabled`](SlidingBallConstraint.md) is true.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Limits
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### SlidingBallConstraint.Velocity

The constraint's attempted velocity when
[`ActuatorType`](SlidingBallConstraint.md) is set to
[`Motor`](../enums/ActuatorType.md). Measured in studs per second.

The constraint's attempted velocity when
[`ActuatorType`](SlidingBallConstraint.md) is set to
[`Motor`](../enums/ActuatorType.md). Measured in studs per second.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Motor
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true
