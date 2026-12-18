---
title: "Generic6DOFJoint3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_generic6dofjoint3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_generic6dofjoint3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_generic6dofjoint3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b88f660369dadc8f61833bf90af2c2bd65d932966fd85e28a25adc9752dce66e
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Generic6DOFJoint3D

**Inherits:** [Joint3D](class_joint3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A physics joint that allows for complex movement and rotation between two 3D physics bodies.

## Description

The **Generic6DOFJoint3D** (6 Degrees Of Freedom) joint allows for implementing custom types of joints by locking the rotation and translation of certain axes.

The first 3 DOF represent the linear motion of the physics bodies and the last 3 DOF represent the angular motion of the physics bodies. Each axis can be either locked, or limited.

## Properties

| [float](class_float.md) | [angular_drive_x/torque_limit](class_generic6dofjoint3d.md) | `3.4028235e+38` |
| --- | --- | --- |
| [float](class_float.md) | [angular_drive_y/torque_limit](class_generic6dofjoint3d.md) | `3.4028235e+38` |
| [float](class_float.md) | [angular_drive_z/torque_limit](class_generic6dofjoint3d.md) | `3.4028235e+38` |
| [float](class_float.md) | [angular_limit_x/damping](class_generic6dofjoint3d.md) | `1.0` |
| [bool](class_bool.md) | [angular_limit_x/enabled](class_generic6dofjoint3d.md) | `true` |
| [float](class_float.md) | [angular_limit_x/erp](class_generic6dofjoint3d.md) | `0.5` |
| [float](class_float.md) | [angular_limit_x/force_limit](class_generic6dofjoint3d.md) | `0.0` |
| [float](class_float.md) | [angular_limit_x/lower_angle](class_generic6dofjoint3d.md) | `0.0` |
| [float](class_float.md) | [angular_limit_x/restitution](class_generic6dofjoint3d.md) | `0.0` |
| [float](class_float.md) | [angular_limit_x/softness](class_generic6dofjoint3d.md) | `0.5` |
| [float](class_float.md) | [angular_limit_x/upper_angle](class_generic6dofjoint3d.md) | `0.0` |
| [float](class_float.md) | [angular_limit_y/damping](class_generic6dofjoint3d.md) | `1.0` |
| [bool](class_bool.md) | [angular_limit_y/enabled](class_generic6dofjoint3d.md) | `true` |
| [float](class_float.md) | [angular_limit_y/erp](class_generic6dofjoint3d.md) | `0.5` |
| [float](class_float.md) | [angular_limit_y/force_limit](class_generic6dofjoint3d.md) | `0.0` |
| [float](class_float.md) | [angular_limit_y/lower_angle](class_generic6dofjoint3d.md) | `0.0` |
| [float](class_float.md) | [angular_limit_y/restitution](class_generic6dofjoint3d.md) | `0.0` |
| [float](class_float.md) | [angular_limit_y/softness](class_generic6dofjoint3d.md) | `0.5` |
| [float](class_float.md) | [angular_limit_y/upper_angle](class_generic6dofjoint3d.md) | `0.0` |
| [float](class_float.md) | [angular_limit_z/damping](class_generic6dofjoint3d.md) | `1.0` |
| [bool](class_bool.md) | [angular_limit_z/enabled](class_generic6dofjoint3d.md) | `true` |
| [float](class_float.md) | [angular_limit_z/erp](class_generic6dofjoint3d.md) | `0.5` |
| [float](class_float.md) | [angular_limit_z/force_limit](class_generic6dofjoint3d.md) | `0.0` |
| [float](class_float.md) | [angular_limit_z/lower_angle](class_generic6dofjoint3d.md) | `0.0` |
| [float](class_float.md) | [angular_limit_z/restitution](class_generic6dofjoint3d.md) | `0.0` |
| [float](class_float.md) | [angular_limit_z/softness](class_generic6dofjoint3d.md) | `0.5` |
| [float](class_float.md) | [angular_limit_z/upper_angle](class_generic6dofjoint3d.md) | `0.0` |
| [bool](class_bool.md) | [angular_motor_x/enabled](class_generic6dofjoint3d.md) | `false` |
| [float](class_float.md) | [angular_motor_x/force_limit](class_generic6dofjoint3d.md) | `300.0` |
| [float](class_float.md) | [angular_motor_x/target_velocity](class_generic6dofjoint3d.md) | `0.0` |
| [bool](class_bool.md) | [angular_motor_y/enabled](class_generic6dofjoint3d.md) | `false` |
| [float](class_float.md) | [angular_motor_y/force_limit](class_generic6dofjoint3d.md) | `300.0` |
| [float](class_float.md) | [angular_motor_y/target_velocity](class_generic6dofjoint3d.md) | `0.0` |
| [bool](class_bool.md) | [angular_motor_z/enabled](class_generic6dofjoint3d.md) | `false` |
| [float](class_float.md) | [angular_motor_z/force_limit](class_generic6dofjoint3d.md) | `300.0` |
| [float](class_float.md) | [angular_motor_z/target_velocity](class_generic6dofjoint3d.md) | `0.0` |
| [float](class_float.md) | [angular_spring_x/damping](class_generic6dofjoint3d.md) | `0.0` |
| [bool](class_bool.md) | [angular_spring_x/enabled](class_generic6dofjoint3d.md) | `false` |
| [float](class_float.md) | [angular_spring_x/equilibrium_point](class_generic6dofjoint3d.md) | `0.0` |
| [float](class_float.md) | [angular_spring_x/stiffness](class_generic6dofjoint3d.md) | `0.0` |
| [float](class_float.md) | [angular_spring_y/damping](class_generic6dofjoint3d.md) | `0.0` |
| [bool](class_bool.md) | [angular_spring_y/enabled](class_generic6dofjoint3d.md) | `false` |
| [float](class_float.md) | [angular_spring_y/equilibrium_point](class_generic6dofjoint3d.md) | `0.0` |
| [float](class_float.md) | [angular_spring_y/stiffness](class_generic6dofjoint3d.md) | `0.0` |
| [float](class_float.md) | [angular_spring_z/damping](class_generic6dofjoint3d.md) | `0.0` |
| [bool](class_bool.md) | [angular_spring_z/enabled](class_generic6dofjoint3d.md) | `false` |
| [float](class_float.md) | [angular_spring_z/equilibrium_point](class_generic6dofjoint3d.md) | `0.0` |
| [float](class_float.md) | [angular_spring_z/stiffness](class_generic6dofjoint3d.md) | `0.0` |
| [float](class_float.md) | [linear_drive_x/force_limit](class_generic6dofjoint3d.md) | `3.4028235e+38` |
| [float](class_float.md) | [linear_drive_y/force_limit](class_generic6dofjoint3d.md) | `3.4028235e+38` |
| [float](class_float.md) | [linear_drive_z/force_limit](class_generic6dofjoint3d.md) | `3.4028235e+38` |
| [float](class_float.md) | [linear_limit_x/damping](class_generic6dofjoint3d.md) | `1.0` |
| [bool](class_bool.md) | [linear_limit_x/enabled](class_generic6dofjoint3d.md) | `true` |
| [float](class_float.md) | [linear_limit_x/lower_distance](class_generic6dofjoint3d.md) | `0.0` |
| [float](class_float.md) | [linear_limit_x/restitution](class_generic6dofjoint3d.md) | `0.5` |
| [float](class_float.md) | [linear_limit_x/softness](class_generic6dofjoint3d.md) | `0.7` |
| [float](class_float.md) | [linear_limit_x/upper_distance](class_generic6dofjoint3d.md) | `0.0` |
| [float](class_float.md) | [linear_limit_y/damping](class_generic6dofjoint3d.md) | `1.0` |
| [bool](class_bool.md) | [linear_limit_y/enabled](class_generic6dofjoint3d.md) | `true` |
| [float](class_float.md) | [linear_limit_y/lower_distance](class_generic6dofjoint3d.md) | `0.0` |
| [float](class_float.md) | [linear_limit_y/restitution](class_generic6dofjoint3d.md) | `0.5` |
| [float](class_float.md) | [linear_limit_y/softness](class_generic6dofjoint3d.md) | `0.7` |
| [float](class_float.md) | [linear_limit_y/upper_distance](class_generic6dofjoint3d.md) | `0.0` |
| [float](class_float.md) | [linear_limit_z/damping](class_generic6dofjoint3d.md) | `1.0` |
| [bool](class_bool.md) | [linear_limit_z/enabled](class_generic6dofjoint3d.md) | `true` |
| [float](class_float.md) | [linear_limit_z/lower_distance](class_generic6dofjoint3d.md) | `0.0` |
| [float](class_float.md) | [linear_limit_z/restitution](class_generic6dofjoint3d.md) | `0.5` |
| [float](class_float.md) | [linear_limit_z/softness](class_generic6dofjoint3d.md) | `0.7` |
| [float](class_float.md) | [linear_limit_z/upper_distance](class_generic6dofjoint3d.md) | `0.0` |
| [bool](class_bool.md) | [linear_motor_x/enabled](class_generic6dofjoint3d.md) | `false` |
| [float](class_float.md) | [linear_motor_x/force_limit](class_generic6dofjoint3d.md) | `0.0` |
| [float](class_float.md) | [linear_motor_x/target_velocity](class_generic6dofjoint3d.md) | `0.0` |
| [bool](class_bool.md) | [linear_motor_y/enabled](class_generic6dofjoint3d.md) | `false` |
| [float](class_float.md) | [linear_motor_y/force_limit](class_generic6dofjoint3d.md) | `0.0` |
| [float](class_float.md) | [linear_motor_y/target_velocity](class_generic6dofjoint3d.md) | `0.0` |
| [bool](class_bool.md) | [linear_motor_z/enabled](class_generic6dofjoint3d.md) | `false` |
| [float](class_float.md) | [linear_motor_z/force_limit](class_generic6dofjoint3d.md) | `0.0` |
| [float](class_float.md) | [linear_motor_z/target_velocity](class_generic6dofjoint3d.md) | `0.0` |
| [float](class_float.md) | [linear_spring_x/damping](class_generic6dofjoint3d.md) | `0.01` |
| [bool](class_bool.md) | [linear_spring_x/enabled](class_generic6dofjoint3d.md) | `false` |
| [float](class_float.md) | [linear_spring_x/equilibrium_point](class_generic6dofjoint3d.md) | `0.0` |
| [float](class_float.md) | [linear_spring_x/stiffness](class_generic6dofjoint3d.md) | `0.01` |
| [float](class_float.md) | [linear_spring_y/damping](class_generic6dofjoint3d.md) | `0.01` |
| [bool](class_bool.md) | [linear_spring_y/enabled](class_generic6dofjoint3d.md) | `false` |
| [float](class_float.md) | [linear_spring_y/equilibrium_point](class_generic6dofjoint3d.md) | `0.0` |
| [float](class_float.md) | [linear_spring_y/stiffness](class_generic6dofjoint3d.md) | `0.01` |
| [float](class_float.md) | [linear_spring_z/damping](class_generic6dofjoint3d.md) | `0.01` |
| [bool](class_bool.md) | [linear_spring_z/enabled](class_generic6dofjoint3d.md) | `false` |
| [float](class_float.md) | [linear_spring_z/equilibrium_point](class_generic6dofjoint3d.md) | `0.0` |
| [float](class_float.md) | [linear_spring_z/stiffness](class_generic6dofjoint3d.md) | `0.01` |

## Methods

| \|void\| | [clear_angular_target_rotation](class_generic6dofjoint3d.md)() |
| --- | --- |
| [Quaternion](class_quaternion.md) | [get_angular_target_rotation](class_generic6dofjoint3d.md)() \|const\| |
| [bool](class_bool.md) | [get_flag_x](class_generic6dofjoint3d.md)(flag\: [Flag](class_generic6dofjoint3d.md)) \|const\| |
| [bool](class_bool.md) | [get_flag_y](class_generic6dofjoint3d.md)(flag\: [Flag](class_generic6dofjoint3d.md)) \|const\| |
| [bool](class_bool.md) | [get_flag_z](class_generic6dofjoint3d.md)(flag\: [Flag](class_generic6dofjoint3d.md)) \|const\| |
| [float](class_float.md) | [get_param_x](class_generic6dofjoint3d.md)(param\: [Param](class_generic6dofjoint3d.md)) \|const\| |
| [float](class_float.md) | [get_param_y](class_generic6dofjoint3d.md)(param\: [Param](class_generic6dofjoint3d.md)) \|const\| |
| [float](class_float.md) | [get_param_z](class_generic6dofjoint3d.md)(param\: [Param](class_generic6dofjoint3d.md)) \|const\| |
| [bool](class_bool.md) | [has_target_rotation](class_generic6dofjoint3d.md)() \|const\| |
| \|void\| | [set_angular_target_rotation](class_generic6dofjoint3d.md)(target_rotation\: [Quaternion](class_quaternion.md)) |
| \|void\| | [set_flag_x](class_generic6dofjoint3d.md)(flag\: [Flag](class_generic6dofjoint3d.md), value\: [bool](class_bool.md)) |
| \|void\| | [set_flag_y](class_generic6dofjoint3d.md)(flag\: [Flag](class_generic6dofjoint3d.md), value\: [bool](class_bool.md)) |
| \|void\| | [set_flag_z](class_generic6dofjoint3d.md)(flag\: [Flag](class_generic6dofjoint3d.md), value\: [bool](class_bool.md)) |
| \|void\| | [set_param_x](class_generic6dofjoint3d.md)(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md)) |
| \|void\| | [set_param_y](class_generic6dofjoint3d.md)(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md)) |
| \|void\| | [set_param_z](class_generic6dofjoint3d.md)(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md)) |

