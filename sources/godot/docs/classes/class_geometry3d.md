---
title: "Geometry3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_geometry3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_geometry3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_geometry3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d3a94bd222d148858b245e56da2a34984d99efa4020b8898d916e071ca6e1f3f
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Geometry3D

**Inherits:** [Object](class_object.md)

Provides methods for some common 3D geometric operations.

## Description

Provides a set of helper functions to create geometric shapes, compute intersections between shapes, and process various other geometric operations in 3D.

## Methods

| [Array](class_array.md)\[[Plane](class_plane.md)\] | [build_box_planes](class_geometry3d.md)(extents\: [Vector3](class_vector3.md)) |
| --- | --- |
| [Array](class_array.md)\[[Plane](class_plane.md)\] | [build_capsule_planes](class_geometry3d.md)(radius\: [float](class_float.md), height\: [float](class_float.md), sides\: [int](class_int.md), lats\: [int](class_int.md), axis\: [Axis](class_vector3.md) = 2) |
| [Array](class_array.md)\[[Plane](class_plane.md)\] | [build_cylinder_planes](class_geometry3d.md)(radius\: [float](class_float.md), height\: [float](class_float.md), sides\: [int](class_int.md), axis\: [Axis](class_vector3.md) = 2) |
| [PackedVector3Array](class_packedvector3array.md) | [clip_polygon](class_geometry3d.md)(points\: [PackedVector3Array](class_packedvector3array.md), plane\: [Plane](class_plane.md)) |
| [PackedVector3Array](class_packedvector3array.md) | [compute_convex_mesh_points](class_geometry3d.md)(planes\: [Array](class_array.md)\[[Plane](class_plane.md)\]) |
| [Vector3](class_vector3.md) | [get_closest_point_to_segment](class_geometry3d.md)(point\: [Vector3](class_vector3.md), s1\: [Vector3](class_vector3.md), s2\: [Vector3](class_vector3.md)) |
| [Vector3](class_vector3.md) | [get_closest_point_to_segment_uncapped](class_geometry3d.md)(point\: [Vector3](class_vector3.md), s1\: [Vector3](class_vector3.md), s2\: [Vector3](class_vector3.md)) |
| [PackedVector3Array](class_packedvector3array.md) | [get_closest_points_between_segments](class_geometry3d.md)(p1\: [Vector3](class_vector3.md), p2\: [Vector3](class_vector3.md), q1\: [Vector3](class_vector3.md), q2\: [Vector3](class_vector3.md)) |
| [Vector3](class_vector3.md) | [get_triangle_barycentric_coords](class_geometry3d.md)(point\: [Vector3](class_vector3.md), a\: [Vector3](class_vector3.md), b\: [Vector3](class_vector3.md), c\: [Vector3](class_vector3.md)) |
| [Variant](class_variant.md) | [ray_intersects_triangle](class_geometry3d.md)(from\: [Vector3](class_vector3.md), dir\: [Vector3](class_vector3.md), a\: [Vector3](class_vector3.md), b\: [Vector3](class_vector3.md), c\: [Vector3](class_vector3.md)) |
| [PackedVector3Array](class_packedvector3array.md) | [segment_intersects_convex](class_geometry3d.md)(from\: [Vector3](class_vector3.md), to\: [Vector3](class_vector3.md), planes\: [Array](class_array.md)\[[Plane](class_plane.md)\]) |
| [PackedVector3Array](class_packedvector3array.md) | [segment_intersects_cylinder](class_geometry3d.md)(from\: [Vector3](class_vector3.md), to\: [Vector3](class_vector3.md), height\: [float](class_float.md), radius\: [float](class_float.md)) |
| [PackedVector3Array](class_packedvector3array.md) | [segment_intersects_sphere](class_geometry3d.md)(from\: [Vector3](class_vector3.md), to\: [Vector3](class_vector3.md), sphere_position\: [Vector3](class_vector3.md), sphere_radius\: [float](class_float.md)) |
| [Variant](class_variant.md) | [segment_intersects_triangle](class_geometry3d.md)(from\: [Vector3](class_vector3.md), to\: [Vector3](class_vector3.md), a\: [Vector3](class_vector3.md), b\: [Vector3](class_vector3.md), c\: [Vector3](class_vector3.md)) |
| [PackedInt32Array](class_packedint32array.md) | [tetrahedralize_delaunay](class_geometry3d.md)(points\: [PackedVector3Array](class_packedvector3array.md)) |

