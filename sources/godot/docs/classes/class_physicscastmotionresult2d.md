---
title: "PhysicsCastMotionResult2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_physicscastmotionresult2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_physicscastmotionresult2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_physicscastmotionresult2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: fa09f3ea108ad0985414c9ebba751df3f418a6b0734038fec1eab7a1ffd7b648
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PhysicsCastMotionResult2D

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Stores the result of a shape motion cast query.

## Description

This class contains the safe and unsafe fractions computed by [PhysicsDirectSpaceState2D.cast_motion_into()](class_physicsdirectspacestate2d.md).

**Note:** For optimal performance results, it is recommended to create this object in advance, store it, and reuse it for every subsequent query.

## Properties

| [float](class_float.md) | [safe_fraction](class_physicscastmotionresult2d.md) | `1.0` |
| --- | --- | --- |
| [float](class_float.md) | [unsafe_fraction](class_physicscastmotionresult2d.md) | `1.0` |

----

## Property Descriptions

[float](class_float.md) **safe_fraction** = `1.0` [🔗](class_physicscastmotionresult2d.md)

- [float](class_float.md) **get_safe_fraction**()

The maximum fraction of the motion that can be made without a collision.

----

[float](class_float.md) **unsafe_fraction** = `1.0` [🔗](class_physicscastmotionresult2d.md)

- [float](class_float.md) **get_unsafe_fraction**()

The minimum fraction of the distance that must be moved for a collision.
