---
title: "World3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_world3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_world3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_world3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: fdd495ff67b1a17f64853b3f22fa81747f462528a4e4fab039685bc0ce31aec2
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# World3D

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A resource that holds all components of a 3D world, such as a visual scenario and a physics space.

## Description

Class that has everything pertaining to a world: A physics space, a visual scenario, and a sound space. 3D nodes register their resources into the current 3D world.

## Tutorials

- [Ray-casting](../tutorials/physics/ray-casting.md)

## Properties

| [CameraAttributes](class_cameraattributes.md) | [camera_attributes](class_world3d.md) |
| --- | --- |
| [PhysicsDirectSpaceState3D](class_physicsdirectspacestate3d.md) | [direct_space_state](class_world3d.md) |
| [Environment](class_environment.md) | [environment](class_world3d.md) |
| [Environment](class_environment.md) | [fallback_environment](class_world3d.md) |
| [RID](class_rid.md) | [navigation_map](class_world3d.md) |
| [RID](class_rid.md) | [scenario](class_world3d.md) |
| [RID](class_rid.md) | [space](class_world3d.md) |

----

## Property Descriptions

[CameraAttributes](class_cameraattributes.md) **camera_attributes** [🔗](class_world3d.md)

- |void| **set_camera_attributes**(value\: [CameraAttributes](class_cameraattributes.md))
- [CameraAttributes](class_cameraattributes.md) **get_camera_attributes**()

The default [CameraAttributes](class_cameraattributes.md) resource to use if none set on the [Camera3D](class_camera3d.md).

----

[PhysicsDirectSpaceState3D](class_physicsdirectspacestate3d.md) **direct_space_state** [🔗](class_world3d.md)

- [PhysicsDirectSpaceState3D](class_physicsdirectspacestate3d.md) **get_direct_space_state**()

Direct access to the world's physics 3D space state. Used for querying current and potential collisions. When using multi-threaded physics, access is limited to [Node._physics_process()](class_node.md) in the main thread.

----

[Environment](class_environment.md) **environment** [🔗](class_world3d.md)

- |void| **set_environment**(value\: [Environment](class_environment.md))
- [Environment](class_environment.md) **get_environment**()

The World3D's [Environment](class_environment.md).

----

[Environment](class_environment.md) **fallback_environment** [🔗](class_world3d.md)

- |void| **set_fallback_environment**(value\: [Environment](class_environment.md))
- [Environment](class_environment.md) **get_fallback_environment**()

The World3D's fallback environment will be used if [environment](class_world3d.md) fails or is missing.

----

[RID](class_rid.md) **navigation_map** [🔗](class_world3d.md)

- [RID](class_rid.md) **get_navigation_map**()

The [RID](class_rid.md) of this world's navigation map. Used by the [NavigationServer3D](class_navigationserver3d.md).

----

[RID](class_rid.md) **scenario** [🔗](class_world3d.md)

- [RID](class_rid.md) **get_scenario**()

The World3D's visual scenario.

----

[RID](class_rid.md) **space** [🔗](class_world3d.md)

- [RID](class_rid.md) **get_space**()

The World3D's physics space.
