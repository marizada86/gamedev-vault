---
title: "CylindricalConstraint"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/CylindricalConstraint.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/CylindricalConstraint.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/CylindricalConstraint
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3ec78c8c985476f1e87848f058574cf5a7b58f9eeec6ccf4713834ad15096f10
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CylindricalConstraint

Constrains two attachments on two parts to have a relative linear and
rotational motion.

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** SlidingBallConstraint

## Description

A **CylindricalConstraint** allows its attachments to slide along one axis and
rotate about another axis. It can be thought of like a combination of a
[`Class.PrismaticConstraint`](PrismaticConstraint.md) and a [`Class.HingeConstraint`](HingeConstraint.md). The sliding axis is
determined by the **X** axis of the constraint's
[`Attachment0`](Constraint.md). The rotation axis is centered at
the constraint's [`Attachment1`](Constraint.md) and is angled off
of the sliding constraint by the constraint's
[`InclinationAngle`](CylindricalConstraint.md).

This constraint, along with a [`Class.SpringConstraint`](SpringConstraint.md), is ideal for building
vehicle suspension.

Note that if this constraint attaches one part (**A**) to another part (**B**)
that is anchored or connected to an anchored part (**Z**), part **A** will not
be locally simulated when interacting with a player.

When configuring this constraint, it may be helpful to study
[Roblox Units](../../../physics/units.md) to understand how Roblox units
compare to metric units.

###### Angular Power

If a cylindrical's
[`AngularActuatorType`](CylindricalConstraint.md) is set
to [`Motor`](../enums/ActuatorType.md), it attempts to rotate the attachments with the
goal of reaching its
[`AngularVelocity`](CylindricalConstraint.md). You can further
control this rotation through both
[`MotorMaxAngularAcceleration`](CylindricalConstraint.md)
and [`MotorMaxTorque`](CylindricalConstraint.md). If a
cylindrical's
[`AngularActuatorType`](CylindricalConstraint.md) is set
to [`Servo`](../enums/ActuatorType.md), it attempts to rotate to an angle specified by
[`TargetAngle`](CylindricalConstraint.md). This rotation is
controlled by [`AngularSpeed`](CylindricalConstraint.md),
[`AngularResponsiveness`](CylindricalConstraint.md), and
[`ServoMaxTorque`](CylindricalConstraint.md).

###### Linear Power

If a cylindrical's [`ActuatorType`](CylindricalConstraint.md) is set to
[`Motor`](../enums/ActuatorType.md), it attempts to translate the attachments with the
goal of reaching [`Velocity`](CylindricalConstraint.md). You can further
control this translation through both
[`MotorMaxAcceleration`](CylindricalConstraint.md) and
[`MotorMaxForce`](CylindricalConstraint.md). If a cylindrical's
[`ActuatorType`](CylindricalConstraint.md) is set to
[`Servo`](../enums/ActuatorType.md), it attempts to translate the attachments to a set
separation specified by [`TargetPosition`](CylindricalConstraint.md). This
translation is controlled by [`Speed`](CylindricalConstraint.md),
[`LinearResponsiveness`](CylindricalConstraint.md), and
[`ServoMaxForce`](CylindricalConstraint.md).

###### Limits

You can set limits to restrict both the **sliding range** and **rotation** of
a cylindrical constraint. Enabling the
[`LimitsEnabled`](CylindricalConstraint.md) property exposes the
[`LowerLimit`](CylindricalConstraint.md) and
[`UpperLimit`](CylindricalConstraint.md) values, as well as
[`Restitution`](CylindricalConstraint.md) which defines the elasticity of the
attachments when they reach either limit. Enabling the
[`AngularLimitsEnabled`](CylindricalConstraint.md)
property exposes the [`LowerAngle`](CylindricalConstraint.md) and
[`UpperAngle`](CylindricalConstraint.md) limits, as well as
[`AngularRestitution`](CylindricalConstraint.md) which
defines the elasticity of the attachments when they reach either limit.

###### Inclination Angle

[`InclinationAngle`](CylindricalConstraint.md) defines the
direction of the rotation axis as an angle from the **X** axis in the **XY**
plane of [`Attachment0`](Constraint.md), from
-180&nbsp;to&nbsp;180. This lets you tilt the rotating element without
changing the sliding axis.

## Properties

### CylindricalConstraint.AngularActuatorType

Type of angular actuator.

If a cylindrical's
[`AngularActuatorType`](CylindricalConstraint.md) is
set to [`Motor`](../enums/ActuatorType.md), it attempts to rotate the attachments
with the goal of reaching its
[`AngularVelocity`](CylindricalConstraint.md). You can
further control this rotation through both
[`MotorMaxAngularAcceleration`](CylindricalConstraint.md)
and [`MotorMaxTorque`](CylindricalConstraint.md).

