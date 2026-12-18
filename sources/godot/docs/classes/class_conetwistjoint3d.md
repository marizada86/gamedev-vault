---
title: "ConeTwistJoint3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_conetwistjoint3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_conetwistjoint3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_conetwistjoint3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f91fa754584dae3fb0cf85c6e4c582dbe83ef6bdf10831e63ad041828b8f4391
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ConeTwistJoint3D

**Inherits:** [Joint3D](class_joint3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A physics joint that connects two 3D physics bodies in a way that simulates a ball-and-socket joint.

## Description

A physics joint that connects two 3D physics bodies in a way that simulates a ball-and-socket joint. The twist axis is initiated as the X axis of the **ConeTwistJoint3D**. Once the physics bodies swing, the twist axis is calculated as the middle of the X axes of the joint in the local space of the two physics bodies. Useful for limbs like shoulders and hips, lamps hanging off a ceiling, etc.

## Properties

| [float](class_float.md) | [bias](class_conetwistjoint3d.md) | `0.3` |
| --- | --- | --- |
| [float](class_float.md) | [relaxation](class_conetwistjoint3d.md) | `1.0` |
| [float](class_float.md) | [softness](class_conetwistjoint3d.md) | `0.8` |
| [float](class_float.md) | [swing_span](class_conetwistjoint3d.md) | `0.7853982` |
| [float](class_float.md) | [twist_span](class_conetwistjoint3d.md) | `3.1415927` |

## Methods

| [float](class_float.md) | [get_param](class_conetwistjoint3d.md)(param\: [Param](class_conetwistjoint3d.md)) \|const\| |
| --- | --- |
| \|void\| | [set_param](class_conetwistjoint3d.md)(param\: [Param](class_conetwistjoint3d.md), value\: [float](class_float.md)) |

----

## Enumerations

enum **Param**: [🔗](class_conetwistjoint3d.md)

[Param](class_conetwistjoint3d.md) **PARAM_SWING_SPAN** = `0`

Swing is rotation from side to side, around the axis perpendicular to the twist axis.

The swing span defines, how much rotation will not get corrected along the swing axis.

Could be defined as looseness in the **ConeTwistJoint3D**.

If below 0.05, this behavior is locked.

[Param](class_conetwistjoint3d.md) **PARAM_TWIST_SPAN** = `1`

Twist is the rotation around the twist axis, this value defined how far the joint can twist.

Twist is locked if below 0.05.

[Param](class_conetwistjoint3d.md) **PARAM_BIAS** = `2`

The speed with which the swing or twist will take place.

The higher, the faster.

[Param](class_conetwistjoint3d.md) **PARAM_SOFTNESS** = `3`

The ease with which the joint starts to twist. If it's too low, it takes more force to start twisting the joint.

[Param](class_conetwistjoint3d.md) **PARAM_RELAXATION** = `4`

Defines, how fast the swing- and twist-speed-difference on both sides gets synced.

[Param](class_conetwistjoint3d.md) **PARAM_MAX** = `5`

Represents the size of the [Param](class_conetwistjoint3d.md) enum.

----

## Property Descriptions

[float](class_float.md) **bias** = `0.3` [🔗](class_conetwistjoint3d.md)

- |void| **set_param**(param\: [Param](class_conetwistjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_conetwistjoint3d.md)) |const|

The speed with which the swing or twist will take place.

The higher, the faster.

----

[float](class_float.md) **relaxation** = `1.0` [🔗](class_conetwistjoint3d.md)

- |void| **set_param**(param\: [Param](class_conetwistjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_conetwistjoint3d.md)) |const|

Defines, how fast the swing- and twist-speed-difference on both sides gets synced.

----

[float](class_float.md) **softness** = `0.8` [🔗](class_conetwistjoint3d.md)

- |void| **set_param**(param\: [Param](class_conetwistjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_conetwistjoint3d.md)) |const|

The ease with which the joint starts to twist. If it's too low, it takes more force to start twisting the joint.

----

[float](class_float.md) **swing_span** = `0.7853982` [🔗](class_conetwistjoint3d.md)

- |void| **set_param**(param\: [Param](class_conetwistjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_conetwistjoint3d.md)) |const|

Swing is rotation from side to side, around the axis perpendicular to the twist axis.

The swing span defines, how much rotation will not get corrected along the swing axis.

Could be defined as looseness in the **ConeTwistJoint3D**.

If below 0.05, this behavior is locked.

----

[float](class_float.md) **twist_span** = `3.1415927` [🔗](class_conetwistjoint3d.md)

- |void| **set_param**(param\: [Param](class_conetwistjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_conetwistjoint3d.md)) |const|

Twist is the rotation around the twist axis, this value defined how far the joint can twist.

Twist is locked if below 0.05.

----

## Method Descriptions

[float](class_float.md) **get_param**(param\: [Param](class_conetwistjoint3d.md)) |const| [🔗](class_conetwistjoint3d.md)

Returns the value of the specified parameter.

----

|void| **set_param**(param\: [Param](class_conetwistjoint3d.md), value\: [float](class_float.md)) [🔗](class_conetwistjoint3d.md)

Sets the value of the specified parameter.