----

## Method Descriptions

[Array](class_array.md)\[[Plane](class_plane.md)\] **build_box_planes**(extents\: [Vector3](class_vector3.md)) [🔗](class_geometry3d.md)

Returns an array with 6 [Plane](class_plane.md)s that describe the sides of a box centered at the origin. The box size is defined by `extents`, which represents one (positive) corner of the box (i.e. half its actual size).

----

[Array](class_array.md)\[[Plane](class_plane.md)\] **build_capsule_planes**(radius\: [float](class_float.md), height\: [float](class_float.md), sides\: [int](class_int.md), lats\: [int](class_int.md), axis\: [Axis](class_vector3.md) = 2) [🔗](class_geometry3d.md)

Returns an array of [Plane](class_plane.md)s closely bounding a faceted capsule centered at the origin with radius `radius` and height `height`. The parameter `sides` defines how many planes will be generated for the side part of the capsule, whereas `lats` gives the number of latitudinal steps at the bottom and top of the capsule. The parameter `axis` describes the axis along which the capsule is oriented (0 for X, 1 for Y, 2 for Z).

----

[Array](class_array.md)\[[Plane](class_plane.md)\] **build_cylinder_planes**(radius\: [float](class_float.md), height\: [float](class_float.md), sides\: [int](class_int.md), axis\: [Axis](class_vector3.md) = 2) [🔗](class_geometry3d.md)

Returns an array of [Plane](class_plane.md)s closely bounding a faceted cylinder centered at the origin with radius `radius` and height `height`. The parameter `sides` defines how many planes will be generated for the round part of the cylinder. The parameter `axis` describes the axis along which the cylinder is oriented (0 for X, 1 for Y, 2 for Z).

----

[PackedVector3Array](class_packedvector3array.md) **clip_polygon**(points\: [PackedVector3Array](class_packedvector3array.md), plane\: [Plane](class_plane.md)) [🔗](class_geometry3d.md)

Clips the polygon defined by the points in `points` against the `plane` and returns the points of the clipped polygon.

----

[PackedVector3Array](class_packedvector3array.md) **compute_convex_mesh_points**(planes\: [Array](class_array.md)\[[Plane](class_plane.md)\]) [🔗](class_geometry3d.md)

Calculates and returns all the vertex points of a convex shape defined by an array of `planes`.

----

[Vector3](class_vector3.md) **get_closest_point_to_segment**(point\: [Vector3](class_vector3.md), s1\: [Vector3](class_vector3.md), s2\: [Vector3](class_vector3.md)) [🔗](class_geometry3d.md)

Returns the 3D point on the 3D segment (`s1`, `s2`) that is closest to `point`. The returned point will always be inside the specified segment.

----

[Vector3](class_vector3.md) **get_closest_point_to_segment_uncapped**(point\: [Vector3](class_vector3.md), s1\: [Vector3](class_vector3.md), s2\: [Vector3](class_vector3.md)) [🔗](class_geometry3d.md)

Returns the 3D point on the 3D line defined by (`s1`, `s2`) that is closest to `point`. The returned point can be inside the segment (`s1`, `s2`) or outside of it, i.e. somewhere on the line extending from the segment.

----

[PackedVector3Array](class_packedvector3array.md) **get_closest_points_between_segments**(p1\: [Vector3](class_vector3.md), p2\: [Vector3](class_vector3.md), q1\: [Vector3](class_vector3.md), q2\: [Vector3](class_vector3.md)) [🔗](class_geometry3d.md)

Given the two 3D segments (`p1`, `p2`) and (`q1`, `q2`), finds those two points on the two segments that are closest to each other. Returns a [PackedVector3Array](class_packedvector3array.md) that contains this point on (`p1`, `p2`) as well the accompanying point on (`q1`, `q2`).

----

