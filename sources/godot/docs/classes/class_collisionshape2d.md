---
title: "CollisionShape2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_collisionshape2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_collisionshape2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_collisionshape2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b95b83f350f7103393782e3927f2a1119995449811cfb555c5de178f6cd3a5dc
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CollisionShape2D

**Inherits:** [Node2D](class_node2d.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A node that provides a [Shape2D](class_shape2d.md) to a [CollisionObject2D](class_collisionobject2d.md) parent.

## Description

A node that provides a [Shape2D](class_shape2d.md) to a [CollisionObject2D](class_collisionobject2d.md) parent and allows it to be edited. This can give a detection shape to an [Area2D](class_area2d.md) or turn a [PhysicsBody2D](class_physicsbody2d.md) into a solid object.

## Tutorials

- [Physics introduction](../tutorials/physics/physics_introduction.md)

- [2D Dodge The Creeps Demo](https://store.godotengine.org/asset/godot-foundation/dodge-the-creeps-demo/)

- [2D Pong Demo](https://store.godotengine.org/asset/godot-foundation/pong-with-gdscript-demo/)

- [2D Kinematic Character Demo](https://store.godotengine.org/asset/godot-foundation/kinematic-character-2d-demo/)

## Properties

| [Color](class_color.md) | [debug_color](class_collisionshape2d.md) | `Color(0, 0, 0, 0)` |
| --- | --- | --- |
| [bool](class_bool.md) | [disabled](class_collisionshape2d.md) | `false` |
| [bool](class_bool.md) | [one_way_collision](class_collisionshape2d.md) | `false` |
| [Vector2](class_vector2.md) | [one_way_collision_direction](class_collisionshape2d.md) | `Vector2(0, 1)` |
| [float](class_float.md) | [one_way_collision_margin](class_collisionshape2d.md) | `1.0` |
| [Shape2D](class_shape2d.md) | [shape](class_collisionshape2d.md) |  |

----

## Property Descriptions

[Color](class_color.md) **debug_color** = `Color(0, 0, 0, 0)` [🔗](class_collisionshape2d.md)

- |void| **set_debug_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_debug_color**()

The collision shape color that is displayed in the editor, or in the running project if **Debug > Visible Collision Shapes** is checked at the top of the editor.

**Note:** The default value is [ProjectSettings.debug/shapes/collision/shape_color](class_projectsettings.md). The `Color(0, 0, 0, 0)` value documented here is a placeholder, and not the actual default debug color.

----

[bool](class_bool.md) **disabled** = `false` [🔗](class_collisionshape2d.md)

- |void| **set_disabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_disabled**()

A disabled collision shape has no effect in the world. This property should be changed with [Object.set_deferred()](class_object.md).

----

[bool](class_bool.md) **one_way_collision** = `false` [🔗](class_collisionshape2d.md)

- |void| **set_one_way_collision**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_one_way_collision_enabled**()

Sets whether this collision shape should only detect collision on one side (top or bottom).

**Note:** This property has no effect if this **CollisionShape2D** is a child of an [Area2D](class_area2d.md) node.

**Note:** The one way collision direction can be configured by setting [one_way_collision_direction](class_collisionshape2d.md).

----

[Vector2](class_vector2.md) **one_way_collision_direction** = `Vector2(0, 1)` [🔗](class_collisionshape2d.md)

- |void| **set_one_way_collision_direction**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_one_way_collision_direction**()

The direction used for one-way collision.

----

[float](class_float.md) **one_way_collision_margin** = `1.0` [🔗](class_collisionshape2d.md)

- |void| **set_one_way_collision_margin**(value\: [float](class_float.md))
- [float](class_float.md) **get_one_way_collision_margin**()

The margin used for one-way collision (in pixels). Higher values will make the shape thicker, and work better for colliders that enter the shape at a high velocity.

----

[Shape2D](class_shape2d.md) **shape** [🔗](class_collisionshape2d.md)

- |void| **set_shape**(value\: [Shape2D](class_shape2d.md))
- [Shape2D](class_shape2d.md) **get_shape**()

The actual shape owned by this collision shape.
