---
title: "PhysicsCollideShapeResult2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_physicscollideshaperesult2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_physicscollideshaperesult2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_physicscollideshaperesult2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b0005153c99d3a32614825feebb8cd3954f7ec2a71055ddd7da5df791dd81104
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PhysicsCollideShapeResult2D

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Stores the collision points of a shape collision query.

## Description

This class contains the contact points computed by [PhysicsDirectSpaceState2D.collide_shape_into()](class_physicsdirectspacestate2d.md).

Each collision is represented as a pair of points: one on the query shape and one on the colliding shape.

**Note:** For optimal performance results, it is recommended to create this object in advance, store it, and reuse it for every subsequent query.

## Properties

| [int](class_int.md) | [max_collisions](class_physicscollideshaperesult2d.md) | `32` |
| --- | --- | --- |

## Methods

| [int](class_int.md) | [get_collision_count](class_physicscollideshaperesult2d.md)() \|const\| |
| --- | --- |
| [Vector2](class_vector2.md) | [get_point_on_colliding_shape](class_physicscollideshaperesult2d.md)(collision_index\: [int](class_int.md)) \|const\| |
| [Vector2](class_vector2.md) | [get_point_on_queried_shape](class_physicscollideshaperesult2d.md)(collision_index\: [int](class_int.md)) \|const\| |

----

## Property Descriptions

[int](class_int.md) **max_collisions** = `32` [🔗](class_physicscollideshaperesult2d.md)

- |void| **set_max_collisions**(value\: [int](class_int.md))
- [int](class_int.md) **get_max_collisions**()

The maximum number of collisions this object can store.

----

## Method Descriptions

[int](class_int.md) **get_collision_count**() |const| [🔗](class_physicscollideshaperesult2d.md)

Returns the number of point pairs detected by the query.

----

[Vector2](class_vector2.md) **get_point_on_colliding_shape**(collision_index\: [int](class_int.md)) |const| [🔗](class_physicscollideshaperesult2d.md)

Returns the collision point on the colliding shape for the collision at the given index.

----

[Vector2](class_vector2.md) **get_point_on_queried_shape**(collision_index\: [int](class_int.md)) |const| [🔗](class_physicscollideshaperesult2d.md)

Returns the collision point on the query shape for the collision at the given index.
