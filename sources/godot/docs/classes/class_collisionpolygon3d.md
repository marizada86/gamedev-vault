---
title: "CollisionPolygon3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_collisionpolygon3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_collisionpolygon3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_collisionpolygon3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5f02c25f7ea32b4f785db768922b0438326973eb6654d81b8c0415d53e21e7af
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CollisionPolygon3D

**Inherits:** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A node that provides a thickened polygon shape (a prism) to a [CollisionObject3D](class_collisionobject3d.md) parent.

## Description

A node that provides a thickened polygon shape (a prism) to a [CollisionObject3D](class_collisionobject3d.md) parent and allows it to be edited. The polygon can be concave or convex. This can give a detection shape to an [Area3D](class_area3d.md) or turn a [PhysicsBody3D](class_physicsbody3d.md) into a solid object.

**Warning:** A non-uniformly scaled [CollisionShape3D](class_collisionshape3d.md) will likely not behave as expected. Make sure to keep its scale the same on all axes and adjust its shape resource instead.

## Properties

| [Color](class_color.md) | [debug_color](class_collisionpolygon3d.md) | `Color(0, 0, 0, 0)` |
| --- | --- | --- |
| [bool](class_bool.md) | [debug_fill](class_collisionpolygon3d.md) | `true` |
| [float](class_float.md) | [depth](class_collisionpolygon3d.md) | `1.0` |
| [bool](class_bool.md) | [disabled](class_collisionpolygon3d.md) | `false` |
| [float](class_float.md) | [margin](class_collisionpolygon3d.md) | `0.04` |
| [PackedVector2Array](class_packedvector2array.md) | [polygon](class_collisionpolygon3d.md) | `PackedVector2Array()` |

----

## Property Descriptions

[Color](class_color.md) **debug_color** = `Color(0, 0, 0, 0)` [🔗](class_collisionpolygon3d.md)

- |void| **set_debug_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_debug_color**()

The collision shape color that is displayed in the editor, or in the running project if **Debug > Visible Collision Shapes** is checked at the top of the editor.

**Note:** The default value is [ProjectSettings.debug/shapes/collision/shape_color](class_projectsettings.md). The `Color(0, 0, 0, 0)` value documented here is a placeholder, and not the actual default debug color.

----

[bool](class_bool.md) **debug_fill** = `true` [🔗](class_collisionpolygon3d.md)

- |void| **set_enable_debug_fill**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_enable_debug_fill**()

If `true`, when the shape is displayed, it will show a solid fill color in addition to its wireframe.

----

[float](class_float.md) **depth** = `1.0` [🔗](class_collisionpolygon3d.md)

- |void| **set_depth**(value\: [float](class_float.md))
- [float](class_float.md) **get_depth**()

Length that the resulting collision extends in either direction perpendicular to its 2D polygon.

----

[bool](class_bool.md) **disabled** = `false` [🔗](class_collisionpolygon3d.md)

- |void| **set_disabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_disabled**()

If `true`, no collision will be produced. This property should be changed with [Object.set_deferred()](class_object.md).

----

[float](class_float.md) **margin** = `0.04` [🔗](class_collisionpolygon3d.md)

- |void| **set_margin**(value\: [float](class_float.md))
- [float](class_float.md) **get_margin**()

The collision margin for the generated [Shape3D](class_shape3d.md). See [Shape3D.margin](class_shape3d.md) for more details.

----

[PackedVector2Array](class_packedvector2array.md) **polygon** = `PackedVector2Array()` [🔗](class_collisionpolygon3d.md)

- |void| **set_polygon**(value\: [PackedVector2Array](class_packedvector2array.md))
- [PackedVector2Array](class_packedvector2array.md) **get_polygon**()

Array of vertices which define the 2D polygon in the local XY plane.