----

## Enumerations

enum **Param**: [🔗](class_generic6dofjoint3d.md)

[Param](class_generic6dofjoint3d.md) **PARAM_LINEAR_LOWER_LIMIT** = `0`

The minimum difference between the pivot points' axes.

[Param](class_generic6dofjoint3d.md) **PARAM_LINEAR_UPPER_LIMIT** = `1`

The maximum difference between the pivot points' axes.

[Param](class_generic6dofjoint3d.md) **PARAM_LINEAR_LIMIT_SOFTNESS** = `2`

A factor applied to the movement across the axes. The lower, the slower the movement.

[Param](class_generic6dofjoint3d.md) **PARAM_LINEAR_RESTITUTION** = `3`

The amount of restitution on the axes' movement. The lower, the more momentum gets lost.

[Param](class_generic6dofjoint3d.md) **PARAM_LINEAR_DAMPING** = `4`

The amount of damping that happens at the linear motion across the axes.

[Param](class_generic6dofjoint3d.md) **PARAM_LINEAR_MOTOR_TARGET_VELOCITY** = `5`

The velocity the linear motor will try to reach.

[Param](class_generic6dofjoint3d.md) **PARAM_LINEAR_MOTOR_FORCE_LIMIT** = `6`

**Deprecated:** Use [PARAM_LINEAR_DRIVE_FORCE_LIMIT](class_generic6dofjoint3d.md) instead, which applies in both spring and motor modes.

