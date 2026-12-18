---
title: "CSGPolygon3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_csgpolygon3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_csgpolygon3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_csgpolygon3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 09a020e0839bf404a9815b6c5b964150e260ddf00fbea2dfb9a303bf8e446095
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CSGPolygon3D

**Inherits:** [CSGPrimitive3D](class_csgprimitive3d.md) **<** [CSGShape3D](class_csgshape3d.md) **<** [GeometryInstance3D](class_geometryinstance3d.md) **<** [VisualInstance3D](class_visualinstance3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Extrudes a 2D polygon shape to create a 3D mesh.

## Description

An array of 2D points is extruded to quickly and easily create a variety of 3D meshes. See also [CSGMesh3D](class_csgmesh3d.md) for using 3D meshes as CSG nodes.

**Note:** CSG nodes are intended to be used for level prototyping. Creating CSG nodes has a significant CPU cost compared to creating a [MeshInstance3D](class_meshinstance3d.md) with a [PrimitiveMesh](class_primitivemesh.md). Moving a CSG node within another CSG node also has a significant CPU cost, so it should be avoided during gameplay.

## Tutorials

- [Prototyping levels with CSG](../tutorials/3d/csg_tools.md)

## Properties

| [float](class_float.md) | [depth](class_csgpolygon3d.md) | `1.0` |
| --- | --- | --- |
| [Material](class_material.md) | [material](class_csgpolygon3d.md) |  |
| [Mode](class_csgpolygon3d.md) | [mode](class_csgpolygon3d.md) | `0` |
| [bool](class_bool.md) | [path_continuous_u](class_csgpolygon3d.md) |  |
| [float](class_float.md) | [path_interval](class_csgpolygon3d.md) |  |
| [PathIntervalType](class_csgpolygon3d.md) | [path_interval_type](class_csgpolygon3d.md) |  |
| [bool](class_bool.md) | [path_joined](class_csgpolygon3d.md) |  |
| [bool](class_bool.md) | [path_local](class_csgpolygon3d.md) |  |
| [NodePath](class_nodepath.md) | [path_node](class_csgpolygon3d.md) |  |
| [PathRotation](class_csgpolygon3d.md) | [path_rotation](class_csgpolygon3d.md) |  |
| [bool](class_bool.md) | [path_rotation_accurate](class_csgpolygon3d.md) |  |
| [float](class_float.md) | [path_simplify_angle](class_csgpolygon3d.md) |  |
| [float](class_float.md) | [path_u_distance](class_csgpolygon3d.md) |  |
| [PackedVector2Array](class_packedvector2array.md) | [polygon](class_csgpolygon3d.md) | `PackedVector2Array(0, 0, 0, 1, 1, 1, 1, 0)` |
| [bool](class_bool.md) | [smooth_faces](class_csgpolygon3d.md) | `false` |
| [float](class_float.md) | [spin_degrees](class_csgpolygon3d.md) |  |
| [int](class_int.md) | [spin_sides](class_csgpolygon3d.md) |  |

----

## Enumerations

enum **Mode**: [🔗](class_csgpolygon3d.md)

[Mode](class_csgpolygon3d.md) **MODE_DEPTH** = `0`

The [polygon](class_csgpolygon3d.md) shape is extruded along the negative Z axis.

[Mode](class_csgpolygon3d.md) **MODE_SPIN** = `1`

The [polygon](class_csgpolygon3d.md) shape is extruded by rotating it around the Y axis.

[Mode](class_csgpolygon3d.md) **MODE_PATH** = `2`

The [polygon](class_csgpolygon3d.md) shape is extruded along the [Path3D](class_path3d.md) specified in [path_node](class_csgpolygon3d.md).

----

enum **PathRotation**: [🔗](class_csgpolygon3d.md)

[PathRotation](class_csgpolygon3d.md) **PATH_ROTATION_POLYGON** = `0`

The [polygon](class_csgpolygon3d.md) shape is not rotated.

**Note:** Requires the path Z coordinates to continually decrease to ensure viable shapes.

[PathRotation](class_csgpolygon3d.md) **PATH_ROTATION_PATH** = `1`

The [polygon](class_csgpolygon3d.md) shape is rotated along the path, but it is not rotated around the path axis.

**Note:** Requires the path Z coordinates to continually decrease to ensure viable shapes.

[PathRotation](class_csgpolygon3d.md) **PATH_ROTATION_PATH_FOLLOW** = `2`

The [polygon](class_csgpolygon3d.md) shape follows the path and its rotations around the path axis.

----

enum **PathIntervalType**: [🔗](class_csgpolygon3d.md)

[PathIntervalType](class_csgpolygon3d.md) **PATH_INTERVAL_DISTANCE** = `0`

When [mode](class_csgpolygon3d.md) is set to [MODE_PATH](class_csgpolygon3d.md), [path_interval](class_csgpolygon3d.md) will determine the distance, in meters, each interval of the path will extrude.

[PathIntervalType](class_csgpolygon3d.md) **PATH_INTERVAL_SUBDIVIDE** = `1`

When [mode](class_csgpolygon3d.md) is set to [MODE_PATH](class_csgpolygon3d.md), [path_interval](class_csgpolygon3d.md) will subdivide the polygons along the path.

----

## Property Descriptions

[float](class_float.md) **depth** = `1.0` [🔗](class_csgpolygon3d.md)

- |void| **set_depth**(value\: [float](class_float.md))
- [float](class_float.md) **get_depth**()

When [mode](class_csgpolygon3d.md) is [MODE_DEPTH](class_csgpolygon3d.md), the depth of the extrusion.

----

[Material](class_material.md) **material** [🔗](class_csgpolygon3d.md)

- |void| **set_material**(value\: [Material](class_material.md))
- [Material](class_material.md) **get_material**()

Material to use for the resulting mesh. The UV maps the top half of the material to the extruded shape (U along the length of the extrusions and V around the outline of the [polygon](class_csgpolygon3d.md)), the bottom-left quarter to the front end face, and the bottom-right quarter to the back end face.

----

[Mode](class_csgpolygon3d.md) **mode** = `0` [🔗](class_csgpolygon3d.md)

- |void| **set_mode**(value\: [Mode](class_csgpolygon3d.md))
- [Mode](class_csgpolygon3d.md) **get_mode**()

The [mode](class_csgpolygon3d.md) used to extrude the [polygon](class_csgpolygon3d.md).

----

[bool](class_bool.md) **path_continuous_u** [🔗](class_csgpolygon3d.md)

- |void| **set_path_continuous_u**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_path_continuous_u**()

When [mode](class_csgpolygon3d.md) is [MODE_PATH](class_csgpolygon3d.md), by default, the top half of the [material](class_csgpolygon3d.md) is stretched along the entire length of the extruded shape. If `false` the top half of the material is repeated every step of the extrusion.

----

[float](class_float.md) **path_interval** [🔗](class_csgpolygon3d.md)

- |void| **set_path_interval**(value\: [float](class_float.md))
- [float](class_float.md) **get_path_interval**()

When [mode](class_csgpolygon3d.md) is [MODE_PATH](class_csgpolygon3d.md), the path interval or ratio of path points to extrusions.

----

[PathIntervalType](class_csgpolygon3d.md) **path_interval_type** [🔗](class_csgpolygon3d.md)

- |void| **set_path_interval_type**(value\: [PathIntervalType](class_csgpolygon3d.md))
- [PathIntervalType](class_csgpolygon3d.md) **get_path_interval_type**()

When [mode](class_csgpolygon3d.md) is [MODE_PATH](class_csgpolygon3d.md), this will determine if the interval should be by distance ([PATH_INTERVAL_DISTANCE](class_csgpolygon3d.md)) or subdivision fractions ([PATH_INTERVAL_SUBDIVIDE](class_csgpolygon3d.md)).

----

[bool](class_bool.md) **path_joined** [🔗](class_csgpolygon3d.md)

- |void| **set_path_joined**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_path_joined**()

When [mode](class_csgpolygon3d.md) is [MODE_PATH](class_csgpolygon3d.md), if `true` the ends of the path are joined, by adding an extrusion between the last and first points of the path.

----

[bool](class_bool.md) **path_local** [🔗](class_csgpolygon3d.md)

- |void| **set_path_local**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_path_local**()

When [mode](class_csgpolygon3d.md) is [MODE_PATH](class_csgpolygon3d.md), if `true` the [Transform3D](class_transform3d.md) of the **CSGPolygon3D** is used as the starting point for the extrusions, not the [Transform3D](class_transform3d.md) of the [path_node](class_csgpolygon3d.md).

----

[NodePath](class_nodepath.md) **path_node** [🔗](class_csgpolygon3d.md)

- |void| **set_path_node**(value\: [NodePath](class_nodepath.md))
- [NodePath](class_nodepath.md) **get_path_node**()

When [mode](class_csgpolygon3d.md) is [MODE_PATH](class_csgpolygon3d.md), the location of the [Path3D](class_path3d.md) object used to extrude the [polygon](class_csgpolygon3d.md).

----

[PathRotation](class_csgpolygon3d.md) **path_rotation** [🔗](class_csgpolygon3d.md)

- |void| **set_path_rotation**(value\: [PathRotation](class_csgpolygon3d.md))
- [PathRotation](class_csgpolygon3d.md) **get_path_rotation**()

When [mode](class_csgpolygon3d.md) is [MODE_PATH](class_csgpolygon3d.md), the path rotation method used to rotate the [polygon](class_csgpolygon3d.md) as it is extruded.

----

[bool](class_bool.md) **path_rotation_accurate** [🔗](class_csgpolygon3d.md)

- |void| **set_path_rotation_accurate**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_path_rotation_accurate**()

When [mode](class_csgpolygon3d.md) is [MODE_PATH](class_csgpolygon3d.md), if `true` the polygon will be rotated according to the proper tangent of the path at the sampled points. If `false` an approximation is used, which decreases in accuracy as the number of subdivisions decreases.

----

[float](class_float.md) **path_simplify_angle** [🔗](class_csgpolygon3d.md)

- |void| **set_path_simplify_angle**(value\: [float](class_float.md))
- [float](class_float.md) **get_path_simplify_angle**()

When [mode](class_csgpolygon3d.md) is [MODE_PATH](class_csgpolygon3d.md), extrusions that are less than this angle, will be merged together to reduce polygon count.

----

[float](class_float.md) **path_u_distance** [🔗](class_csgpolygon3d.md)

- |void| **set_path_u_distance**(value\: [float](class_float.md))
- [float](class_float.md) **get_path_u_distance**()

When [mode](class_csgpolygon3d.md) is [MODE_PATH](class_csgpolygon3d.md), this is the distance along the path, in meters, the texture coordinates will tile. When set to 0, texture coordinates will match geometry exactly with no tiling.

----

[PackedVector2Array](class_packedvector2array.md) **polygon** = `PackedVector2Array(0, 0, 0, 1, 1, 1, 1, 0)` [🔗](class_csgpolygon3d.md)

- |void| **set_polygon**(value\: [PackedVector2Array](class_packedvector2array.md))
- [PackedVector2Array](class_packedvector2array.md) **get_polygon**()

The point array that defines the 2D polygon that is extruded. This can be a convex or concave polygon with 3 or more points. The polygon must *not* have any intersecting edges. Otherwise, triangulation will fail and no mesh will be generated.

**Note:** If only 1 or 2 points are defined in [polygon](class_csgpolygon3d.md), no mesh will be generated.

----

[bool](class_bool.md) **smooth_faces** = `false` [🔗](class_csgpolygon3d.md)

- |void| **set_smooth_faces**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_smooth_faces**()

If `true`, applies smooth shading to the extrusions.

----

[float](class_float.md) **spin_degrees** [🔗](class_csgpolygon3d.md)

- |void| **set_spin_degrees**(value\: [float](class_float.md))
- [float](class_float.md) **get_spin_degrees**()

When [mode](class_csgpolygon3d.md) is [MODE_SPIN](class_csgpolygon3d.md), the total number of degrees the [polygon](class_csgpolygon3d.md) is rotated when extruding.

----

[int](class_int.md) **spin_sides** [🔗](class_csgpolygon3d.md)

- |void| **set_spin_sides**(value\: [int](class_int.md))
- [int](class_int.md) **get_spin_sides**()

When [mode](class_csgpolygon3d.md) is [MODE_SPIN](class_csgpolygon3d.md), the number of extrusions made.
