---
title: "TriangleMesh"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_trianglemesh.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_trianglemesh.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_trianglemesh.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: bf27109021312e92874efd05314e44437687192ed876d944e90676f0f9f527e5
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# TriangleMesh

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Triangle geometry for efficient, physicsless intersection queries.

## Description

Creates a bounding volume hierarchy (BVH) tree structure around triangle geometry.

The triangle BVH tree can be used for efficient intersection queries without involving a physics engine.

For example, this can be used in editor tools to select objects with complex shapes based on the mouse cursor position.

**Performance:** Creating the BVH tree for complex geometry is a slow process and best done in a background thread.

## Methods

| [bool](class_bool.md) | [create_from_faces](class_trianglemesh.md)(faces\: [PackedVector3Array](class_packedvector3array.md)) |
| --- | --- |
| [PackedVector3Array](class_packedvector3array.md) | [get_faces](class_trianglemesh.md)() \|const\| |
| [Dictionary](class_dictionary.md) | [intersect_ray](class_trianglemesh.md)(begin\: [Vector3](class_vector3.md), dir\: [Vector3](class_vector3.md)) \|const\| |
| [Dictionary](class_dictionary.md) | [intersect_segment](class_trianglemesh.md)(begin\: [Vector3](class_vector3.md), end\: [Vector3](class_vector3.md)) \|const\| |

----

## Method Descriptions

[bool](class_bool.md) **create_from_faces**(faces\: [PackedVector3Array](class_packedvector3array.md)) [🔗](class_trianglemesh.md)

Creates the BVH tree from an array of faces. Each 3 vertices of the input `faces` array represent one triangle (face).

Returns `true` if the tree is successfully built, `false` otherwise.

----

[PackedVector3Array](class_packedvector3array.md) **get_faces**() |const| [🔗](class_trianglemesh.md)

Returns a copy of the geometry faces. Each 3 vertices of the array represent one triangle (face).

----

[Dictionary](class_dictionary.md) **intersect_ray**(begin\: [Vector3](class_vector3.md), dir\: [Vector3](class_vector3.md)) |const| [🔗](class_trianglemesh.md)

Tests for intersection with a ray starting at `begin` and facing `dir` and extending toward infinity.

If an intersection with a triangle happens, returns a [Dictionary](class_dictionary.md) with the following fields:

`position`: The position on the intersected triangle.

`normal`: The normal of the intersected triangle.

`face_index`: The index of the intersected triangle.

Returns an empty [Dictionary](class_dictionary.md) if no intersection happens.

See also [intersect_segment()](class_trianglemesh.md), which is similar but uses a finite-length segment.

----

[Dictionary](class_dictionary.md) **intersect_segment**(begin\: [Vector3](class_vector3.md), end\: [Vector3](class_vector3.md)) |const| [🔗](class_trianglemesh.md)

Tests for intersection with a segment going from `begin` to `end`.

If an intersection with a triangle happens returns a [Dictionary](class_dictionary.md) with the following fields:

`position`: The position on the intersected triangle.

`normal`: The normal of the intersected triangle.

`face_index`: The index of the intersected triangle.

Returns an empty [Dictionary](class_dictionary.md) if no intersection happens.

See also [intersect_ray()](class_trianglemesh.md), which is similar but uses an infinite-length ray.
