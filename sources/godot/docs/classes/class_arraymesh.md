---
title: "ArrayMesh"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_arraymesh.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_arraymesh.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_arraymesh.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ac2f36325bd2e0b9df5439bc2ee0e899bc59b0318ae23165569bfa2d45b16b01
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ArrayMesh

**Inherits:** [Mesh](class_mesh.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

[Mesh](class_mesh.md) type that provides utility for constructing a surface from arrays.

## Description

The **ArrayMesh** is used to construct a [Mesh](class_mesh.md) by specifying the attributes as arrays.

The most basic example is the creation of a single triangle:

```gdscript
var vertices = PackedVector3Array()
vertices.push_back(Vector3(0, 1, 0))
vertices.push_back(Vector3(1, 0, 0))
vertices.push_back(Vector3(0, 0, 1))

# Initialize the ArrayMesh.
var arr_mesh = ArrayMesh.new()
var arrays = []
arrays.resize(Mesh.ARRAY_MAX)
arrays[Mesh.ARRAY_VERTEX] = vertices

# Create the Mesh.
arr_mesh.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, arrays)
var m = MeshInstance3D.new()
m.mesh = arr_mesh
```

```csharp
Vector3[] vertices =
[
    new Vector3(0, 1, 0),
    new Vector3(1, 0, 0),
    new Vector3(0, 0, 1),
];

// Initialize the ArrayMesh.
var arrMesh = new ArrayMesh();
Godot.Collections.Array arrays = [];
arrays.Resize((int)Mesh.ArrayType.Max);
arrays[(int)Mesh.ArrayType.Vertex] = vertices;

// Create the Mesh.
arrMesh.AddSurfaceFromArrays(Mesh.PrimitiveType.Triangles, arrays);
var m = new MeshInstance3D();
m.Mesh = arrMesh;
```

The [MeshInstance3D](class_meshinstance3d.md) is ready to be added to the [SceneTree](class_scenetree.md) to be shown.

See also [ImmediateMesh](class_immediatemesh.md), [MeshDataTool](class_meshdatatool.md) and [SurfaceTool](class_surfacetool.md) for procedural geometry generation.

**Note:** Godot uses clockwise [winding order](https://learnopengl.com/Advanced-OpenGL/Face-culling) for front faces of triangle primitive modes.

## Tutorials

- [Procedural geometry using the ArrayMesh](../tutorials/3d/procedural_geometry/arraymesh.md)

## Properties

| [BlendShapeMode](class_mesh.md) | [blend_shape_mode](class_arraymesh.md) | `1` |
| --- | --- | --- |
| [AABB](class_aabb.md) | [custom_aabb](class_arraymesh.md) | `AABB(0, 0, 0, 0, 0, 0)` |
| [ArrayMesh](class_arraymesh.md) | [shadow_mesh](class_arraymesh.md) |  |

## Methods

| \|void\| | [add_blend_shape](class_arraymesh.md)(name\: [StringName](class_stringname.md)) |
| --- | --- |
| \|void\| | [add_surface_from_arrays](class_arraymesh.md)(primitive\: [PrimitiveType](class_mesh.md), arrays\: [Array](class_array.md), blend_shapes\: [Array](class_array.md)\[[Array](class_array.md)\] = [], lods\: [Dictionary](class_dictionary.md) = {}, flags\: \|bitfield\|\[[ArrayFormat](class_mesh.md)\] = 0) |
| \|void\| | [clear_blend_shapes](class_arraymesh.md)() |
| \|void\| | [clear_surfaces](class_arraymesh.md)() |
| [int](class_int.md) | [get_blend_shape_count](class_arraymesh.md)() \|const\| |
| [StringName](class_stringname.md) | [get_blend_shape_name](class_arraymesh.md)(index\: [int](class_int.md)) \|const\| |
| [Error](class_@globalscope.md) | [lightmap_unwrap](class_arraymesh.md)(transform\: [Transform3D](class_transform3d.md), texel_size\: [float](class_float.md)) |
| \|void\| | [regen_normal_maps](class_arraymesh.md)() |
| \|void\| | [set_blend_shape_name](class_arraymesh.md)(index\: [int](class_int.md), name\: [StringName](class_stringname.md)) |
| [int](class_int.md) | [surface_find_by_name](class_arraymesh.md)(name\: [String](class_string.md)) \|const\| |
| [int](class_int.md) | [surface_get_array_index_len](class_arraymesh.md)(surf_idx\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [surface_get_array_len](class_arraymesh.md)(surf_idx\: [int](class_int.md)) \|const\| |
| \|bitfield\|\[[ArrayFormat](class_mesh.md)\] | [surface_get_format](class_arraymesh.md)(surf_idx\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [surface_get_name](class_arraymesh.md)(surf_idx\: [int](class_int.md)) \|const\| |
| [PrimitiveType](class_mesh.md) | [surface_get_primitive_type](class_arraymesh.md)(surf_idx\: [int](class_int.md)) \|const\| |
| \|void\| | [surface_remove](class_arraymesh.md)(surf_idx\: [int](class_int.md)) |
| \|void\| | [surface_set_name](class_arraymesh.md)(surf_idx\: [int](class_int.md), name\: [String](class_string.md)) |
| \|void\| | [surface_update_attribute_region](class_arraymesh.md)(surf_idx\: [int](class_int.md), offset\: [int](class_int.md), data\: [PackedByteArray](class_packedbytearray.md)) |
| \|void\| | [surface_update_skin_region](class_arraymesh.md)(surf_idx\: [int](class_int.md), offset\: [int](class_int.md), data\: [PackedByteArray](class_packedbytearray.md)) |
| \|void\| | [surface_update_vertex_region](class_arraymesh.md)(surf_idx\: [int](class_int.md), offset\: [int](class_int.md), data\: [PackedByteArray](class_packedbytearray.md)) |

----

## Property Descriptions

[BlendShapeMode](class_mesh.md) **blend_shape_mode** = `1` [🔗](class_arraymesh.md)

- |void| **set_blend_shape_mode**(value\: [BlendShapeMode](class_mesh.md))
- [BlendShapeMode](class_mesh.md) **get_blend_shape_mode**()

The blend shape mode.

----

[AABB](class_aabb.md) **custom_aabb** = `AABB(0, 0, 0, 0, 0, 0)` [🔗](class_arraymesh.md)

- |void| **set_custom_aabb**(value\: [AABB](class_aabb.md))
- [AABB](class_aabb.md) **get_custom_aabb**()

Overrides the [AABB](class_aabb.md) with one defined by user for use with frustum culling. Especially useful to avoid unexpected culling when using a shader to offset vertices.

----

[ArrayMesh](class_arraymesh.md) **shadow_mesh** [🔗](class_arraymesh.md)

- |void| **set_shadow_mesh**(value\: [ArrayMesh](class_arraymesh.md))
- [ArrayMesh](class_arraymesh.md) **get_shadow_mesh**()

An optional mesh which can be used for rendering shadows and the depth prepass. Can be used to increase performance by supplying a mesh with fused vertices and only vertex position data (without normals, UVs, colors, etc.).

**Note:** This mesh must have exactly the same vertex positions as the source mesh (including the source mesh's LODs, if present). If vertex positions differ, then the mesh will not draw correctly.

----

## Method Descriptions

|void| **add_blend_shape**(name\: [StringName](class_stringname.md)) [🔗](class_arraymesh.md)

Adds name for a blend shape that will be added with [add_surface_from_arrays()](class_arraymesh.md). Must be called before surface is added.

----

|void| **add_surface_from_arrays**(primitive\: [PrimitiveType](class_mesh.md), arrays\: [Array](class_array.md), blend_shapes\: [Array](class_array.md)\[[Array](class_array.md)\] = [], lods\: [Dictionary](class_dictionary.md) = {}, flags\: |bitfield|\[[ArrayFormat](class_mesh.md)\] = 0) [🔗](class_arraymesh.md)

Creates a new surface. [Mesh.get_surface_count()](class_mesh.md) will become the `surf_idx` for this new surface.

Surfaces are created to be rendered using a `primitive`, which may be any of the values defined in [PrimitiveType](class_mesh.md).

The `arrays` argument is an array of arrays. Each of the [Mesh.ARRAY_MAX](class_mesh.md) elements contains an array with some of the mesh data for this surface as described by the corresponding member of [ArrayType](class_mesh.md) or `null` if it is not used by the surface. For example, `arrays[0]` is the array of vertices. That first vertex sub-array is always required; the others are optional. Adding an index array puts this surface into "index mode" where the vertex and other arrays become the sources of data and the index array defines the vertex order. All sub-arrays must have the same length as the vertex array (or be an exact multiple of the vertex array's length, when multiple elements of a sub-array correspond to a single vertex) or be empty, except for [Mesh.ARRAY_INDEX](class_mesh.md) if it is used.

The `blend_shapes` argument is an array of vertex data for each blend shape. Each element is an array of the same structure as `arrays`, but [Mesh.ARRAY_VERTEX](class_mesh.md), [Mesh.ARRAY_NORMAL](class_mesh.md), and [Mesh.ARRAY_TANGENT](class_mesh.md) are set if and only if they are set in `arrays` and all other entries are `null`.

The `lods` argument is a dictionary with [float](class_float.md) keys and [PackedInt32Array](class_packedint32array.md) values. Each entry in the dictionary represents an LOD level of the surface, where the value is the [Mesh.ARRAY_INDEX](class_mesh.md) array to use for the LOD level and the key is roughly proportional to the distance at which the LOD stats being used. I.e., increasing the key of an LOD also increases the distance that the objects has to be from the camera before the LOD is used.

The `flags` argument is the bitwise OR of, as required: One value of [ArrayCustomFormat](class_mesh.md) left shifted by `ARRAY_FORMAT_CUSTOMn_SHIFT` for each custom channel in use, [Mesh.ARRAY_FLAG_USE_DYNAMIC_UPDATE](class_mesh.md), [Mesh.ARRAY_FLAG_USE_8_BONE_WEIGHTS](class_mesh.md), or [Mesh.ARRAY_FLAG_USES_EMPTY_VERTEX_ARRAY](class_mesh.md).

**Note:** When using indices, it is recommended to only use points, lines, or triangles.

----

|void| **clear_blend_shapes**() [🔗](class_arraymesh.md)

Removes all blend shapes from this **ArrayMesh**.

----

|void| **clear_surfaces**() [🔗](class_arraymesh.md)

Removes all surfaces from this **ArrayMesh**.

----

[int](class_int.md) **get_blend_shape_count**() |const| [🔗](class_arraymesh.md)

Returns the number of blend shapes that the **ArrayMesh** holds.

----

[StringName](class_stringname.md) **get_blend_shape_name**(index\: [int](class_int.md)) |const| [🔗](class_arraymesh.md)

Returns the name of the blend shape at this index.

----

[Error](class_@globalscope.md) **lightmap_unwrap**(transform\: [Transform3D](class_transform3d.md), texel_size\: [float](class_float.md)) [🔗](class_arraymesh.md)

Performs a UV unwrap on the **ArrayMesh** to prepare the mesh for lightmapping.

----

|void| **regen_normal_maps**() [🔗](class_arraymesh.md)

Regenerates tangents for each of the **ArrayMesh**'s surfaces.

----

|void| **set_blend_shape_name**(index\: [int](class_int.md), name\: [StringName](class_stringname.md)) [🔗](class_arraymesh.md)

Sets the name of the blend shape at this index.

----

[int](class_int.md) **surface_find_by_name**(name\: [String](class_string.md)) |const| [🔗](class_arraymesh.md)

Returns the index of the first surface with this name held within this **ArrayMesh**. If none are found, -1 is returned.

----

[int](class_int.md) **surface_get_array_index_len**(surf_idx\: [int](class_int.md)) |const| [🔗](class_arraymesh.md)

Returns the length in indices of the index array in the requested surface (see [add_surface_from_arrays()](class_arraymesh.md)).

----

[int](class_int.md) **surface_get_array_len**(surf_idx\: [int](class_int.md)) |const| [🔗](class_arraymesh.md)

Returns the length in vertices of the vertex array in the requested surface (see [add_surface_from_arrays()](class_arraymesh.md)).

----

|bitfield|\[[ArrayFormat](class_mesh.md)\] **surface_get_format**(surf_idx\: [int](class_int.md)) |const| [🔗](class_arraymesh.md)

Returns the format mask of the requested surface (see [add_surface_from_arrays()](class_arraymesh.md)).

----

[String](class_string.md) **surface_get_name**(surf_idx\: [int](class_int.md)) |const| [🔗](class_arraymesh.md)

Gets the name assigned to this surface.

----

[PrimitiveType](class_mesh.md) **surface_get_primitive_type**(surf_idx\: [int](class_int.md)) |const| [🔗](class_arraymesh.md)

Returns the primitive type of the requested surface (see [add_surface_from_arrays()](class_arraymesh.md)).

----

|void| **surface_remove**(surf_idx\: [int](class_int.md)) [🔗](class_arraymesh.md)

Removes the surface at the given index from the Mesh, shifting surfaces with higher index down by one.

----

|void| **surface_set_name**(surf_idx\: [int](class_int.md), name\: [String](class_string.md)) [🔗](class_arraymesh.md)

Sets a name for a given surface.

----

|void| **surface_update_attribute_region**(surf_idx\: [int](class_int.md), offset\: [int](class_int.md), data\: [PackedByteArray](class_packedbytearray.md)) [🔗](class_arraymesh.md)

Updates the attribute buffer of this mesh's surface with the given `data`. The expected data per attribute is 12 or 8 bytes (4 bytes per float, 2 floats per [Vector2](class_vector2.md), and 3 floats per [Vector3](class_vector3.md)) depending on if the mesh is using [Vector3](class_vector3.md) or [Vector2](class_vector2.md) vertices. This value can be determined with [RenderingServer.mesh_surface_get_format_attribute_stride()](class_renderingserver.md).

The starting point of the updates can be changed with `offset`. The value of `offset` should be a multiple of 12 bytes in most cases to align to each attribute.

A [PackedVector3Array](class_packedvector3array.md) of attribute locations can be converted into a [PackedByteArray](class_packedbytearray.md) using [PackedVector3Array.to_byte_array()](class_packedvector3array.md) for use in `data`.

----

|void| **surface_update_skin_region**(surf_idx\: [int](class_int.md), offset\: [int](class_int.md), data\: [PackedByteArray](class_packedbytearray.md)) [🔗](class_arraymesh.md)

Updates the skin buffer of this mesh's surface with the given `data`. The expected data per skin is 12 or 8 bytes (4 bytes per float, 2 floats per [Vector2](class_vector2.md), and 3 floats per [Vector3](class_vector3.md)) depending on if the mesh is using [Vector3](class_vector3.md) or [Vector2](class_vector2.md) vertices. This value can be determined with [RenderingServer.mesh_surface_get_format_skin_stride()](class_renderingserver.md).

The starting point of the updates can be changed with `offset`. The value of `offset` should be a multiple of 12 bytes in most cases to align to each skin.

A [PackedVector3Array](class_packedvector3array.md) of skin locations can be converted into a [PackedByteArray](class_packedbytearray.md) using [PackedVector3Array.to_byte_array()](class_packedvector3array.md) for use in `data`.

----

|void| **surface_update_vertex_region**(surf_idx\: [int](class_int.md), offset\: [int](class_int.md), data\: [PackedByteArray](class_packedbytearray.md)) [🔗](class_arraymesh.md)

Updates the vertex buffer of this mesh's surface with the given `data`. The expected data per vertex is 12 or 8 bytes (4 bytes per float, 2 floats per [Vector2](class_vector2.md), and 3 floats per [Vector3](class_vector3.md)) depending on if the mesh is using [Vector3](class_vector3.md) or [Vector2](class_vector2.md) vertices. This value can be determined with [RenderingServer.mesh_surface_get_format_vertex_stride()](class_renderingserver.md).

The starting point of the updates can be changed with `offset`. The value of `offset` should be a multiple of 12 bytes in most cases to align to each vertex.

A [PackedVector3Array](class_packedvector3array.md) of vertex locations can be converted into a [PackedByteArray](class_packedbytearray.md) using [PackedVector3Array.to_byte_array()](class_packedvector3array.md) for use in `data`.
