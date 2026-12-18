---
title: "HingeJoint3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_hingejoint3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_hingejoint3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_hingejoint3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8e4d2ccf9f8dab8530150030a54c94c8363e3dd277de4fe3aacc5c5f0e8b05e6
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# HingeJoint3D

**Inherits:** [Joint3D](class_joint3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A physics joint that restricts the rotation of a 3D physics body around an axis relative to another physics body.

## Description

A physics joint that restricts the rotation of a 3D physics body around an axis relative to another physics body. For example, Body A can be a [StaticBody3D](class_staticbody3d.md) representing a door hinge that a [RigidBody3D](class_rigidbody3d.md) rotates around.

## Properties

| [float](class_float.md) | [angular_limit/bias](class_hingejoint3d.md) | `0.3` |
| --- | --- | --- |
| [bool](class_bool.md) | [angular_limit/enable](class_hingejoint3d.md) | `false` |
| [float](class_float.md) | [angular_limit/lower](class_hingejoint3d.md) | `-1.5707964` |
| [float](class_float.md) | [angular_limit/relaxation](class_hingejoint3d.md) | `1.0` |
| [float](class_float.md) | [angular_limit/softness](class_hingejoint3d.md) | `0.9` |
| [float](class_float.md) | [angular_limit/upper](class_hingejoint3d.md) | `1.5707964` |
| [bool](class_bool.md) | [motor/enable](class_hingejoint3d.md) | `false` |
| [float](class_float.md) | [motor/max_impulse](class_hingejoint3d.md) | `1.0` |
| [float](class_float.md) | [motor/target_velocity](class_hingejoint3d.md) | `1.0` |
| [float](class_float.md) | [params/bias](class_hingejoint3d.md) | `0.3` |

## Methods

| [bool](class_bool.md) | [get_flag](class_hingejoint3d.md)(flag\: [Flag](class_hingejoint3d.md)) \|const\| |
| --- | --- |
| [float](class_float.md) | [get_param](class_hingejoint3d.md)(param\: [Param](class_hingejoint3d.md)) \|const\| |
| \|void\| | [set_flag](class_hingejoint3d.md)(flag\: [Flag](class_hingejoint3d.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [set_param](class_hingejoint3d.md)(param\: [Param](class_hingejoint3d.md), value\: [float](class_float.md)) |

----

## Enumerations

enum **Param**: [🔗](class_hingejoint3d.md)

[Param](class_hingejoint3d.md) **PARAM_BIAS** = `0`

The speed with which the two bodies get pulled together when they move in different directions.

[Param](class_hingejoint3d.md) **PARAM_LIMIT_UPPER** = `1`

The maximum rotation. Only active if [angular_limit/enable](class_hingejoint3d.md) is `true`.

[Param](class_hingejoint3d.md) **PARAM_LIMIT_LOWER** = `2`

The minimum rotation. Only active if [angular_limit/enable](class_hingejoint3d.md) is `true`.

[Param](class_hingejoint3d.md) **PARAM_LIMIT_BIAS** = `3`

The speed with which the rotation across the axis perpendicular to the hinge gets corrected.

[Param](class_hingejoint3d.md) **PARAM_LIMIT_SOFTNESS** = `4`

**Deprecated:** This property is never used by the engine and is kept for compatibility purpose.

[Param](class_hingejoint3d.md) **PARAM_LIMIT_RELAXATION** = `5`

The lower this value, the more the rotation gets slowed down.

[Param](class_hingejoint3d.md) **PARAM_MOTOR_TARGET_VELOCITY** = `6`

Target speed for the motor.

[Param](class_hingejoint3d.md) **PARAM_MOTOR_MAX_IMPULSE** = `7`

Maximum acceleration for the motor.

[Param](class_hingejoint3d.md) **PARAM_MAX** = `8`

Represents the size of the [Param](class_hingejoint3d.md) enum.

----

enum **Flag**: [🔗](class_hingejoint3d.md)

[Flag](class_hingejoint3d.md) **FLAG_USE_LIMIT** = `0`

If `true`, the hinges maximum and minimum rotation, defined by [angular_limit/lower](class_hingejoint3d.md) and [angular_limit/upper](class_hingejoint3d.md) has effects.

[Flag](class_hingejoint3d.md) **FLAG_ENABLE_MOTOR** = `1`

When activated, a motor turns the hinge.

[Flag](class_hingejoint3d.md) **FLAG_MAX** = `2`

Represents the size of the [Flag](class_hingejoint3d.md) enum.

----

## Property Descriptions

[float](class_float.md) **angular_limit/bias** = `0.3` [🔗](class_hingejoint3d.md)

- |void| **set_param**(param\: [Param](class_hingejoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_hingejoint3d.md)) |const|

The speed with which the rotation across the axis perpendicular to the hinge gets corrected.

----

[bool](class_bool.md) **angular_limit/enable** = `false` [🔗](class_hingejoint3d.md)

- |void| **set_flag**(flag\: [Flag](class_hingejoint3d.md), enabled\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag**(flag\: [Flag](class_hingejoint3d.md)) |const|

If `true`, the hinges maximum and minimum rotation, defined by [angular_limit/lower](class_hingejoint3d.md) and [angular_limit/upper](class_hingejoint3d.md) has effects.

----

[float](class_float.md) **angular_limit/lower** = `-1.5707964` [🔗](class_hingejoint3d.md)

- |void| **set_param**(param\: [Param](class_hingejoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_hingejoint3d.md)) |const|

The minimum rotation. Only active if [angular_limit/enable](class_hingejoint3d.md) is `true`.

----

[float](class_float.md) **angular_limit/relaxation** = `1.0` [🔗](class_hingejoint3d.md)

- |void| **set_param**(param\: [Param](class_hingejoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_hingejoint3d.md)) |const|

The lower this value, the more the rotation gets slowed down.

----

[float](class_float.md) **angular_limit/softness** = `0.9` [🔗](class_hingejoint3d.md)

- |void| **set_param**(param\: [Param](class_hingejoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_hingejoint3d.md)) |const|

**Deprecated:** This property is never set by the engine and is kept for compatibility purposes.

----

[float](class_float.md) **angular_limit/upper** = `1.5707964` [🔗](class_hingejoint3d.md)

- |void| **set_param**(param\: [Param](class_hingejoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_hingejoint3d.md)) |const|

The maximum rotation. Only active if [angular_limit/enable](class_hingejoint3d.md) is `true`.

----

[bool](class_bool.md) **motor/enable** = `false` [🔗](class_hingejoint3d.md)

- |void| **set_flag**(flag\: [Flag](class_hingejoint3d.md), enabled\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag**(flag\: [Flag](class_hingejoint3d.md)) |const|

When activated, a motor turns the hinge.

----

[float](class_float.md) **motor/max_impulse** = `1.0` [🔗](class_hingejoint3d.md)

- |void| **set_param**(param\: [Param](class_hingejoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_hingejoint3d.md)) |const|

Maximum acceleration for the motor.

----

[float](class_float.md) **motor/target_velocity** = `1.0` [🔗](class_hingejoint3d.md)

- |void| **set_param**(param\: [Param](class_hingejoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_hingejoint3d.md)) |const|

Target speed for the motor.

----

[float](class_float.md) **params/bias** = `0.3` [🔗](class_hingejoint3d.md)

- |void| **set_param**(param\: [Param](class_hingejoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_hingejoint3d.md)) |const|

The speed with which the two bodies get pulled together when they move in different directions.

----

## Method Descriptions

[bool](class_bool.md) **get_flag**(flag\: [Flag](class_hingejoint3d.md)) |const| [🔗](class_hingejoint3d.md)

Returns the value of the specified flag.

----

[float](class_float.md) **get_param**(param\: [Param](class_hingejoint3d.md)) |const| [🔗](class_hingejoint3d.md)

Returns the value of the specified parameter.

----

|void| **set_flag**(flag\: [Flag](class_hingejoint3d.md), enabled\: [bool](class_bool.md)) [🔗](class_hingejoint3d.md)

If `true`, enables the specified flag.

----

|void| **set_param**(param\: [Param](class_hingejoint3d.md), value\: [float](class_float.md)) [🔗](class_hingejoint3d.md)

Sets the value of the specified parameter.
