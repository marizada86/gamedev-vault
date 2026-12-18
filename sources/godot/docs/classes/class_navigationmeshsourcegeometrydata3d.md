---
title: "NavigationMeshSourceGeometryData3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_navigationmeshsourcegeometrydata3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_navigationmeshsourcegeometrydata3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_navigationmeshsourcegeometrydata3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 369962cfde17ef589bb3b81a1352161ffe576260f0e7e1f8613da788769c478c
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# NavigationMeshSourceGeometryData3D

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Container for parsed source geometry data used in navigation mesh baking.

## Description

Container for parsed source geometry data used in navigation mesh baking.

## Methods

| \|void\| | [add_faces](class_navigationmeshsourcegeometrydata3d.md)(faces\: [PackedVector3Array](class_packedvector3array.md), xform\: [Transform3D](class_transform3d.md)) |
| --- | --- |
| \|void\| | [add_mesh](class_navigationmeshsourcegeometrydata3d.md)(mesh\: [Mesh](class_mesh.md), xform\: [Transform3D](class_transform3d.md)) |
| \|void\| | [add_mesh_array](class_navigationmeshsourcegeometrydata3d.md)(mesh_array\: [Array](class_array.md), xform\: [Transform3D](class_transform3d.md)) |
| \|void\| | [add_projected_obstruction](class_navigationmeshsourcegeometrydata3d.md)(vertices\: [PackedVector3Array](class_packedvector3array.md), elevation\: [float](class_float.md), height\: [float](class_float.md), carve\: [bool](class_bool.md)) |
| \|void\| | [append_arrays](class_navigationmeshsourcegeometrydata3d.md)(vertices\: [PackedFloat32Array](class_packedfloat32array.md), indices\: [PackedInt32Array](class_packedint32array.md)) |
| \|void\| | [clear](class_navigationmeshsourcegeometrydata3d.md)() |
| \|void\| | [clear_projected_obstructions](class_navigationmeshsourcegeometrydata3d.md)() |
| [AABB](class_aabb.md) | [get_bounds](class_navigationmeshsourcegeometrydata3d.md)() |
| [PackedInt32Array](class_packedint32array.md) | [get_indices](class_navigationmeshsourcegeometrydata3d.md)() \|const\| |
| [Array](class_array.md) | [get_projected_obstructions](class_navigationmeshsourcegeometrydata3d.md)() \|const\| |
| [PackedFloat32Array](class_packedfloat32array.md) | [get_vertices](class_navigationmeshsourcegeometrydata3d.md)() \|const\| |
| [bool](class_bool.md) | [has_data](class_navigationmeshsourcegeometrydata3d.md)() |
| \|void\| | [merge](class_navigationmeshsourcegeometrydata3d.md)(other_geometry\: [NavigationMeshSourceGeometryData3D](class_navigationmeshsourcegeometrydata3d.md)) |
| \|void\| | [set_indices](class_navigationmeshsourcegeometrydata3d.md)(indices\: [PackedInt32Array](class_packedint32array.md)) |
| \|void\| | [set_projected_obstructions](class_navigationmeshsourcegeometrydata3d.md)(projected_obstructions\: [Array](class_array.md)) |
| \|void\| | [set_vertices](class_navigationmeshsourcegeometrydata3d.md)(vertices\: [PackedFloat32Array](class_packedfloat32array.md)) |

----

## Method Descriptions

|void| **add_faces**(faces\: [PackedVector3Array](class_packedvector3array.md), xform\: [Transform3D](class_transform3d.md)) [🔗](class_navigationmeshsourcegeometrydata3d.md)

Adds an array of vertex positions to the geometry data for navigation mesh baking to form triangulated faces. For each face the array must have three vertex positions in clockwise winding order. Since [NavigationMesh](class_navigationmesh.md) resources have no transform, all vertex positions need to be offset by the node's transform using `xform`.

----

|void| **add_mesh**(mesh\: [Mesh](class_mesh.md), xform\: [Transform3D](class_transform3d.md)) [🔗](class_navigationmeshsourcegeometrydata3d.md)

Adds the geometry data of a [Mesh](class_mesh.md) resource to the navigation mesh baking data. The mesh must have valid triangulated mesh data to be considered. Since [NavigationMesh](class_navigationmesh.md) resources have no transform, all vertex positions need to be offset by the node's transform using `xform`.

----

|void| **add_mesh_array**(mesh_array\: [Array](class_array.md), xform\: [Transform3D](class_transform3d.md)) [🔗](class_navigationmeshsourcegeometrydata3d.md)

