---
title: "SliderJoint3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_sliderjoint3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_sliderjoint3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_sliderjoint3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6ea2a50f0c8ce21dd498d581ed936449bacf029e1d2ccd532f407395c0b8f190
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# SliderJoint3D

**Inherits:** [Joint3D](class_joint3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A physics joint that restricts the movement of a 3D physics body along an axis relative to another physics body.

## Description

A physics joint that restricts the movement of a 3D physics body along an axis relative to another physics body. For example, Body A could be a [StaticBody3D](class_staticbody3d.md) representing a piston base, while Body B could be a [RigidBody3D](class_rigidbody3d.md) representing the piston head, moving up and down.

## Properties

| [float](class_float.md) | [angular_limit/damping](class_sliderjoint3d.md) | `0.0` |
| --- | --- | --- |
| [float](class_float.md) | [angular_limit/lower_angle](class_sliderjoint3d.md) | `0.0` |
| [float](class_float.md) | [angular_limit/restitution](class_sliderjoint3d.md) | `0.7` |
| [float](class_float.md) | [angular_limit/softness](class_sliderjoint3d.md) | `1.0` |
| [float](class_float.md) | [angular_limit/upper_angle](class_sliderjoint3d.md) | `0.0` |
| [float](class_float.md) | [angular_motion/damping](class_sliderjoint3d.md) | `1.0` |
| [float](class_float.md) | [angular_motion/restitution](class_sliderjoint3d.md) | `0.7` |
| [float](class_float.md) | [angular_motion/softness](class_sliderjoint3d.md) | `1.0` |
| [float](class_float.md) | [angular_ortho/damping](class_sliderjoint3d.md) | `1.0` |
| [float](class_float.md) | [angular_ortho/restitution](class_sliderjoint3d.md) | `0.7` |
| [float](class_float.md) | [angular_ortho/softness](class_sliderjoint3d.md) | `1.0` |
| [float](class_float.md) | [linear_limit/damping](class_sliderjoint3d.md) | `1.0` |
| [float](class_float.md) | [linear_limit/lower_distance](class_sliderjoint3d.md) | `-1.0` |
| [float](class_float.md) | [linear_limit/restitution](class_sliderjoint3d.md) | `0.7` |
| [float](class_float.md) | [linear_limit/softness](class_sliderjoint3d.md) | `1.0` |
| [float](class_float.md) | [linear_limit/upper_distance](class_sliderjoint3d.md) | `1.0` |
| [float](class_float.md) | [linear_motion/damping](class_sliderjoint3d.md) | `0.0` |
| [float](class_float.md) | [linear_motion/restitution](class_sliderjoint3d.md) | `0.7` |
| [float](class_float.md) | [linear_motion/softness](class_sliderjoint3d.md) | `1.0` |
| [float](class_float.md) | [linear_ortho/damping](class_sliderjoint3d.md) | `1.0` |
| [float](class_float.md) | [linear_ortho/restitution](class_sliderjoint3d.md) | `0.7` |
| [float](class_float.md) | [linear_ortho/softness](class_sliderjoint3d.md) | `1.0` |

## Methods

| [float](class_float.md) | [get_param](class_sliderjoint3d.md)(param\: [Param](class_sliderjoint3d.md)) \|const\| |
| --- | --- |
| \|void\| | [set_param](class_sliderjoint3d.md)(param\: [Param](class_sliderjoint3d.md), value\: [float](class_float.md)) |

----

## Enumerations

enum **Param**: [🔗](class_sliderjoint3d.md)

[Param](class_sliderjoint3d.md) **PARAM_LINEAR_LIMIT_UPPER** = `0`

Constant for accessing [linear_limit/upper_distance](class_sliderjoint3d.md). The maximum difference between the pivot points on their X axis before damping happens.

[Param](class_sliderjoint3d.md) **PARAM_LINEAR_LIMIT_LOWER** = `1`

Constant for accessing [linear_limit/lower_distance](class_sliderjoint3d.md). The minimum difference between the pivot points on their X axis before damping happens.

[Param](class_sliderjoint3d.md) **PARAM_LINEAR_LIMIT_SOFTNESS** = `2`

Constant for accessing [linear_limit/softness](class_sliderjoint3d.md). A factor applied to the movement across the slider axis once the limits get surpassed. The lower, the slower the movement.

[Param](class_sliderjoint3d.md) **PARAM_LINEAR_LIMIT_RESTITUTION** = `3`

Constant for accessing [linear_limit/restitution](class_sliderjoint3d.md). The amount of restitution once the limits are surpassed. The lower, the more velocity-energy gets lost.

[Param](class_sliderjoint3d.md) **PARAM_LINEAR_LIMIT_DAMPING** = `4`

Constant for accessing [linear_limit/damping](class_sliderjoint3d.md). The amount of damping once the slider limits are surpassed.

[Param](class_sliderjoint3d.md) **PARAM_LINEAR_MOTION_SOFTNESS** = `5`

Constant for accessing [linear_motion/softness](class_sliderjoint3d.md). A factor applied to the movement across the slider axis as long as the slider is in the limits. The lower, the slower the movement.

[Param](class_sliderjoint3d.md) **PARAM_LINEAR_MOTION_RESTITUTION** = `6`

Constant for accessing [linear_motion/restitution](class_sliderjoint3d.md). The amount of restitution inside the slider limits.

[Param](class_sliderjoint3d.md) **PARAM_LINEAR_MOTION_DAMPING** = `7`

Constant for accessing [linear_motion/damping](class_sliderjoint3d.md). The amount of damping inside the slider limits.

[Param](class_sliderjoint3d.md) **PARAM_LINEAR_ORTHOGONAL_SOFTNESS** = `8`

Constant for accessing [linear_ortho/softness](class_sliderjoint3d.md). A factor applied to the movement across axes orthogonal to the slider.

[Param](class_sliderjoint3d.md) **PARAM_LINEAR_ORTHOGONAL_RESTITUTION** = `9`

Constant for accessing [linear_motion/restitution](class_sliderjoint3d.md). The amount of restitution when movement is across axes orthogonal to the slider.

[Param](class_sliderjoint3d.md) **PARAM_LINEAR_ORTHOGONAL_DAMPING** = `10`

Constant for accessing [linear_motion/damping](class_sliderjoint3d.md). The amount of damping when movement is across axes orthogonal to the slider.

[Param](class_sliderjoint3d.md) **PARAM_ANGULAR_LIMIT_UPPER** = `11`

Constant for accessing [angular_limit/upper_angle](class_sliderjoint3d.md). The upper limit of rotation in the slider.

[Param](class_sliderjoint3d.md) **PARAM_ANGULAR_LIMIT_LOWER** = `12`

Constant for accessing [angular_limit/lower_angle](class_sliderjoint3d.md). The lower limit of rotation in the slider.

[Param](class_sliderjoint3d.md) **PARAM_ANGULAR_LIMIT_SOFTNESS** = `13`

Constant for accessing [angular_limit/softness](class_sliderjoint3d.md). A factor applied to the all rotation once the limit is surpassed.

[Param](class_sliderjoint3d.md) **PARAM_ANGULAR_LIMIT_RESTITUTION** = `14`

Constant for accessing [angular_limit/restitution](class_sliderjoint3d.md). The amount of restitution of the rotation when the limit is surpassed.

[Param](class_sliderjoint3d.md) **PARAM_ANGULAR_LIMIT_DAMPING** = `15`

Constant for accessing [angular_limit/damping](class_sliderjoint3d.md). The amount of damping of the rotation when the limit is surpassed.

[Param](class_sliderjoint3d.md) **PARAM_ANGULAR_MOTION_SOFTNESS** = `16`

Constant for accessing [angular_motion/softness](class_sliderjoint3d.md). A factor applied to the all rotation in the limits.

[Param](class_sliderjoint3d.md) **PARAM_ANGULAR_MOTION_RESTITUTION** = `17`

Constant for accessing [angular_motion/restitution](class_sliderjoint3d.md). The amount of restitution of the rotation in the limits.

[Param](class_sliderjoint3d.md) **PARAM_ANGULAR_MOTION_DAMPING** = `18`

Constant for accessing [angular_motion/damping](class_sliderjoint3d.md). The amount of damping of the rotation in the limits.

[Param](class_sliderjoint3d.md) **PARAM_ANGULAR_ORTHOGONAL_SOFTNESS** = `19`

Constant for accessing [angular_ortho/softness](class_sliderjoint3d.md). A factor applied to the all rotation across axes orthogonal to the slider.

[Param](class_sliderjoint3d.md) **PARAM_ANGULAR_ORTHOGONAL_RESTITUTION** = `20`

Constant for accessing [angular_ortho/restitution](class_sliderjoint3d.md). The amount of restitution of the rotation across axes orthogonal to the slider.

[Param](class_sliderjoint3d.md) **PARAM_ANGULAR_ORTHOGONAL_DAMPING** = `21`

Constant for accessing [angular_ortho/damping](class_sliderjoint3d.md). The amount of damping of the rotation across axes orthogonal to the slider.

[Param](class_sliderjoint3d.md) **PARAM_MAX** = `22`

Represents the size of the [Param](class_sliderjoint3d.md) enum.

----

## Property Descriptions

[float](class_float.md) **angular_limit/damping** = `0.0` [🔗](class_sliderjoint3d.md)

- |void| **set_param**(param\: [Param](class_sliderjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_sliderjoint3d.md)) |const|

The amount of damping of the rotation when the limit is surpassed.

A lower damping value allows a rotation initiated by body A to travel to body B slower.

----

[float](class_float.md) **angular_limit/lower_angle** = `0.0` [🔗](class_sliderjoint3d.md)

- |void| **set_param**(param\: [Param](class_sliderjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_sliderjoint3d.md)) |const|

The lower limit of rotation in the slider.

----

[float](class_float.md) **angular_limit/restitution** = `0.7` [🔗](class_sliderjoint3d.md)

- |void| **set_param**(param\: [Param](class_sliderjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_sliderjoint3d.md)) |const|

The amount of restitution of the rotation when the limit is surpassed.

Does not affect damping.

----

[float](class_float.md) **angular_limit/softness** = `1.0` [🔗](class_sliderjoint3d.md)

- |void| **set_param**(param\: [Param](class_sliderjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_sliderjoint3d.md)) |const|

A factor applied to the all rotation once the limit is surpassed.

Makes all rotation slower when between 0 and 1.

----

[float](class_float.md) **angular_limit/upper_angle** = `0.0` [🔗](class_sliderjoint3d.md)

- |void| **set_param**(param\: [Param](class_sliderjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_sliderjoint3d.md)) |const|

The upper limit of rotation in the slider.

----

[float](class_float.md) **angular_motion/damping** = `1.0` [🔗](class_sliderjoint3d.md)

- |void| **set_param**(param\: [Param](class_sliderjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_sliderjoint3d.md)) |const|

The amount of damping of the rotation in the limits.

----

[float](class_float.md) **angular_motion/restitution** = `0.7` [🔗](class_sliderjoint3d.md)

- |void| **set_param**(param\: [Param](class_sliderjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_sliderjoint3d.md)) |const|

The amount of restitution of the rotation in the limits.

----

[float](class_float.md) **angular_motion/softness** = `1.0` [🔗](class_sliderjoint3d.md)

- |void| **set_param**(param\: [Param](class_sliderjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_sliderjoint3d.md)) |const|

A factor applied to the all rotation in the limits.

----

[float](class_float.md) **angular_ortho/damping** = `1.0` [🔗](class_sliderjoint3d.md)

- |void| **set_param**(param\: [Param](class_sliderjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_sliderjoint3d.md)) |const|

The amount of damping of the rotation across axes orthogonal to the slider.

----

[float](class_float.md) **angular_ortho/restitution** = `0.7` [🔗](class_sliderjoint3d.md)

- |void| **set_param**(param\: [Param](class_sliderjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_sliderjoint3d.md)) |const|

The amount of restitution of the rotation across axes orthogonal to the slider.

----

[float](class_float.md) **angular_ortho/softness** = `1.0` [🔗](class_sliderjoint3d.md)

- |void| **set_param**(param\: [Param](class_sliderjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_sliderjoint3d.md)) |const|

A factor applied to the all rotation across axes orthogonal to the slider.

----

[float](class_float.md) **linear_limit/damping** = `1.0` [🔗](class_sliderjoint3d.md)

- |void| **set_param**(param\: [Param](class_sliderjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_sliderjoint3d.md)) |const|

The amount of damping that happens once the limit defined by [linear_limit/lower_distance](class_sliderjoint3d.md) and [linear_limit/upper_distance](class_sliderjoint3d.md) is surpassed.

----

[float](class_float.md) **linear_limit/lower_distance** = `-1.0` [🔗](class_sliderjoint3d.md)

- |void| **set_param**(param\: [Param](class_sliderjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_sliderjoint3d.md)) |const|

The minimum difference between the pivot points on their X axis before damping happens.

----

[float](class_float.md) **linear_limit/restitution** = `0.7` [🔗](class_sliderjoint3d.md)

- |void| **set_param**(param\: [Param](class_sliderjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_sliderjoint3d.md)) |const|

The amount of restitution once the limits are surpassed. The lower, the more velocity-energy gets lost.

----

[float](class_float.md) **linear_limit/softness** = `1.0` [🔗](class_sliderjoint3d.md)

- |void| **set_param**(param\: [Param](class_sliderjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_sliderjoint3d.md)) |const|

A factor applied to the movement across the slider axis once the limits get surpassed. The lower, the slower the movement.

----

[float](class_float.md) **linear_limit/upper_distance** = `1.0` [🔗](class_sliderjoint3d.md)

- |void| **set_param**(param\: [Param](class_sliderjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_sliderjoint3d.md)) |const|

The maximum difference between the pivot points on their X axis before damping happens.

----

[float](class_float.md) **linear_motion/damping** = `0.0` [🔗](class_sliderjoint3d.md)

- |void| **set_param**(param\: [Param](class_sliderjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_sliderjoint3d.md)) |const|

The amount of damping inside the slider limits.

----

[float](class_float.md) **linear_motion/restitution** = `0.7` [🔗](class_sliderjoint3d.md)

- |void| **set_param**(param\: [Param](class_sliderjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_sliderjoint3d.md)) |const|

The amount of restitution inside the slider limits.

----

[float](class_float.md) **linear_motion/softness** = `1.0` [🔗](class_sliderjoint3d.md)

- |void| **set_param**(param\: [Param](class_sliderjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_sliderjoint3d.md)) |const|

A factor applied to the movement across the slider axis as long as the slider is in the limits. The lower, the slower the movement.

----

[float](class_float.md) **linear_ortho/damping** = `1.0` [🔗](class_sliderjoint3d.md)

- |void| **set_param**(param\: [Param](class_sliderjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_sliderjoint3d.md)) |const|

The amount of damping when movement is across axes orthogonal to the slider.

----

[float](class_float.md) **linear_ortho/restitution** = `0.7` [🔗](class_sliderjoint3d.md)

- |void| **set_param**(param\: [Param](class_sliderjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_sliderjoint3d.md)) |const|

The amount of restitution when movement is across axes orthogonal to the slider.

----

[float](class_float.md) **linear_ortho/softness** = `1.0` [🔗](class_sliderjoint3d.md)

- |void| **set_param**(param\: [Param](class_sliderjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_sliderjoint3d.md)) |const|

A factor applied to the movement across axes orthogonal to the slider.

----

## Method Descriptions

[float](class_float.md) **get_param**(param\: [Param](class_sliderjoint3d.md)) |const| [🔗](class_sliderjoint3d.md)

Returns the value of the given parameter.

----

|void| **set_param**(param\: [Param](class_sliderjoint3d.md), value\: [float](class_float.md)) [🔗](class_sliderjoint3d.md)

Assigns `value` to the given parameter.
