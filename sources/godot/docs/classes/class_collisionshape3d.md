---
title: "CollisionShape3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_collisionshape3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_collisionshape3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_collisionshape3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: fed8bcf7078baec183d8e7231f9072f7b41fac55d8ea839b68d6ecf86902f3b7
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CollisionShape3D

**Inherits:** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A node that provides a [Shape3D](class_shape3d.md) to a [CollisionObject3D](class_collisionobject3d.md) parent.

## Description

A node that provides a [Shape3D](class_shape3d.md) to a [CollisionObject3D](class_collisionobject3d.md) parent and allows it to be edited. This can give a detection shape to an [Area3D](class_area3d.md) or turn a [PhysicsBody3D](class_physicsbody3d.md) into a solid object.

**Warning:** A non-uniformly scaled **CollisionShape3D** will likely not behave as expected. Make sure to keep its scale the same on all axes and adjust its [shape](class_collisionshape3d.md) resource instead.

## Tutorials

- [Physics introduction](../tutorials/physics/physics_introduction.md)

- [3D Kinematic Character Demo](https://store.godotengine.org/asset/godot-foundation/kinematic-character-3d-demo/)

- [3D Platformer Demo](https://store.godotengine.org/asset/godot-foundation/platformer-3d-demo/)

- [Third Person Shooter (TPS) Demo](https://store.godotengine.org/asset/godot-foundation/third-person-shooter-demo/)

## Properties

| [Color](class_color.md) | [debug_color](class_collisionshape3d.md) | `Color(0, 0, 0, 0)` |
| --- | --- | --- |
| [bool](class_bool.md) | [debug_fill](class_collisionshape3d.md) | `true` |
| [bool](class_bool.md) | [disabled](class_collisionshape3d.md) | `false` |
| [Shape3D](class_shape3d.md) | [shape](class_collisionshape3d.md) |  |

## Methods

| \|void\| | [make_convex_from_siblings](class_collisionshape3d.md)() |
| --- | --- |
| \|void\| | [resource_changed](class_collisionshape3d.md)(resource\: [Resource](class_resource.md)) |

----

## Property Descriptions

[Color](class_color.md) **debug_color** = `Color(0, 0, 0, 0)` [🔗](class_collisionshape3d.md)

- |void| **set_debug_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_debug_color**()

The collision shape color that is displayed in the editor, or in the running project if **Debug > Visible Collision Shapes** is checked at the top of the editor.

**Note:** The default value is [ProjectSettings.debug/shapes/collision/shape_color](class_projectsettings.md). The `Color(0, 0, 0, 0)` value documented here is a placeholder, and not the actual default debug color.

----

[bool](class_bool.md) **debug_fill** = `true` [🔗](class_collisionshape3d.md)

- |void| **set_enable_debug_fill**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_enable_debug_fill**()

If `true`, when the shape is displayed, it will show a solid fill color in addition to its wireframe.

----

[bool](class_bool.md) **disabled** = `false` [🔗](class_collisionshape3d.md)

- |void| **set_disabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_disabled**()

A disabled collision shape has no effect in the world. This property should be changed with [Object.set_deferred()](class_object.md).

----

[Shape3D](class_shape3d.md) **shape** [🔗](class_collisionshape3d.md)

- |void| **set_shape**(value\: [Shape3D](class_shape3d.md))
- [Shape3D](class_shape3d.md) **get_shape**()

The actual shape owned by this collision shape.

----

## Method Descriptions

|void| **make_convex_from_siblings**() [🔗](class_collisionshape3d.md)

Sets the collision shape's shape to the addition of all its convexed [MeshInstance3D](class_meshinstance3d.md) siblings geometry.

----

|void| **resource_changed**(resource\: [Resource](class_resource.md)) [🔗](class_collisionshape3d.md)

**Deprecated:** Use [Resource.changed](class_resource.md) instead.

This method does nothing.