Adds an [Array](class_array.md) the size of [Mesh.ARRAY_MAX](class_mesh.md) and with vertices at index [Mesh.ARRAY_VERTEX](class_mesh.md) and indices at index [Mesh.ARRAY_INDEX](class_mesh.md) to the navigation mesh baking data. The array must have valid triangulated mesh data to be considered. Since [NavigationMesh](class_navigationmesh.md) resources have no transform, all vertex positions need to be offset by the node's transform using `xform`.

----

|void| **add_projected_obstruction**(vertices\: [PackedVector3Array](class_packedvector3array.md), elevation\: [float](class_float.md), height\: [float](class_float.md), carve\: [bool](class_bool.md)) [🔗](class_navigationmeshsourcegeometrydata3d.md)

Adds a projected obstruction shape to the source geometry. The `vertices` are considered projected on an xz-axes plane, placed at the global y-axis `elevation` and extruded by `height`. If `carve` is `true` the carved shape will not be affected by additional offsets (e.g. agent radius) of the navigation mesh baking process.

----

|void| **append_arrays**(vertices\: [PackedFloat32Array](class_packedfloat32array.md), indices\: [PackedInt32Array](class_packedint32array.md)) [🔗](class_navigationmeshsourcegeometrydata3d.md)

Appends arrays of `vertices` and `indices` at the end of the existing arrays. Adds the existing index as an offset to the appended indices.

----

|void| **clear**() [🔗](class_navigationmeshsourcegeometrydata3d.md)

Clears the internal data.

----

|void| **clear_projected_obstructions**() [🔗](class_navigationmeshsourcegeometrydata3d.md)

Clears all projected obstructions.

----

[AABB](class_aabb.md) **get_bounds**() [🔗](class_navigationmeshsourcegeometrydata3d.md)

Returns an axis-aligned bounding box that covers all the stored geometry data. The bounds are calculated when calling this function with the result cached until further geometry changes are made.

----

[PackedInt32Array](class_packedint32array.md) **get_indices**() |const| [🔗](class_navigationmeshsourcegeometrydata3d.md)

Returns the parsed source geometry data indices array.

----

[Array](class_array.md) **get_projected_obstructions**() |const| [🔗](class_navigationmeshsourcegeometrydata3d.md)

Returns the projected obstructions as an [Array](class_array.md) of dictionaries. Each [Dictionary](class_dictionary.md) contains the following entries:

- `vertices` - A [PackedFloat32Array](class_packedfloat32array.md) that defines the outline points of the projected shape.

- `elevation` - A [float](class_float.md) that defines the projected shape placement on the y-axis.

- `height` - A [float](class_float.md) that defines how much the projected shape is extruded along the y-axis.

- `carve` - A [bool](class_bool.md) that defines how the obstacle affects the navigation mesh baking. If `true` the projected shape will not be affected by addition offsets, e.g. agent radius.

----

[PackedFloat32Array](class_packedfloat32array.md) **get_vertices**() |const| [🔗](class_navigationmeshsourcegeometrydata3d.md)

Returns the parsed source geometry data vertices array.

----

[bool](class_bool.md) **has_data**() [🔗](class_navigationmeshsourcegeometrydata3d.md)

Returns `true` when parsed source geometry data exists.

----

|void| **merge**(other_geometry\: [NavigationMeshSourceGeometryData3D](class_navigationmeshsourcegeometrydata3d.md)) [🔗](class_navigationmeshsourcegeometrydata3d.md)

Adds the geometry data of another **NavigationMeshSourceGeometryData3D** to the navigation mesh baking data.

----

|void| **set_indices**(indices\: [PackedInt32Array](class_packedint32array.md)) [🔗](class_navigationmeshsourcegeometrydata3d.md)

Sets the parsed source geometry data indices. The indices need to be matched with appropriated vertices.

**Warning:** Inappropriate data can crash the baking process of the involved third-party libraries.

----

|void| **set_projected_obstructions**(projected_obstructions\: [Array](class_array.md)) [🔗](class_navigationmeshsourcegeometrydata3d.md)

Sets the projected obstructions with an Array of Dictionaries with the following key value pairs:

```gdscript
"vertices" : PackedFloat32Array
"elevation" : float
"height" : float
"carve" : bool
```

----

|void| **set_vertices**(vertices\: [PackedFloat32Array](class_packedfloat32array.md)) [🔗](class_navigationmeshsourcegeometrydata3d.md)

Sets the parsed source geometry data vertices. The vertices need to be matched with appropriated indices.

**Warning:** Inappropriate data can crash the baking process of the involved third-party libraries.
