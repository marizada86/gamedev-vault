---
title: "PhysicsIntersectShapeResult2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_physicsintersectshaperesult2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_physicsintersectshaperesult2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_physicsintersectshaperesult2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 79176ca699b2dbcc138bdf72a9b5323d936bc9ab70b0b3e74441e349f0517a2c
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PhysicsIntersectShapeResult2D

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Stores the results of a shape intersection query.

## Description

This class contains the intersection information produced by [PhysicsDirectSpaceState2D.intersect_shape_into()](class_physicsdirectspacestate2d.md).

It can store multiple intersections, up to a user-defined maximum.

**Note:** For optimal performance results, it is recommended to create this object in advance, store it, and reuse it for every subsequent query.

## Properties

| [int](class_int.md) | [max_intersections](class_physicsintersectshaperesult2d.md) | `32` |
| --- | --- | --- |

## Methods

| [Object](class_object.md) | [get_collider](class_physicsintersectshaperesult2d.md)(intersection_index\: [int](class_int.md)) \|const\| |
| --- | --- |
| [int](class_int.md) | [get_collider_id](class_physicsintersectshaperesult2d.md)(intersection_index\: [int](class_int.md)) \|const\| |
| [RID](class_rid.md) | [get_collider_rid](class_physicsintersectshaperesult2d.md)(intersection_index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_collider_shape](class_physicsintersectshaperesult2d.md)(intersection_index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_intersection_count](class_physicsintersectshaperesult2d.md)() \|const\| |

----

## Property Descriptions

[int](class_int.md) **max_intersections** = `32` [🔗](class_physicsintersectshaperesult2d.md)

- |void| **set_max_intersections**(value\: [int](class_int.md))
- [int](class_int.md) **get_max_intersections**()

The maximum number of intersections this result object can store.

----

## Method Descriptions

[Object](class_object.md) **get_collider**(intersection_index\: [int](class_int.md)) |const| [🔗](class_physicsintersectshaperesult2d.md)

The colliding object.

----

[int](class_int.md) **get_collider_id**(intersection_index\: [int](class_int.md)) |const| [🔗](class_physicsintersectshaperesult2d.md)

The colliding object's ID.

----

[RID](class_rid.md) **get_collider_rid**(intersection_index\: [int](class_int.md)) |const| [🔗](class_physicsintersectshaperesult2d.md)

The intersecting object's [RID](class_rid.md).

----

[int](class_int.md) **get_collider_shape**(intersection_index\: [int](class_int.md)) |const| [🔗](class_physicsintersectshaperesult2d.md)

The shape index of the colliding shape.

----

[int](class_int.md) **get_intersection_count**() |const| [🔗](class_physicsintersectshaperesult2d.md)

Returns the number of shapes that intersect with the query shape.
