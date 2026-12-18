---
title: "PinJoint2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_pinjoint2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_pinjoint2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_pinjoint2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 91db06008159c7fcfb32417b1a7bf284a87acc1358af45322b699847ea70833d
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PinJoint2D

**Inherits:** [Joint2D](class_joint2d.md) **<** [Node2D](class_node2d.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A physics joint that attaches two 2D physics bodies at a single point, allowing them to freely rotate.

## Description

A physics joint that attaches two 2D physics bodies at a single point, allowing them to freely rotate. For example, a [RigidBody2D](class_rigidbody2d.md) can be attached to a [StaticBody2D](class_staticbody2d.md) to create a pendulum or a seesaw.

## Properties

| [bool](class_bool.md) | [angular_limit_enabled](class_pinjoint2d.md) | `false` |
| --- | --- | --- |
| [float](class_float.md) | [angular_limit_lower](class_pinjoint2d.md) | `0.0` |
| [float](class_float.md) | [angular_limit_upper](class_pinjoint2d.md) | `0.0` |
| [bool](class_bool.md) | [motor_enabled](class_pinjoint2d.md) | `false` |
| [float](class_float.md) | [motor_target_velocity](class_pinjoint2d.md) | `0.0` |
| [float](class_float.md) | [softness](class_pinjoint2d.md) | `0.0` |

----

## Property Descriptions

[bool](class_bool.md) **angular_limit_enabled** = `false` [🔗](class_pinjoint2d.md)

- |void| **set_angular_limit_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_angular_limit_enabled**()

If `true`, the pin maximum and minimum rotation, defined by [angular_limit_lower](class_pinjoint2d.md) and [angular_limit_upper](class_pinjoint2d.md) are applied.

----

[float](class_float.md) **angular_limit_lower** = `0.0` [🔗](class_pinjoint2d.md)

- |void| **set_angular_limit_lower**(value\: [float](class_float.md))
- [float](class_float.md) **get_angular_limit_lower**()

The minimum rotation. Only active if [angular_limit_enabled](class_pinjoint2d.md) is `true`.

----

[float](class_float.md) **angular_limit_upper** = `0.0` [🔗](class_pinjoint2d.md)

- |void| **set_angular_limit_upper**(value\: [float](class_float.md))
- [float](class_float.md) **get_angular_limit_upper**()

The maximum rotation. Only active if [angular_limit_enabled](class_pinjoint2d.md) is `true`.

----

[bool](class_bool.md) **motor_enabled** = `false` [🔗](class_pinjoint2d.md)

- |void| **set_motor_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_motor_enabled**()

When activated, a motor turns the pin.

----

[float](class_float.md) **motor_target_velocity** = `0.0` [🔗](class_pinjoint2d.md)

- |void| **set_motor_target_velocity**(value\: [float](class_float.md))
- [float](class_float.md) **get_motor_target_velocity**()

Target speed for the motor. In radians per second.

----

[float](class_float.md) **softness** = `0.0` [🔗](class_pinjoint2d.md)

- |void| **set_softness**(value\: [float](class_float.md))
- [float](class_float.md) **get_softness**()

The higher this value, the more the bond to the pinned partner can flex.
