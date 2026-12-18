---
title: "PinJoint3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_pinjoint3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_pinjoint3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_pinjoint3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5400441b8268c7a4220cf30ada6a4f2bbee03f9d405a3d421ea83535a04d0bca
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PinJoint3D

**Inherits:** [Joint3D](class_joint3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A physics joint that attaches two 3D physics bodies at a single point, allowing them to freely rotate.

## Description

A physics joint that attaches two 3D physics bodies at a single point, allowing them to freely rotate. For example, a [RigidBody3D](class_rigidbody3d.md) can be attached to a [StaticBody3D](class_staticbody3d.md) to create a pendulum or a seesaw.

## Properties

| [float](class_float.md) | [params/bias](class_pinjoint3d.md) | `0.3` |
| --- | --- | --- |
| [float](class_float.md) | [params/damping](class_pinjoint3d.md) | `1.0` |
| [float](class_float.md) | [params/impulse_clamp](class_pinjoint3d.md) | `0.0` |

## Methods

| [float](class_float.md) | [get_param](class_pinjoint3d.md)(param\: [Param](class_pinjoint3d.md)) \|const\| |
| --- | --- |
| \|void\| | [set_param](class_pinjoint3d.md)(param\: [Param](class_pinjoint3d.md), value\: [float](class_float.md)) |

----

## Enumerations

enum **Param**: [🔗](class_pinjoint3d.md)

[Param](class_pinjoint3d.md) **PARAM_BIAS** = `0`

The force with which the pinned objects stay in positional relation to each other. The higher, the stronger.

[Param](class_pinjoint3d.md) **PARAM_DAMPING** = `1`

The force with which the pinned objects stay in velocity relation to each other. The higher, the stronger.

[Param](class_pinjoint3d.md) **PARAM_IMPULSE_CLAMP** = `2`

If above 0, this value is the maximum value for an impulse that this Joint3D produces.

----

## Property Descriptions

[float](class_float.md) **params/bias** = `0.3` [🔗](class_pinjoint3d.md)

- |void| **set_param**(param\: [Param](class_pinjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_pinjoint3d.md)) |const|

The force with which the pinned objects stay in positional relation to each other. The higher, the stronger.

----

[float](class_float.md) **params/damping** = `1.0` [🔗](class_pinjoint3d.md)

- |void| **set_param**(param\: [Param](class_pinjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_pinjoint3d.md)) |const|

The force with which the pinned objects stay in velocity relation to each other. The higher, the stronger.

----

[float](class_float.md) **params/impulse_clamp** = `0.0` [🔗](class_pinjoint3d.md)

- |void| **set_param**(param\: [Param](class_pinjoint3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_pinjoint3d.md)) |const|

If above 0, this value is the maximum value for an impulse that this Joint3D produces.

----

## Method Descriptions

[float](class_float.md) **get_param**(param\: [Param](class_pinjoint3d.md)) |const| [🔗](class_pinjoint3d.md)

Returns the value of the specified parameter.

----

|void| **set_param**(param\: [Param](class_pinjoint3d.md), value\: [float](class_float.md)) [🔗](class_pinjoint3d.md)

Sets the value of the specified parameter.
