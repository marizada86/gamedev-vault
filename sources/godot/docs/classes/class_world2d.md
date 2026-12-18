---
title: "World2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_world2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_world2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_world2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 60a1d973e0b53bbfd90ca7563b22729b3d80c11b0a6c270b440662c8cbfc24b9
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# World2D

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A resource that holds all components of a 2D world, such as a canvas and a physics space.

## Description

Class that has everything pertaining to a 2D world: A physics space, a canvas, and a sound space. 2D nodes register their resources into the current 2D world.

## Tutorials

- [Ray-casting](../tutorials/physics/ray-casting.md)

## Properties

| [RID](class_rid.md) | [canvas](class_world2d.md) |
| --- | --- |
| [PhysicsDirectSpaceState2D](class_physicsdirectspacestate2d.md) | [direct_space_state](class_world2d.md) |
| [RID](class_rid.md) | [navigation_map](class_world2d.md) |
| [RID](class_rid.md) | [space](class_world2d.md) |

----

## Property Descriptions

[RID](class_rid.md) **canvas** [🔗](class_world2d.md)

- [RID](class_rid.md) **get_canvas**()

The [RID](class_rid.md) of this world's canvas resource. Used by the [RenderingServer](class_renderingserver.md) for 2D drawing.

----

[PhysicsDirectSpaceState2D](class_physicsdirectspacestate2d.md) **direct_space_state** [🔗](class_world2d.md)

- [PhysicsDirectSpaceState2D](class_physicsdirectspacestate2d.md) **get_direct_space_state**()

Direct access to the world's physics 2D space state. Used for querying current and potential collisions. When using multi-threaded physics, access is limited to [Node._physics_process()](class_node.md) in the main thread.

----

[RID](class_rid.md) **navigation_map** [🔗](class_world2d.md)

- [RID](class_rid.md) **get_navigation_map**()

The [RID](class_rid.md) of this world's navigation map. Used by the [NavigationServer2D](class_navigationserver2d.md).

----

[RID](class_rid.md) **space** [🔗](class_world2d.md)

- [RID](class_rid.md) **get_space**()

The [RID](class_rid.md) of this world's physics space resource. Used by the [PhysicsServer2D](class_physicsserver2d.md) for 2D physics, treating it as both a space and an area.
