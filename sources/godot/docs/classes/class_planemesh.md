---
title: "PlaneMesh"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_planemesh.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_planemesh.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_planemesh.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 66ad381b8f285fb59e053ec98f2b8dc71cbbe31c5703eef9cf4a96645c3c0af1
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PlaneMesh

**Inherits:** [PrimitiveMesh](class_primitivemesh.md) **<** [Mesh](class_mesh.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [QuadMesh](class_quadmesh.md)

Class representing a planar [PrimitiveMesh](class_primitivemesh.md).

## Description

Class representing a planar [PrimitiveMesh](class_primitivemesh.md). This flat mesh does not have a thickness. By default, this mesh is aligned on the X and Z axes; this default rotation isn't suited for use with billboarded materials. For billboarded materials, change [orientation](class_planemesh.md) to [FACE_Z](class_planemesh.md).

**Note:** When using a large textured **PlaneMesh** (e.g. as a floor), you may stumble upon UV jittering issues depending on the camera angle. To solve this, increase [subdivide_depth](class_planemesh.md) and [subdivide_width](class_planemesh.md) until you no longer notice UV jittering.

## Properties

| [Vector3](class_vector3.md) | [center_offset](class_planemesh.md) | `Vector3(0, 0, 0)` |
| --- | --- | --- |
| [Orientation](class_planemesh.md) | [orientation](class_planemesh.md) | `1` |
| [Vector2](class_vector2.md) | [size](class_planemesh.md) | `Vector2(2, 2)` |
| [int](class_int.md) | [subdivide_depth](class_planemesh.md) | `0` |
| [int](class_int.md) | [subdivide_width](class_planemesh.md) | `0` |

----

## Enumerations

enum **Orientation**: [🔗](class_planemesh.md)

[Orientation](class_planemesh.md) **FACE_X** = `0`

**PlaneMesh** will face the positive X-axis.

[Orientation](class_planemesh.md) **FACE_Y** = `1`

**PlaneMesh** will face the positive Y-axis. This matches the behavior of the **PlaneMesh** in Godot 3.x.

[Orientation](class_planemesh.md) **FACE_Z** = `2`

**PlaneMesh** will face the positive Z-axis. This matches the behavior of the QuadMesh in Godot 3.x.

----

## Property Descriptions

[Vector3](class_vector3.md) **center_offset** = `Vector3(0, 0, 0)` [🔗](class_planemesh.md)

- |void| **set_center_offset**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_center_offset**()

Offset of the generated plane. Useful for particles.

----

[Orientation](class_planemesh.md) **orientation** = `1` [🔗](class_planemesh.md)

- |void| **set_orientation**(value\: [Orientation](class_planemesh.md))
- [Orientation](class_planemesh.md) **get_orientation**()

Direction that the **PlaneMesh** is facing.

----

[Vector2](class_vector2.md) **size** = `Vector2(2, 2)` [🔗](class_planemesh.md)

- |void| **set_size**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_size**()

Size of the generated plane.

----

[int](class_int.md) **subdivide_depth** = `0` [🔗](class_planemesh.md)

- |void| **set_subdivide_depth**(value\: [int](class_int.md))
- [int](class_int.md) **get_subdivide_depth**()

Number of subdivision along the Z axis.

----

[int](class_int.md) **subdivide_width** = `0` [🔗](class_planemesh.md)

- |void| **set_subdivide_width**(value\: [int](class_int.md))
- [int](class_int.md) **get_subdivide_width**()

Number of subdivision along the X axis.
