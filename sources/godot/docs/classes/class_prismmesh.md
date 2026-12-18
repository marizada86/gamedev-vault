---
title: "PrismMesh"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_prismmesh.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_prismmesh.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_prismmesh.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5792cb0389f4d0e52e1a7e98d5c6164b98c70090b5aeddce700ad9b1a0a78b97
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PrismMesh

**Inherits:** [PrimitiveMesh](class_primitivemesh.md) **<** [Mesh](class_mesh.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Class representing a prism-shaped [PrimitiveMesh](class_primitivemesh.md).

## Description

Class representing a prism-shaped [PrimitiveMesh](class_primitivemesh.md).

## Properties

| [float](class_float.md) | [left_to_right](class_prismmesh.md) | `0.5` |
| --- | --- | --- |
| [Vector3](class_vector3.md) | [size](class_prismmesh.md) | `Vector3(1, 1, 1)` |
| [int](class_int.md) | [subdivide_depth](class_prismmesh.md) | `0` |
| [int](class_int.md) | [subdivide_height](class_prismmesh.md) | `0` |
| [int](class_int.md) | [subdivide_width](class_prismmesh.md) | `0` |

----

## Property Descriptions

[float](class_float.md) **left_to_right** = `0.5` [🔗](class_prismmesh.md)

- |void| **set_left_to_right**(value\: [float](class_float.md))
- [float](class_float.md) **get_left_to_right**()

Displacement of the upper edge along the X axis. 0.0 positions edge straight above the bottom-left edge.

----

[Vector3](class_vector3.md) **size** = `Vector3(1, 1, 1)` [🔗](class_prismmesh.md)

- |void| **set_size**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_size**()

Size of the prism.

----

[int](class_int.md) **subdivide_depth** = `0` [🔗](class_prismmesh.md)

- |void| **set_subdivide_depth**(value\: [int](class_int.md))
- [int](class_int.md) **get_subdivide_depth**()

Number of added edge loops along the Z axis.

----

[int](class_int.md) **subdivide_height** = `0` [🔗](class_prismmesh.md)

- |void| **set_subdivide_height**(value\: [int](class_int.md))
- [int](class_int.md) **get_subdivide_height**()

Number of added edge loops along the Y axis.

----

[int](class_int.md) **subdivide_width** = `0` [🔗](class_prismmesh.md)

- |void| **set_subdivide_width**(value\: [int](class_int.md))
- [int](class_int.md) **get_subdivide_width**()

Number of added edge loops along the X axis.
