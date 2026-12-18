---
title: "Shape2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_shape2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_shape2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_shape2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 81f3183a44c15984fa465c13070a4db56faf397f6c38498386edbc5e0de1566e
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Shape2D

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [CapsuleShape2D](class_capsuleshape2d.md), [CircleShape2D](class_circleshape2d.md), [ConcavePolygonShape2D](class_concavepolygonshape2d.md), [ConvexPolygonShape2D](class_convexpolygonshape2d.md), [RectangleShape2D](class_rectangleshape2d.md), [SegmentShape2D](class_segmentshape2d.md), [SeparationRayShape2D](class_separationrayshape2d.md), [WorldBoundaryShape2D](class_worldboundaryshape2d.md)

Abstract base class for 2D shapes used for physics collision.

## Description

Abstract base class for all 2D shapes, intended for use in physics.

**Performance:** Primitive shapes, especially [CircleShape2D](class_circleshape2d.md), are fast to check collisions against. [ConvexPolygonShape2D](class_convexpolygonshape2d.md) is slower, and [ConcavePolygonShape2D](class_concavepolygonshape2d.md) is the slowest.

## Tutorials

- [Physics introduction](../tutorials/physics/physics_introduction.md)

## Properties

| [float](class_float.md) | [custom_solver_bias](class_shape2d.md) | `0.0` |
| --- | --- | --- |

## Methods

| [bool](class_bool.md) | [collide](class_shape2d.md)(local_xform\: [Transform2D](class_transform2d.md), with_shape\: [Shape2D](class_shape2d.md), shape_xform\: [Transform2D](class_transform2d.md)) |
| --- | --- |
| [PackedVector2Array](class_packedvector2array.md) | [collide_and_get_contacts](class_shape2d.md)(local_xform\: [Transform2D](class_transform2d.md), with_shape\: [Shape2D](class_shape2d.md), shape_xform\: [Transform2D](class_transform2d.md)) |
| [bool](class_bool.md) | [collide_with_motion](class_shape2d.md)(local_xform\: [Transform2D](class_transform2d.md), local_motion\: [Vector2](class_vector2.md), with_shape\: [Shape2D](class_shape2d.md), shape_xform\: [Transform2D](class_transform2d.md), shape_motion\: [Vector2](class_vector2.md)) |
| [PackedVector2Array](class_packedvector2array.md) | [collide_with_motion_and_get_contacts](class_shape2d.md)(local_xform\: [Transform2D](class_transform2d.md), local_motion\: [Vector2](class_vector2.md), with_shape\: [Shape2D](class_shape2d.md), shape_xform\: [Transform2D](class_transform2d.md), shape_motion\: [Vector2](class_vector2.md)) |
| \|void\| | [draw](class_shape2d.md)(canvas_item\: [RID](class_rid.md), color\: [Color](class_color.md)) |
| [Rect2](class_rect2.md) | [get_rect](class_shape2d.md)() \|const\| |

----

## Property Descriptions

[float](class_float.md) **custom_solver_bias** = `0.0` [🔗](class_shape2d.md)

- |void| **set_custom_solver_bias**(value\: [float](class_float.md))
- [float](class_float.md) **get_custom_solver_bias**()

The shape's custom solver bias. Defines how much bodies react to enforce contact separation when this shape is involved.

When set to `0`, the default value from [ProjectSettings.physics/2d/solver/default_contact_bias](class_projectsettings.md) is used.

----

## Method Descriptions

[bool](class_bool.md) **collide**(local_xform\: [Transform2D](class_transform2d.md), with_shape\: [Shape2D](class_shape2d.md), shape_xform\: [Transform2D](class_transform2d.md)) [🔗](class_shape2d.md)

Returns `true` if this shape is colliding with another.

This method needs the transformation matrix for this shape (`local_xform`), the shape to check collisions with (`with_shape`), and the transformation matrix of that shape (`shape_xform`).

----

[PackedVector2Array](class_packedvector2array.md) **collide_and_get_contacts**(local_xform\: [Transform2D](class_transform2d.md), with_shape\: [Shape2D](class_shape2d.md), shape_xform\: [Transform2D](class_transform2d.md)) [🔗](class_shape2d.md)

Returns a list of contact point pairs where this shape touches another.

If there are no collisions, the returned list is empty. Otherwise, the returned list contains contact points arranged in pairs, with entries alternating between points on the boundary of this shape and points on the boundary of `with_shape`.

A collision pair A, B can be used to calculate the collision normal with `(B - A).normalized()`, and the collision depth with `(B - A).length()`. This information is typically used to separate shapes, particularly in collision solvers.

This method needs the transformation matrix for this shape (`local_xform`), the shape to check collisions with (`with_shape`), and the transformation matrix of that shape (`shape_xform`).

----

[bool](class_bool.md) **collide_with_motion**(local_xform\: [Transform2D](class_transform2d.md), local_motion\: [Vector2](class_vector2.md), with_shape\: [Shape2D](class_shape2d.md), shape_xform\: [Transform2D](class_transform2d.md), shape_motion\: [Vector2](class_vector2.md)) [🔗](class_shape2d.md)

Returns whether this shape would collide with another, if a given movement was applied.

This method needs the transformation matrix for this shape (`local_xform`), the movement to test on this shape (`local_motion`), the shape to check collisions with (`with_shape`), the transformation matrix of that shape (`shape_xform`), and the movement to test onto the other object (`shape_motion`).

----

[PackedVector2Array](class_packedvector2array.md) **collide_with_motion_and_get_contacts**(local_xform\: [Transform2D](class_transform2d.md), local_motion\: [Vector2](class_vector2.md), with_shape\: [Shape2D](class_shape2d.md), shape_xform\: [Transform2D](class_transform2d.md), shape_motion\: [Vector2](class_vector2.md)) [🔗](class_shape2d.md)

Returns a list of contact point pairs where this shape would touch another, if a given movement was applied.

If there would be no collisions, the returned list is empty. Otherwise, the returned list contains contact points arranged in pairs, with entries alternating between points on the boundary of this shape and points on the boundary of `with_shape`.

A collision pair A, B can be used to calculate the collision normal with `(B - A).normalized()`, and the collision depth with `(B - A).length()`. This information is typically used to separate shapes, particularly in collision solvers.

This method needs the transformation matrix for this shape (`local_xform`), the movement to test on this shape (`local_motion`), the shape to check collisions with (`with_shape`), the transformation matrix of that shape (`shape_xform`), and the movement to test onto the other object (`shape_motion`).

----

|void| **draw**(canvas_item\: [RID](class_rid.md), color\: [Color](class_color.md)) [🔗](class_shape2d.md)

Draws a solid shape onto a [CanvasItem](class_canvasitem.md) with the [RenderingServer](class_renderingserver.md) API filled with the specified `color`. The exact drawing method is specific for each shape and cannot be configured.

----

[Rect2](class_rect2.md) **get_rect**() |const| [🔗](class_shape2d.md)

Returns a [Rect2](class_rect2.md) representing the shapes boundary.