The maximum force the linear motor will apply while trying to reach the velocity target.

[Param](class_generic6dofjoint3d.md) **PARAM_LINEAR_SPRING_STIFFNESS** = `7`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[Param](class_generic6dofjoint3d.md) **PARAM_LINEAR_SPRING_DAMPING** = `8`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[Param](class_generic6dofjoint3d.md) **PARAM_LINEAR_SPRING_EQUILIBRIUM_POINT** = `9`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[Param](class_generic6dofjoint3d.md) **PARAM_ANGULAR_LOWER_LIMIT** = `10`

The minimum rotation in negative direction to break loose and rotate around the axes.

[Param](class_generic6dofjoint3d.md) **PARAM_ANGULAR_UPPER_LIMIT** = `11`

The minimum rotation in positive direction to break loose and rotate around the axes.

[Param](class_generic6dofjoint3d.md) **PARAM_ANGULAR_LIMIT_SOFTNESS** = `12`

The speed of all rotations across the axes.

[Param](class_generic6dofjoint3d.md) **PARAM_ANGULAR_DAMPING** = `13`

The amount of rotational damping across the axes. The lower, the more damping occurs.

[Param](class_generic6dofjoint3d.md) **PARAM_ANGULAR_RESTITUTION** = `14`

The amount of rotational restitution across the axes. The lower, the more restitution occurs.

[Param](class_generic6dofjoint3d.md) **PARAM_ANGULAR_FORCE_LIMIT** = `15`

The maximum amount of force that can occur, when rotating around the axes.

[Param](class_generic6dofjoint3d.md) **PARAM_ANGULAR_ERP** = `16`

When rotating across the axes, this error tolerance factor defines how much the correction gets slowed down. The lower, the slower.

[Param](class_generic6dofjoint3d.md) **PARAM_ANGULAR_MOTOR_TARGET_VELOCITY** = `17`

Target speed for the motor at the axes.

[Param](class_generic6dofjoint3d.md) **PARAM_ANGULAR_MOTOR_FORCE_LIMIT** = `18`

**Deprecated:** Use [PARAM_ANGULAR_DRIVE_TORQUE_LIMIT](class_generic6dofjoint3d.md) instead, which applies in both spring and motor modes.

Maximum acceleration for the motor at the axes.

[Param](class_generic6dofjoint3d.md) **PARAM_ANGULAR_SPRING_STIFFNESS** = `19`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[Param](class_generic6dofjoint3d.md) **PARAM_ANGULAR_SPRING_DAMPING** = `20`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[Param](class_generic6dofjoint3d.md) **PARAM_ANGULAR_SPRING_EQUILIBRIUM_POINT** = `21`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[Param](class_generic6dofjoint3d.md) **PARAM_LINEAR_DRIVE_FORCE_LIMIT** = `22`

The maximum force the joint can apply along this linear axis.

