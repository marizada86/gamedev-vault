---
title: "Shape3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_shape3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_shape3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_shape3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 665bc9afbb9b8da03e66a283c23c527380a0a1f536df99acf0f1de3dc9beb914
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Shape3D

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [BoxShape3D](class_boxshape3d.md), [CapsuleShape3D](class_capsuleshape3d.md), [ConcavePolygonShape3D](class_concavepolygonshape3d.md), [ConvexPolygonShape3D](class_convexpolygonshape3d.md), [CylinderShape3D](class_cylindershape3d.md), [HeightMapShape3D](class_heightmapshape3d.md), [SeparationRayShape3D](class_separationrayshape3d.md), [SphereShape3D](class_sphereshape3d.md), [WorldBoundaryShape3D](class_worldboundaryshape3d.md)

Abstract base class for 3D shapes used for physics collision.

## Description

Abstract base class for all 3D shapes, intended for use in physics.

**Performance:** Primitive shapes, especially [SphereShape3D](class_sphereshape3d.md), are fast to check collisions against. [ConvexPolygonShape3D](class_convexpolygonshape3d.md) and [HeightMapShape3D](class_heightmapshape3d.md) are slower, and [ConcavePolygonShape3D](class_concavepolygonshape3d.md) is the slowest.

## Tutorials

- [Physics introduction](../tutorials/physics/physics_introduction.md)

## Properties

| [float](class_float.md) | [custom_solver_bias](class_shape3d.md) | `0.0` |
| --- | --- | --- |
| [float](class_float.md) | [margin](class_shape3d.md) | `0.04` |

## Methods

| [ArrayMesh](class_arraymesh.md) | [get_debug_mesh](class_shape3d.md)() |
| --- | --- |

----

## Property Descriptions

[float](class_float.md) **custom_solver_bias** = `0.0` [🔗](class_shape3d.md)

- |void| **set_custom_solver_bias**(value\: [float](class_float.md))
- [float](class_float.md) **get_custom_solver_bias**()

The shape's custom solver bias. Defines how much bodies react to enforce contact separation when this shape is involved.

When set to `0`, the default value from [ProjectSettings.physics/3d/solver/default_contact_bias](class_projectsettings.md) is used.

**Note:** [custom_solver_bias](class_shape3d.md) is only effective when using GodotPhysics3D. It has no effect when using Jolt Physics.

----

[float](class_float.md) **margin** = `0.04` [🔗](class_shape3d.md)

- |void| **set_margin**(value\: [float](class_float.md))
- [float](class_float.md) **get_margin**()

The collision margin for the shape. This is not used in Godot Physics.

Collision margins allow collision detection to be more efficient by adding an extra shell around shapes. Collision algorithms are more expensive when objects overlap by more than their margin, so a higher value for margins is better for performance, at the cost of accuracy around edges as it makes them less sharp.

----

## Method Descriptions

[ArrayMesh](class_arraymesh.md) **get_debug_mesh**() [🔗](class_shape3d.md)

Returns the [ArrayMesh](class_arraymesh.md) used to draw the debug collision for this **Shape3D**.
