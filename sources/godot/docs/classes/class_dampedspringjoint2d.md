---
title: "DampedSpringJoint2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_dampedspringjoint2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_dampedspringjoint2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_dampedspringjoint2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: cc99dfd007476bd700e61d73b5f74998612449b1526f7d43454469e9a80395a1
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# DampedSpringJoint2D

**Inherits:** [Joint2D](class_joint2d.md) **<** [Node2D](class_node2d.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A physics joint that connects two 2D physics bodies with a spring-like force.

## Description

A physics joint that connects two 2D physics bodies with a spring-like force. This behaves like a spring that always wants to stretch to a given length.

## Properties

| [float](class_float.md) | [damping](class_dampedspringjoint2d.md) | `1.0` |
| --- | --- | --- |
| [float](class_float.md) | [length](class_dampedspringjoint2d.md) | `50.0` |
| [float](class_float.md) | [rest_length](class_dampedspringjoint2d.md) | `0.0` |
| [float](class_float.md) | [stiffness](class_dampedspringjoint2d.md) | `20.0` |

----

## Property Descriptions

[float](class_float.md) **damping** = `1.0` [🔗](class_dampedspringjoint2d.md)

- |void| **set_damping**(value\: [float](class_float.md))
- [float](class_float.md) **get_damping**()

The spring joint's damping ratio. A value between `0` and `1`. When the two bodies move into different directions the system tries to align them to the spring axis again. A high [damping](class_dampedspringjoint2d.md) value forces the attached bodies to align faster.

----

[float](class_float.md) **length** = `50.0` [🔗](class_dampedspringjoint2d.md)

- |void| **set_length**(value\: [float](class_float.md))
- [float](class_float.md) **get_length**()

The spring joint's maximum length. The two attached bodies cannot stretch it past this value.

----

[float](class_float.md) **rest_length** = `0.0` [🔗](class_dampedspringjoint2d.md)

- |void| **set_rest_length**(value\: [float](class_float.md))
- [float](class_float.md) **get_rest_length**()

When the bodies attached to the spring joint move they stretch or squash it. The joint always tries to resize towards this length.

----

[float](class_float.md) **stiffness** = `20.0` [🔗](class_dampedspringjoint2d.md)

- |void| **set_stiffness**(value\: [float](class_float.md))
- [float](class_float.md) **get_stiffness**()

The higher the value, the less the bodies attached to the joint will deform it. The joint applies an opposing force to the bodies, the product of the stiffness multiplied by the size difference from its resting length.