Used by both the spring drive and the linear motor; supersedes [PARAM_LINEAR_MOTOR_FORCE_LIMIT](class_generic6dofjoint3d.md) when set.

**Note:** Only for Jolt backend. Other 3D physics backends may ignore this value.

[Param](class_generic6dofjoint3d.md) **PARAM_ANGULAR_DRIVE_TORQUE_LIMIT** = `23`

The maximum torque the joint can apply around this angular axis.

Used by both the spring drive and the angular motor; supersedes [PARAM_ANGULAR_MOTOR_FORCE_LIMIT](class_generic6dofjoint3d.md) when set.

**Note:** Only for Jolt backend. Other 3D physics backends may ignore this value.

[Param](class_generic6dofjoint3d.md) **PARAM_MAX** = `24`

Represents the size of the [Param](class_generic6dofjoint3d.md) enum.

----

enum **Flag**: [🔗](class_generic6dofjoint3d.md)

[Flag](class_generic6dofjoint3d.md) **FLAG_ENABLE_LINEAR_LIMIT** = `0`

If enabled, linear motion is possible within the given limits.

[Flag](class_generic6dofjoint3d.md) **FLAG_ENABLE_ANGULAR_LIMIT** = `1`

If enabled, rotational motion is possible within the given limits.

[Flag](class_generic6dofjoint3d.md) **FLAG_ENABLE_LINEAR_SPRING** = `3`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[Flag](class_generic6dofjoint3d.md) **FLAG_ENABLE_ANGULAR_SPRING** = `2`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[Flag](class_generic6dofjoint3d.md) **FLAG_ENABLE_ANGULAR_MOTOR** = `4`

If enabled, there is a rotational or angular motor across these axes.

[Flag](class_generic6dofjoint3d.md) **FLAG_ENABLE_MOTOR** = `4`

**Deprecated:** Use [FLAG_ENABLE_ANGULAR_MOTOR](class_generic6dofjoint3d.md) instead.

If enabled, there is a rotational or angular motor across these axes.

[Flag](class_generic6dofjoint3d.md) **FLAG_ENABLE_LINEAR_MOTOR** = `5`

If enabled, there is a linear motor across these axes.

[Flag](class_generic6dofjoint3d.md) **FLAG_MAX** = `6`

Represents the size of the [Flag](class_generic6dofjoint3d.md) enum.

----

## Property Descriptions

[float](class_float.md) **angular_drive_x/torque_limit** = `3.4028235e+38` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_x**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_x**(param\: [Param](class_generic6dofjoint3d.md)) |const|

The maximum torque the joint can apply around the X angular axis. Used by both the spring drive and the angular motor; supersedes [angular_motor_x/force_limit](class_generic6dofjoint3d.md) when explicitly set.

**Note:** Only for Jolt backend. Other 3D physics backends may ignore this value.

----

[float](class_float.md) **angular_drive_y/torque_limit** = `3.4028235e+38` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_y**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_y**(param\: [Param](class_generic6dofjoint3d.md)) |const|

The maximum torque the joint can apply around the Y angular axis. Used by both the spring drive and the angular motor; supersedes [angular_motor_y/force_limit](class_generic6dofjoint3d.md) when explicitly set.

**Note:** Only for Jolt backend. Other 3D physics backends may ignore this value.

----

[float](class_float.md) **angular_drive_z/torque_limit** = `3.4028235e+38` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_z**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_z**(param\: [Param](class_generic6dofjoint3d.md)) |const|

The maximum torque the joint can apply around the Z angular axis. Used by both the spring drive and the angular motor; supersedes [angular_motor_z/force_limit](class_generic6dofjoint3d.md) when explicitly set.

**Note:** Only for Jolt backend. Other 3D physics backends may ignore this value.

----

[float](class_float.md) **angular_limit_x/damping** = `1.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_x**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_x**(param\: [Param](class_generic6dofjoint3d.md)) |const|

The amount of rotational damping across the X axis.

The lower, the longer an impulse from one side takes to travel to the other side.

----

[bool](class_bool.md) **angular_limit_x/enabled** = `true` [🔗](class_generic6dofjoint3d.md)

- |void| **set_flag_x**(flag\: [Flag](class_generic6dofjoint3d.md), value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag_x**(flag\: [Flag](class_generic6dofjoint3d.md)) |const|

If `true`, rotation across the X axis is limited.

----

[float](class_float.md) **angular_limit_x/erp** = `0.5` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_x**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_x**(param\: [Param](class_generic6dofjoint3d.md)) |const|

When rotating across the X axis, this error tolerance factor defines how much the correction gets slowed down. The lower, the slower.

----

[float](class_float.md) **angular_limit_x/force_limit** = `0.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_x**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_x**(param\: [Param](class_generic6dofjoint3d.md)) |const|

The maximum amount of force that can occur, when rotating around the X axis.

----

[float](class_float.md) **angular_limit_x/lower_angle** = `0.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_x**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_x**(param\: [Param](class_generic6dofjoint3d.md)) |const|

The minimum rotation in negative direction to break loose and rotate around the X axis.

----

[float](class_float.md) **angular_limit_x/restitution** = `0.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_x**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_x**(param\: [Param](class_generic6dofjoint3d.md)) |const|

The amount of rotational restitution across the X axis. The lower, the more restitution occurs.

----

[float](class_float.md) **angular_limit_x/softness** = `0.5` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_x**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_x**(param\: [Param](class_generic6dofjoint3d.md)) |const|

The speed of all rotations across the X axis.

----

[float](class_float.md) **angular_limit_x/upper_angle** = `0.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_x**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_x**(param\: [Param](class_generic6dofjoint3d.md)) |const|

The minimum rotation in positive direction to break loose and rotate around the X axis.

----

[float](class_float.md) **angular_limit_y/damping** = `1.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_y**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_y**(param\: [Param](class_generic6dofjoint3d.md)) |const|

The amount of rotational damping across the Y axis. The lower, the more damping occurs.

----

[bool](class_bool.md) **angular_limit_y/enabled** = `true` [🔗](class_generic6dofjoint3d.md)