[Vector3](class_vector3.md) **get_triangle_barycentric_coords**(point\: [Vector3](class_vector3.md), a\: [Vector3](class_vector3.md), b\: [Vector3](class_vector3.md), c\: [Vector3](class_vector3.md)) [🔗](class_geometry3d.md)

Returns a [Vector3](class_vector3.md) containing weights based on how close a 3D position (`point`) is to a triangle's different vertices (`a`, `b` and `c`). This is useful for interpolating between the data of different vertices in a triangle. One example use case is using this to smoothly rotate over a mesh instead of relying solely on face normals.

[Here is a more detailed explanation of barycentric coordinates.](https://en.wikipedia.org/wiki/Barycentric_coordinate_system)

----

[Variant](class_variant.md) **ray_intersects_triangle**(from\: [Vector3](class_vector3.md), dir\: [Vector3](class_vector3.md), a\: [Vector3](class_vector3.md), b\: [Vector3](class_vector3.md), c\: [Vector3](class_vector3.md)) [🔗](class_geometry3d.md)

Tests if the 3D ray starting at `from` with the direction of `dir` intersects the triangle specified by `a`, `b` and `c`. If yes, returns the point of intersection as [Vector3](class_vector3.md). If no intersection takes place, returns `null`.

----

[PackedVector3Array](class_packedvector3array.md) **segment_intersects_convex**(from\: [Vector3](class_vector3.md), to\: [Vector3](class_vector3.md), planes\: [Array](class_array.md)\[[Plane](class_plane.md)\]) [🔗](class_geometry3d.md)

Given a convex hull defined though the [Plane](class_plane.md)s in the array `planes`, tests if the segment (`from`, `to`) intersects with that hull. If an intersection is found, returns a [PackedVector3Array](class_packedvector3array.md) containing the point the intersection and the hull's normal. Otherwise, returns an empty array.

----

[PackedVector3Array](class_packedvector3array.md) **segment_intersects_cylinder**(from\: [Vector3](class_vector3.md), to\: [Vector3](class_vector3.md), height\: [float](class_float.md), radius\: [float](class_float.md)) [🔗](class_geometry3d.md)

Checks if the segment (`from`, `to`) intersects the cylinder with height `height` that is centered at the origin and has radius `radius`. If no, returns an empty [PackedVector3Array](class_packedvector3array.md). If an intersection takes place, the returned array contains the point of intersection and the cylinder's normal at the point of intersection.

----

[PackedVector3Array](class_packedvector3array.md) **segment_intersects_sphere**(from\: [Vector3](class_vector3.md), to\: [Vector3](class_vector3.md), sphere_position\: [Vector3](class_vector3.md), sphere_radius\: [float](class_float.md)) [🔗](class_geometry3d.md)

Checks if the segment (`from`, `to`) intersects the sphere that is located at `sphere_position` and has radius `sphere_radius`. If no, returns an empty [PackedVector3Array](class_packedvector3array.md). If yes, returns a [PackedVector3Array](class_packedvector3array.md) containing the point of intersection and the sphere's normal at the point of intersection.

----

[Variant](class_variant.md) **segment_intersects_triangle**(from\: [Vector3](class_vector3.md), to\: [Vector3](class_vector3.md), a\: [Vector3](class_vector3.md), b\: [Vector3](class_vector3.md), c\: [Vector3](class_vector3.md)) [🔗](class_geometry3d.md)

Tests if the segment (`from`, `to`) intersects the triangle `a`, `b`, `c`. If yes, returns the point of intersection as [Vector3](class_vector3.md). If no intersection takes place, returns `null`.

----

[PackedInt32Array](class_packedint32array.md) **tetrahedralize_delaunay**(points\: [PackedVector3Array](class_packedvector3array.md)) [🔗](class_geometry3d.md)

Tetrahedralizes the volume specified by a discrete set of `points` in 3D space, ensuring that no point lies within the circumsphere of any resulting tetrahedron. The method returns a [PackedInt32Array](class_packedint32array.md) where each tetrahedron consists of four consecutive point indices into the `points` array (resulting in an array with `n * 4` elements, where `n` is the number of tetrahedra found). If the tetrahedralization is unsuccessful, an empty [PackedInt32Array](class_packedint32array.md) is returned.
