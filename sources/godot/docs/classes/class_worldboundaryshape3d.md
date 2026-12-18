---
title: "WorldBoundaryShape3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_worldboundaryshape3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_worldboundaryshape3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_worldboundaryshape3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 80ad90ff78c2f8331840292f1d4146c1ce5ff2cfc63dc02d4906d36a1c75699d
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# WorldBoundaryShape3D

**Inherits:** [Shape3D](class_shape3d.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A 3D world boundary (half-space) shape used for physics collision.

## Description

A 3D world boundary shape, intended for use in physics. **WorldBoundaryShape3D** works like an infinite plane that forces all physics bodies to stay above it. The [plane](class_worldboundaryshape3d.md)'s normal determines which direction is considered as "above" and in the editor, the line over the plane represents this direction. It can for example be used for endless flat floors.

**Note:** When the physics engine is set to **Jolt Physics** in the project settings ([ProjectSettings.physics/3d/physics_engine](class_projectsettings.md)), **WorldBoundaryShape3D** has a finite size (centered at the shape's origin). It can be adjusted by changing [ProjectSettings.physics/jolt_physics_3d/limits/world_boundary_shape_size](class_projectsettings.md).

## Properties

| [Plane](class_plane.md) | [plane](class_worldboundaryshape3d.md) | `Plane(0, 1, 0, 0)` |
| --- | --- | --- |

----

## Property Descriptions

[Plane](class_plane.md) **plane** = `Plane(0, 1, 0, 0)` [🔗](class_worldboundaryshape3d.md)

- |void| **set_plane**(value\: [Plane](class_plane.md))
- [Plane](class_plane.md) **get_plane**()

The [Plane](class_plane.md) used by the **WorldBoundaryShape3D** for collision.