- |void| **set_flag_y**(flag\: [Flag](class_generic6dofjoint3d.md), value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag_y**(flag\: [Flag](class_generic6dofjoint3d.md)) |const|

If `true`, rotation across the Y axis is limited.

----

[float](class_float.md) **angular_limit_y/erp** = `0.5` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_y**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_y**(param\: [Param](class_generic6dofjoint3d.md)) |const|

When rotating across the Y axis, this error tolerance factor defines how much the correction gets slowed down. The lower, the slower.

----

[float](class_float.md) **angular_limit_y/force_limit** = `0.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_y**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_y**(param\: [Param](class_generic6dofjoint3d.md)) |const|

The maximum amount of force that can occur, when rotating around the Y axis.

----

[float](class_float.md) **angular_limit_y/lower_angle** = `0.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_y**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_y**(param\: [Param](class_generic6dofjoint3d.md)) |const|

The minimum rotation in negative direction to break loose and rotate around the Y axis.

----

[float](class_float.md) **angular_limit_y/restitution** = `0.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_y**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_y**(param\: [Param](class_generic6dofjoint3d.md)) |const|

The amount of rotational restitution across the Y axis. The lower, the more restitution occurs.

----

[float](class_float.md) **angular_limit_y/softness** = `0.5` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_y**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_y**(param\: [Param](class_generic6dofjoint3d.md)) |const|

The speed of all rotations across the Y axis.

----

[float](class_float.md) **angular_limit_y/upper_angle** = `0.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_y**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_y**(param\: [Param](class_generic6dofjoint3d.md)) |const|

The minimum rotation in positive direction to break loose and rotate around the Y axis.

----

[float](class_float.md) **angular_limit_z/damping** = `1.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_z**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_z**(param\: [Param](class_generic6dofjoint3d.md)) |const|

The amount of rotational damping across the Z axis. The lower, the more damping occurs.

----

[bool](class_bool.md) **angular_limit_z/enabled** = `true` [🔗](class_generic6dofjoint3d.md)

- |void| **set_flag_z**(flag\: [Flag](class_generic6dofjoint3d.md), value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag_z**(flag\: [Flag](class_generic6dofjoint3d.md)) |const|

If `true`, rotation across the Z axis is limited.

----

[float](class_float.md) **angular_limit_z/erp** = `0.5` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_z**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_z**(param\: [Param](class_generic6dofjoint3d.md)) |const|

When rotating across the Z axis, this error tolerance factor defines how much the correction gets slowed down. The lower, the slower.

----

[float](class_float.md) **angular_limit_z/force_limit** = `0.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_z**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_z**(param\: [Param](class_generic6dofjoint3d.md)) |const|

The maximum amount of force that can occur, when rotating around the Z axis.

----

[float](class_float.md) **angular_limit_z/lower_angle** = `0.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_z**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_z**(param\: [Param](class_generic6dofjoint3d.md)) |const|

The minimum rotation in negative direction to break loose and rotate around the Z axis.

----

[float](class_float.md) **angular_limit_z/restitution** = `0.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_z**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_z**(param\: [Param](class_generic6dofjoint3d.md)) |const|

The amount of rotational restitution across the Z axis. The lower, the more restitution occurs.

----

[float](class_float.md) **angular_limit_z/softness** = `0.5` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_z**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_z**(param\: [Param](class_generic6dofjoint3d.md)) |const|

The speed of all rotations across the Z axis.

----

[float](class_float.md) **angular_limit_z/upper_angle** = `0.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_z**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_z**(param\: [Param](class_generic6dofjoint3d.md)) |const|

The minimum rotation in positive direction to break loose and rotate around the Z axis.

----

[bool](class_bool.md) **angular_motor_x/enabled** = `false` [🔗](class_generic6dofjoint3d.md)

- |void| **set_flag_x**(flag\: [Flag](class_generic6dofjoint3d.md), value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag_x**(flag\: [Flag](class_generic6dofjoint3d.md)) |const|

If `true`, a rotating motor at the X axis is enabled.

----

[float](class_float.md) **angular_motor_x/force_limit** = `300.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_x**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_x**(param\: [Param](class_generic6dofjoint3d.md)) |const|

**Deprecated:** Use [angular_drive_x/torque_limit](class_generic6dofjoint3d.md) instead, which applies in both spring and motor modes.

Maximum acceleration for the motor at the X axis.

----

[float](class_float.md) **angular_motor_x/target_velocity** = `0.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_x**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_x**(param\: [Param](class_generic6dofjoint3d.md)) |const|

Target speed for the motor at the X axis.

----

[bool](class_bool.md) **angular_motor_y/enabled** = `false` [🔗](class_generic6dofjoint3d.md)

- |void| **set_flag_y**(flag\: [Flag](class_generic6dofjoint3d.md), value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag_y**(flag\: [Flag](class_generic6dofjoint3d.md)) |const|

If `true`, a rotating motor at the Y axis is enabled.

----

[float](class_float.md) **angular_motor_y/force_limit** = `300.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_y**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_y**(param\: [Param](class_generic6dofjoint3d.md)) |const|

**Deprecated:** Use [angular_drive_y/torque_limit](class_generic6dofjoint3d.md) instead, which applies in both spring and motor modes.

Maximum acceleration for the motor at the Y axis.

----

[float](class_float.md) **angular_motor_y/target_velocity** = `0.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_y**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_y**(param\: [Param](class_generic6dofjoint3d.md)) |const|

Target speed for the motor at the Y axis.

----

[bool](class_bool.md) **angular_motor_z/enabled** = `false` [🔗](class_generic6dofjoint3d.md)

- |void| **set_flag_z**(flag\: [Flag](class_generic6dofjoint3d.md), value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag_z**(flag\: [Flag](class_generic6dofjoint3d.md)) |const|

If `true`, a rotating motor at the Z axis is enabled.

----

[float](class_float.md) **angular_motor_z/force_limit** = `300.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_z**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_z**(param\: [Param](class_generic6dofjoint3d.md)) |const|

**Deprecated:** Use [angular_drive_z/torque_limit](class_generic6dofjoint3d.md) instead, which applies in both spring and motor modes.

Maximum acceleration for the motor at the Z axis.

----

[float](class_float.md) **angular_motor_z/target_velocity** = `0.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_z**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_z**(param\: [Param](class_generic6dofjoint3d.md)) |const|

Target speed for the motor at the Z axis.

----

[float](class_float.md) **angular_spring_x/damping** = `0.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_x**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_x**(param\: [Param](class_generic6dofjoint3d.md)) |const|

contribute

There is currently no description for this property. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **angular_spring_x/enabled** = `false` [🔗](class_generic6dofjoint3d.md)

- |void| **set_flag_x**(flag\: [Flag](class_generic6dofjoint3d.md), value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag_x**(flag\: [Flag](class_generic6dofjoint3d.md)) |const|

contribute

There is currently no description for this property. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[float](class_float.md) **angular_spring_x/equilibrium_point** = `0.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_x**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_x**(param\: [Param](class_generic6dofjoint3d.md)) |const|

contribute

There is currently no description for this property. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[float](class_float.md) **angular_spring_x/stiffness** = `0.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_x**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_x**(param\: [Param](class_generic6dofjoint3d.md)) |const|

contribute

There is currently no description for this property. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[float](class_float.md) **angular_spring_y/damping** = `0.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_y**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_y**(param\: [Param](class_generic6dofjoint3d.md)) |const|

contribute

There is currently no description for this property. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **angular_spring_y/enabled** = `false` [🔗](class_generic6dofjoint3d.md)

- |void| **set_flag_y**(flag\: [Flag](class_generic6dofjoint3d.md), value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag_y**(flag\: [Flag](class_generic6dofjoint3d.md)) |const|

contribute

There is currently no description for this property. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[float](class_float.md) **angular_spring_y/equilibrium_point** = `0.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_y**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_y**(param\: [Param](class_generic6dofjoint3d.md)) |const|

contribute

There is currently no description for this property. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[float](class_float.md) **angular_spring_y/stiffness** = `0.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_y**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_y**(param\: [Param](class_generic6dofjoint3d.md)) |const|

contribute

There is currently no description for this property. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[float](class_float.md) **angular_spring_z/damping** = `0.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_z**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_z**(param\: [Param](class_generic6dofjoint3d.md)) |const|

contribute

There is currently no description for this property. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **angular_spring_z/enabled** = `false` [🔗](class_generic6dofjoint3d.md)

- |void| **set_flag_z**(flag\: [Flag](class_generic6dofjoint3d.md), value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag_z**(flag\: [Flag](class_generic6dofjoint3d.md)) |const|

contribute

There is currently no description for this property. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[float](class_float.md) **angular_spring_z/equilibrium_point** = `0.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_z**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_z**(param\: [Param](class_generic6dofjoint3d.md)) |const|

contribute

There is currently no description for this property. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[float](class_float.md) **angular_spring_z/stiffness** = `0.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_z**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_z**(param\: [Param](class_generic6dofjoint3d.md)) |const|

contribute

There is currently no description for this property. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[float](class_float.md) **linear_drive_x/force_limit** = `3.4028235e+38` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_x**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_x**(param\: [Param](class_generic6dofjoint3d.md)) |const|

The maximum force the joint can apply along the X linear axis. Used by both the spring drive and the linear motor; supersedes [linear_motor_x/force_limit](class_generic6dofjoint3d.md) when explicitly set.

**Note:** Only for Jolt backend. Other 3D physics backends may ignore this value.

----

[float](class_float.md) **linear_drive_y/force_limit** = `3.4028235e+38` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_y**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_y**(param\: [Param](class_generic6dofjoint3d.md)) |const|

The maximum force the joint can apply along the Y linear axis. Used by both the spring drive and the linear motor; supersedes [linear_motor_y/force_limit](class_generic6dofjoint3d.md) when explicitly set.

**Note:** Only for Jolt backend. Other 3D physics backends may ignore this value.

----

[float](class_float.md) **linear_drive_z/force_limit** = `3.4028235e+38` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_z**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_z**(param\: [Param](class_generic6dofjoint3d.md)) |const|

The maximum force the joint can apply along the Z linear axis. Used by both the spring drive and the linear motor; supersedes [linear_motor_z/force_limit](class_generic6dofjoint3d.md) when explicitly set.

**Note:** Only for Jolt backend. Other 3D physics backends may ignore this value.

----

[float](class_float.md) **linear_limit_x/damping** = `1.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_x**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_x**(param\: [Param](class_generic6dofjoint3d.md)) |const|

The amount of damping that happens at the X motion.

----

[bool](class_bool.md) **linear_limit_x/enabled** = `true` [🔗](class_generic6dofjoint3d.md)

- |void| **set_flag_x**(flag\: [Flag](class_generic6dofjoint3d.md), value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag_x**(flag\: [Flag](class_generic6dofjoint3d.md)) |const|

If `true`, the linear motion across the X axis is limited.

----

[float](class_float.md) **linear_limit_x/lower_distance** = `0.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_x**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_x**(param\: [Param](class_generic6dofjoint3d.md)) |const|

The minimum difference between the pivot points' X axis.

----

[float](class_float.md) **linear_limit_x/restitution** = `0.5` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_x**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_x**(param\: [Param](class_generic6dofjoint3d.md)) |const|

The amount of restitution on the X axis movement. The lower, the more momentum gets lost.

----

[float](class_float.md) **linear_limit_x/softness** = `0.7` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_x**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_x**(param\: [Param](class_generic6dofjoint3d.md)) |const|

A factor applied to the movement across the X axis. The lower, the slower the movement.

----

[float](class_float.md) **linear_limit_x/upper_distance** = `0.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_x**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_x**(param\: [Param](class_generic6dofjoint3d.md)) |const|

The maximum difference between the pivot points' X axis.

----

[float](class_float.md) **linear_limit_y/damping** = `1.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_y**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_y**(param\: [Param](class_generic6dofjoint3d.md)) |const|

The amount of damping that happens at the Y motion.

----

[bool](class_bool.md) **linear_limit_y/enabled** = `true` [🔗](class_generic6dofjoint3d.md)

- |void| **set_flag_y**(flag\: [Flag](class_generic6dofjoint3d.md), value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag_y**(flag\: [Flag](class_generic6dofjoint3d.md)) |const|

If `true`, the linear motion across the Y axis is limited.

----

[float](class_float.md) **linear_limit_y/lower_distance** = `0.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_y**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_y**(param\: [Param](class_generic6dofjoint3d.md)) |const|

The minimum difference between the pivot points' Y axis.

----

[float](class_float.md) **linear_limit_y/restitution** = `0.5` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_y**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_y**(param\: [Param](class_generic6dofjoint3d.md)) |const|

The amount of restitution on the Y axis movement. The lower, the more momentum gets lost.

----

[float](class_float.md) **linear_limit_y/softness** = `0.7` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_y**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_y**(param\: [Param](class_generic6dofjoint3d.md)) |const|

A factor applied to the movement across the Y axis. The lower, the slower the movement.

----

[float](class_float.md) **linear_limit_y/upper_distance** = `0.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_y**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_y**(param\: [Param](class_generic6dofjoint3d.md)) |const|

The maximum difference between the pivot points' Y axis.

----

[float](class_float.md) **linear_limit_z/damping** = `1.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_z**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_z**(param\: [Param](class_generic6dofjoint3d.md)) |const|

The amount of damping that happens at the Z motion.

----

[bool](class_bool.md) **linear_limit_z/enabled** = `true` [🔗](class_generic6dofjoint3d.md)

- |void| **set_flag_z**(flag\: [Flag](class_generic6dofjoint3d.md), value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag_z**(flag\: [Flag](class_generic6dofjoint3d.md)) |const|

If `true`, the linear motion across the Z axis is limited.

----

[float](class_float.md) **linear_limit_z/lower_distance** = `0.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_z**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_z**(param\: [Param](class_generic6dofjoint3d.md)) |const|

The minimum difference between the pivot points' Z axis.

----

[float](class_float.md) **linear_limit_z/restitution** = `0.5` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_z**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_z**(param\: [Param](class_generic6dofjoint3d.md)) |const|

The amount of restitution on the Z axis movement. The lower, the more momentum gets lost.

----

[float](class_float.md) **linear_limit_z/softness** = `0.7` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_z**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_z**(param\: [Param](class_generic6dofjoint3d.md)) |const|

A factor applied to the movement across the Z axis. The lower, the slower the movement.

----

[float](class_float.md) **linear_limit_z/upper_distance** = `0.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_z**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_z**(param\: [Param](class_generic6dofjoint3d.md)) |const|

The maximum difference between the pivot points' Z axis.

----

[bool](class_bool.md) **linear_motor_x/enabled** = `false` [🔗](class_generic6dofjoint3d.md)

- |void| **set_flag_x**(flag\: [Flag](class_generic6dofjoint3d.md), value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag_x**(flag\: [Flag](class_generic6dofjoint3d.md)) |const|

If `true`, then there is a linear motor on the X axis. It will attempt to reach the target velocity while staying within the force limits.

----

[float](class_float.md) **linear_motor_x/force_limit** = `0.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_x**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_x**(param\: [Param](class_generic6dofjoint3d.md)) |const|

**Deprecated:** Use [linear_drive_x/force_limit](class_generic6dofjoint3d.md) instead, which applies in both spring and motor modes.

The maximum force the linear motor can apply on the X axis while trying to reach the target velocity.

----

[float](class_float.md) **linear_motor_x/target_velocity** = `0.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_x**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_x**(param\: [Param](class_generic6dofjoint3d.md)) |const|

The speed that the linear motor will attempt to reach on the X axis.

----

[bool](class_bool.md) **linear_motor_y/enabled** = `false` [🔗](class_generic6dofjoint3d.md)

- |void| **set_flag_y**(flag\: [Flag](class_generic6dofjoint3d.md), value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag_y**(flag\: [Flag](class_generic6dofjoint3d.md)) |const|

If `true`, then there is a linear motor on the Y axis. It will attempt to reach the target velocity while staying within the force limits.

----

[float](class_float.md) **linear_motor_y/force_limit** = `0.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_y**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_y**(param\: [Param](class_generic6dofjoint3d.md)) |const|

**Deprecated:** Use [linear_drive_y/force_limit](class_generic6dofjoint3d.md) instead, which applies in both spring and motor modes.

The maximum force the linear motor can apply on the Y axis while trying to reach the target velocity.

----

[float](class_float.md) **linear_motor_y/target_velocity** = `0.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_y**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_y**(param\: [Param](class_generic6dofjoint3d.md)) |const|

The speed that the linear motor will attempt to reach on the Y axis.

----

[bool](class_bool.md) **linear_motor_z/enabled** = `false` [🔗](class_generic6dofjoint3d.md)

- |void| **set_flag_z**(flag\: [Flag](class_generic6dofjoint3d.md), value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag_z**(flag\: [Flag](class_generic6dofjoint3d.md)) |const|

If `true`, then there is a linear motor on the Z axis. It will attempt to reach the target velocity while staying within the force limits.

----

[float](class_float.md) **linear_motor_z/force_limit** = `0.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_z**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_z**(param\: [Param](class_generic6dofjoint3d.md)) |const|

**Deprecated:** Use [linear_drive_z/force_limit](class_generic6dofjoint3d.md) instead, which applies in both spring and motor modes.

The maximum force the linear motor can apply on the Z axis while trying to reach the target velocity.

----

[float](class_float.md) **linear_motor_z/target_velocity** = `0.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_z**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_z**(param\: [Param](class_generic6dofjoint3d.md)) |const|

The speed that the linear motor will attempt to reach on the Z axis.

----

[float](class_float.md) **linear_spring_x/damping** = `0.01` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_x**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_x**(param\: [Param](class_generic6dofjoint3d.md)) |const|

contribute

There is currently no description for this property. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **linear_spring_x/enabled** = `false` [🔗](class_generic6dofjoint3d.md)

- |void| **set_flag_x**(flag\: [Flag](class_generic6dofjoint3d.md), value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag_x**(flag\: [Flag](class_generic6dofjoint3d.md)) |const|

contribute

There is currently no description for this property. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[float](class_float.md) **linear_spring_x/equilibrium_point** = `0.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_x**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_x**(param\: [Param](class_generic6dofjoint3d.md)) |const|

contribute

There is currently no description for this property. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[float](class_float.md) **linear_spring_x/stiffness** = `0.01` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_x**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_x**(param\: [Param](class_generic6dofjoint3d.md)) |const|

contribute

There is currently no description for this property. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[float](class_float.md) **linear_spring_y/damping** = `0.01` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_y**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_y**(param\: [Param](class_generic6dofjoint3d.md)) |const|

contribute

There is currently no description for this property. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **linear_spring_y/enabled** = `false` [🔗](class_generic6dofjoint3d.md)

- |void| **set_flag_y**(flag\: [Flag](class_generic6dofjoint3d.md), value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag_y**(flag\: [Flag](class_generic6dofjoint3d.md)) |const|

contribute

There is currently no description for this property. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[float](class_float.md) **linear_spring_y/equilibrium_point** = `0.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_y**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_y**(param\: [Param](class_generic6dofjoint3d.md)) |const|

contribute

There is currently no description for this property. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[float](class_float.md) **linear_spring_y/stiffness** = `0.01` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_y**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_y**(param\: [Param](class_generic6dofjoint3d.md)) |const|

contribute

There is currently no description for this property. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[float](class_float.md) **linear_spring_z/damping** = `0.01` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_z**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_z**(param\: [Param](class_generic6dofjoint3d.md)) |const|

contribute

There is currently no description for this property. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **linear_spring_z/enabled** = `false` [🔗](class_generic6dofjoint3d.md)

- |void| **set_flag_z**(flag\: [Flag](class_generic6dofjoint3d.md), value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag_z**(flag\: [Flag](class_generic6dofjoint3d.md)) |const|

contribute

There is currently no description for this property. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[float](class_float.md) **linear_spring_z/equilibrium_point** = `0.0` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_z**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_z**(param\: [Param](class_generic6dofjoint3d.md)) |const|

contribute

There is currently no description for this property. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[float](class_float.md) **linear_spring_z/stiffness** = `0.01` [🔗](class_generic6dofjoint3d.md)

- |void| **set_param_z**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param_z**(param\: [Param](class_generic6dofjoint3d.md)) |const|

contribute

There is currently no description for this property. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

## Method Descriptions

|void| **clear_angular_target_rotation**() [🔗](class_generic6dofjoint3d.md)

Clears the quaternion angular target. After clearing, the joint is driven by [PARAM_ANGULAR_SPRING_EQUILIBRIUM_POINT](class_generic6dofjoint3d.md) on each axis as configured.

----

[Quaternion](class_quaternion.md) **get_angular_target_rotation**() |const| [🔗](class_generic6dofjoint3d.md)

Returns the joint's current angular target as a body-space quaternion. If no explicit target was set via [set_angular_target_rotation()](class_generic6dofjoint3d.md), the value is derived from [PARAM_ANGULAR_SPRING_EQUILIBRIUM_POINT](class_generic6dofjoint3d.md) on backends that support it; other backends return the identity quaternion.

----

[bool](class_bool.md) **get_flag_x**(flag\: [Flag](class_generic6dofjoint3d.md)) |const| [🔗](class_generic6dofjoint3d.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **get_flag_y**(flag\: [Flag](class_generic6dofjoint3d.md)) |const| [🔗](class_generic6dofjoint3d.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **get_flag_z**(flag\: [Flag](class_generic6dofjoint3d.md)) |const| [🔗](class_generic6dofjoint3d.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[float](class_float.md) **get_param_x**(param\: [Param](class_generic6dofjoint3d.md)) |const| [🔗](class_generic6dofjoint3d.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[float](class_float.md) **get_param_y**(param\: [Param](class_generic6dofjoint3d.md)) |const| [🔗](class_generic6dofjoint3d.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[float](class_float.md) **get_param_z**(param\: [Param](class_generic6dofjoint3d.md)) |const| [🔗](class_generic6dofjoint3d.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **has_target_rotation**() |const| [🔗](class_generic6dofjoint3d.md)

Returns `true` if a quaternion angular target was explicitly set via [set_angular_target_rotation()](class_generic6dofjoint3d.md) and has not been cleared. Returns `false` when the joint is driven by [PARAM_ANGULAR_SPRING_EQUILIBRIUM_POINT](class_generic6dofjoint3d.md) only.

----

|void| **set_angular_target_rotation**(target_rotation\: [Quaternion](class_quaternion.md)) [🔗](class_generic6dofjoint3d.md)

Sets the target angular orientation as a body-space quaternion describing the desired orientation of body B relative to body A. Replaces any previously set target and supersedes [PARAM_ANGULAR_SPRING_EQUILIBRIUM_POINT](class_generic6dofjoint3d.md) until [clear_angular_target_rotation()](class_generic6dofjoint3d.md) is called.

**Note:** Only for Jolt backend. Other 3D physics backends may ignore this value.

----

|void| **set_flag_x**(flag\: [Flag](class_generic6dofjoint3d.md), value\: [bool](class_bool.md)) [🔗](class_generic6dofjoint3d.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **set_flag_y**(flag\: [Flag](class_generic6dofjoint3d.md), value\: [bool](class_bool.md)) [🔗](class_generic6dofjoint3d.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **set_flag_z**(flag\: [Flag](class_generic6dofjoint3d.md), value\: [bool](class_bool.md)) [🔗](class_generic6dofjoint3d.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **set_param_x**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md)) [🔗](class_generic6dofjoint3d.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **set_param_y**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md)) [🔗](class_generic6dofjoint3d.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **set_param_z**(param\: [Param](class_generic6dofjoint3d.md), value\: [float](class_float.md)) [🔗](class_generic6dofjoint3d.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
