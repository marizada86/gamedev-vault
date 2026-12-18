---
title: "BoxMesh"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_boxmesh.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_boxmesh.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_boxmesh.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f635eb8d2a1387e4ae95bb9fc1e2d0adcf020c02ea26be87a03b9654df603b70
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# BoxMesh

**Inherits:** [PrimitiveMesh](class_primitivemesh.md) **<** [Mesh](class_mesh.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Generate an axis-aligned box [PrimitiveMesh](class_primitivemesh.md).

## Description

Generate an axis-aligned box [PrimitiveMesh](class_primitivemesh.md).

The box's UV layout is arranged in a 3×2 layout that allows texturing each face individually. To apply the same texture on all faces, change the material's UV property to `Vector3(3, 2, 1)`. This is equivalent to adding `UV *= vec2(3.0, 2.0)` in a vertex shader.

**Note:** When using a large textured **BoxMesh** (e.g. as a floor), you may stumble upon UV jittering issues depending on the camera angle. To solve this, increase [subdivide_depth](class_boxmesh.md), [subdivide_height](class_boxmesh.md) and [subdivide_width](class_boxmesh.md) until you no longer notice UV jittering.

## Properties

| [Vector3](class_vector3.md) | [size](class_boxmesh.md) | `Vector3(1, 1, 1)` |
| --- | --- | --- |
| [int](class_int.md) | [subdivide_depth](class_boxmesh.md) | `0` |
| [int](class_int.md) | [subdivide_height](class_boxmesh.md) | `0` |
| [int](class_int.md) | [subdivide_width](class_boxmesh.md) | `0` |

----

## Property Descriptions

[Vector3](class_vector3.md) **size** = `Vector3(1, 1, 1)` [🔗](class_boxmesh.md)

- |void| **set_size**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_size**()

The box's width, height and depth.

----

[int](class_int.md) **subdivide_depth** = `0` [🔗](class_boxmesh.md)

- |void| **set_subdivide_depth**(value\: [int](class_int.md))
- [int](class_int.md) **get_subdivide_depth**()

Number of extra edge loops inserted along the Z axis.

----

[int](class_int.md) **subdivide_height** = `0` [🔗](class_boxmesh.md)

- |void| **set_subdivide_height**(value\: [int](class_int.md))
- [int](class_int.md) **get_subdivide_height**()

Number of extra edge loops inserted along the Y axis.

----

[int](class_int.md) **subdivide_width** = `0` [🔗](class_boxmesh.md)

- |void| **set_subdivide_width**(value\: [int](class_int.md))
- [int](class_int.md) **get_subdivide_width**()

Number of extra edge loops inserted along the X axis.