If a cylindrical's
[`AngularActuatorType`](CylindricalConstraint.md) is
set to [`Servo`](../enums/ActuatorType.md), it attempts to rotate to an angle
specified by [`TargetAngle`](CylindricalConstraint.md). This
rotation is controlled by
[`AngularSpeed`](CylindricalConstraint.md),
[`AngularResponsiveness`](CylindricalConstraint.md),
and [`ServoMaxTorque`](CylindricalConstraint.md).

- **Type:** `ActuatorType`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Cylinder
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### CylindricalConstraint.AngularLimitsEnabled

Enables the angular limits around the rotation axis.

Enables the angular limits around the rotation axis.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Cylinder
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### CylindricalConstraint.AngularResponsiveness

Specifies the sharpness of the angular servo motor in reaching the
[`TargetAngle`](CylindricalConstraint.md).

This property specifies the sharpness of the angular servo motor in
reaching the [`TargetAngle`](CylindricalConstraint.md), when
[`AngularActuatorType`](CylindricalConstraint.md) is
set to [`Servo`](../enums/ActuatorType.md). Larger values correspond to a faster
response and smaller values results in more damping and a slower response.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** AngularServo
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### CylindricalConstraint.AngularRestitution

Restitution of the two limits, or how elastic they are.

Restitution of the two limits, or how elastic they are. Constrained
between 0 and 1.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** AngularLimits
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### CylindricalConstraint.AngularSpeed

Target angular speed. This value is unsigned as the servo will always move
toward its target. In radians per second.

Target angular speed. This value is unsigned as the servo will always move
toward its target. In radians per second.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** AngularServo
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### CylindricalConstraint.AngularVelocity

The target angular velocity of the motor in radians per second around the
rotation axis.

The target angular velocity of the motor in radians per second around the
rotation axis.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** AngularMotor
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### CylindricalConstraint.CurrentAngle

Signed angle (in degrees) between the reference axis and the secondary
axis of [`Attachment1`](Constraint.md) around the rotation
axis.

Signed angle (in degrees) between the reference axis and the secondary
axis of [`Attachment1`](Constraint.md) around the rotation
axis. Valid range between -180 and 180.

- **Type:** `float`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Derived
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### CylindricalConstraint.InclinationAngle

Direction of the rotation axis as an angle from the **X** axis in the
**XY** plane of [`Attachment0`](Constraint.md).

Direction of the rotation axis as an angle from the **X** axis in the
**XY** plane of [`Attachment0`](Constraint.md). Valid range
between -180 and 180.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Cylinder
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### CylindricalConstraint.LowerAngle

Lower limit for the angle (in degrees) between the reference axis and the
SecondaryAxis of [`Attachment1`](Constraint.md) around the
rotation axis.

Lower limit for the angle (in degrees) between the reference axis and the
SecondaryAxis of [`Attachment1`](Constraint.md) around the
rotation axis. Valid range between -180 and 180.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** AngularLimits
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### CylindricalConstraint.MotorMaxAngularAcceleration

The maximum angular acceleration of the motor in radians per second
squared.

The maximum angular acceleration of the motor in radians per second
squared.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** AngularMotor
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### CylindricalConstraint.MotorMaxTorque

The maximum torque the motor can apply to achieve the target angular
velocity.

The maximum torque the motor can apply to achieve the target angular
velocity. Units are mass&nbsp;&times;&nbsp;studs&sup2;/second&sup2;.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** AngularMotor
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### CylindricalConstraint.RotationAxisVisible

Enable the visibility of the rotation axis.

Enable the visibility of the rotation axis.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics

### CylindricalConstraint.ServoMaxTorque

Maximum torque the servo motor can apply.

Maximum torque the servo motor can apply. Units are
mass&nbsp;&times;&nbsp;studs&sup2;/second&sup2;.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** AngularServo
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### CylindricalConstraint.SoftlockAngularServoUponReachingTarget

- **Type:** `boolean`
- **Tags:** Deprecated
- **Deprecated:** This property should not be used in new work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** AngularServo
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### CylindricalConstraint.TargetAngle

Target angle (in degrees) between the reference axis and the secondary
axis of [`Attachment1`](Constraint.md) around the rotation
axis.

Target angle (in degrees) between the reference axis and the secondary
axis of [`Attachment1`](Constraint.md) around the rotation
axis. Valid range between -180 and 180.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** AngularServo
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### CylindricalConstraint.UpperAngle

Upper limit for the angle (in degrees) between the reference axis and the
secondary axis of [`Attachment1`](Constraint.md) around the
rotation axis.

Upper limit for the angle (in degrees) between the reference axis and the
secondary axis of [`Attachment1`](Constraint.md) around the
rotation axis. Valid range between -180 and 180.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** AngularLimits
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### CylindricalConstraint.WorldRotationAxis

The unit vector direction of the rotation axis in world coordinates.

The unit vector direction of the rotation axis in world coordinates.

- **Type:** `Vector3`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Derived
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true
