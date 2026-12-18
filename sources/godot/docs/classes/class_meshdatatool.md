---
title: "MeshDataTool"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_meshdatatool.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_meshdatatool.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_meshdatatool.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f7f59c1fcb9f0412b5017e133e4b0799abc039d483573bb2f3f112fac3b7b33c
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# MeshDataTool

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Helper tool to access and edit [Mesh](class_mesh.md) data.

## Description

MeshDataTool provides access to individual vertices in a [Mesh](class_mesh.md). It allows users to read and edit vertex data of meshes. It also creates an array of faces and edges.

To use MeshDataTool, load a mesh with [create_from_surface()](class_meshdatatool.md). When you are finished editing the data commit the data to a mesh with [commit_to_surface()](class_meshdatatool.md).

Below is an example of how MeshDataTool may be used.

```gdscript
var mesh = ArrayMesh.new()
mesh.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, BoxMesh.new().get_mesh_arrays())
var mdt = MeshDataTool.new()
mdt.create_from_surface(mesh, 0)
for i in range(mdt.get_vertex_count()):
    var vertex = mdt.get_vertex(i)
    # In this example we extend the mesh by one unit, which results in separated faces as it is flat shaded.
    vertex += mdt.get_vertex_normal(i)
    # Save your change.
    mdt.set_vertex(i, vertex)
mesh.clear_surfaces()
mdt.commit_to_surface(mesh)
var mi = MeshInstance.new()
mi.mesh = mesh
add_child(mi)
```

```csharp
var mesh = new ArrayMesh();
mesh.AddSurfaceFromArrays(Mesh.PrimitiveType.Triangles, new BoxMesh().GetMeshArrays());
var mdt = new MeshDataTool();
mdt.CreateFromSurface(mesh, 0);
for (var i = 0; i < mdt.GetVertexCount(); i++)
{
    Vector3 vertex = mdt.GetVertex(i);
    // In this example we extend the mesh by one unit, which results in separated faces as it is flat shaded.
    vertex += mdt.GetVertexNormal(i);
    // Save your change.
    mdt.SetVertex(i, vertex);
}
mesh.ClearSurfaces();
mdt.CommitToSurface(mesh);
var mi = new MeshInstance();
mi.Mesh = mesh;
AddChild(mi);
```

See also [ArrayMesh](class_arraymesh.md), [ImmediateMesh](class_immediatemesh.md) and [SurfaceTool](class_surfacetool.md) for procedural geometry generation.

**Note:** Godot uses clockwise [winding order](https://learnopengl.com/Advanced-OpenGL/Face-culling) for front faces of triangle primitive modes.

## Tutorials

- [Using the MeshDataTool](../tutorials/3d/procedural_geometry/meshdatatool.md)

## Methods

| \|void\| | [clear](class_meshdatatool.md)() |
| --- | --- |
| [Error](class_@globalscope.md) | [commit_to_surface](class_meshdatatool.md)(mesh\: [ArrayMesh](class_arraymesh.md), compression_flags\: [int](class_int.md) = 0) |
| [Error](class_@globalscope.md) | [create_from_surface](class_meshdatatool.md)(mesh\: [ArrayMesh](class_arraymesh.md), surface\: [int](class_int.md)) |
| [int](class_int.md) | [get_edge_count](class_meshdatatool.md)() \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [get_edge_faces](class_meshdatatool.md)(idx\: [int](class_int.md)) \|const\| |
| [Variant](class_variant.md) | [get_edge_meta](class_meshdatatool.md)(idx\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_edge_vertex](class_meshdatatool.md)(idx\: [int](class_int.md), vertex\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_face_count](class_meshdatatool.md)() \|const\| |
| [int](class_int.md) | [get_face_edge](class_meshdatatool.md)(idx\: [int](class_int.md), edge\: [int](class_int.md)) \|const\| |
| [Variant](class_variant.md) | [get_face_meta](class_meshdatatool.md)(idx\: [int](class_int.md)) \|const\| |
| [Vector3](class_vector3.md) | [get_face_normal](class_meshdatatool.md)(idx\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_face_vertex](class_meshdatatool.md)(idx\: [int](class_int.md), vertex\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_format](class_meshdatatool.md)() \|const\| |
| [Material](class_material.md) | [get_material](class_meshdatatool.md)() \|const\| |
| [Vector3](class_vector3.md) | [get_vertex](class_meshdatatool.md)(idx\: [int](class_int.md)) \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [get_vertex_bones](class_meshdatatool.md)(idx\: [int](class_int.md)) \|const\| |
| [Color](class_color.md) | [get_vertex_color](class_meshdatatool.md)(idx\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_vertex_count](class_meshdatatool.md)() \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [get_vertex_edges](class_meshdatatool.md)(idx\: [int](class_int.md)) \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [get_vertex_faces](class_meshdatatool.md)(idx\: [int](class_int.md)) \|const\| |
| [Variant](class_variant.md) | [get_vertex_meta](class_meshdatatool.md)(idx\: [int](class_int.md)) \|const\| |
| [Vector3](class_vector3.md) | [get_vertex_normal](class_meshdatatool.md)(idx\: [int](class_int.md)) \|const\| |
| [Plane](class_plane.md) | [get_vertex_tangent](class_meshdatatool.md)(idx\: [int](class_int.md)) \|const\| |
| [Vector2](class_vector2.md) | [get_vertex_uv](class_meshdatatool.md)(idx\: [int](class_int.md)) \|const\| |
| [Vector2](class_vector2.md) | [get_vertex_uv2](class_meshdatatool.md)(idx\: [int](class_int.md)) \|const\| |
| [PackedFloat32Array](class_packedfloat32array.md) | [get_vertex_weights](class_meshdatatool.md)(idx\: [int](class_int.md)) \|const\| |
| \|void\| | [set_edge_meta](class_meshdatatool.md)(idx\: [int](class_int.md), meta\: [Variant](class_variant.md)) |
| \|void\| | [set_face_meta](class_meshdatatool.md)(idx\: [int](class_int.md), meta\: [Variant](class_variant.md)) |
| \|void\| | [set_material](class_meshdatatool.md)(material\: [Material](class_material.md)) |
| \|void\| | [set_vertex](class_meshdatatool.md)(idx\: [int](class_int.md), vertex\: [Vector3](class_vector3.md)) |
| \|void\| | [set_vertex_bones](class_meshdatatool.md)(idx\: [int](class_int.md), bones\: [PackedInt32Array](class_packedint32array.md)) |
| \|void\| | [set_vertex_color](class_meshdatatool.md)(idx\: [int](class_int.md), color\: [Color](class_color.md)) |
| \|void\| | [set_vertex_meta](class_meshdatatool.md)(idx\: [int](class_int.md), meta\: [Variant](class_variant.md)) |
| \|void\| | [set_vertex_normal](class_meshdatatool.md)(idx\: [int](class_int.md), normal\: [Vector3](class_vector3.md)) |
| \|void\| | [set_vertex_tangent](class_meshdatatool.md)(idx\: [int](class_int.md), tangent\: [Plane](class_plane.md)) |
| \|void\| | [set_vertex_uv](class_meshdatatool.md)(idx\: [int](class_int.md), uv\: [Vector2](class_vector2.md)) |
| \|void\| | [set_vertex_uv2](class_meshdatatool.md)(idx\: [int](class_int.md), uv2\: [Vector2](class_vector2.md)) |
| \|void\| | [set_vertex_weights](class_meshdatatool.md)(idx\: [int](class_int.md), weights\: [PackedFloat32Array](class_packedfloat32array.md)) |

----

## Method Descriptions

|void| **clear**() [🔗](class_meshdatatool.md)

Clears all data currently in MeshDataTool.

----

[Error](class_@globalscope.md) **commit_to_surface**(mesh\: [ArrayMesh](class_arraymesh.md), compression_flags\: [int](class_int.md) = 0) [🔗](class_meshdatatool.md)

Adds a new surface to specified [Mesh](class_mesh.md) with edited data.

----

[Error](class_@globalscope.md) **create_from_surface**(mesh\: [ArrayMesh](class_arraymesh.md), surface\: [int](class_int.md)) [🔗](class_meshdatatool.md)

Uses specified surface of given [Mesh](class_mesh.md) to populate data for MeshDataTool.

Requires [Mesh](class_mesh.md) with primitive type [Mesh.PRIMITIVE_TRIANGLES](class_mesh.md).

----

[int](class_int.md) **get_edge_count**() |const| [🔗](class_meshdatatool.md)

Returns the number of edges in this [Mesh](class_mesh.md).

----

[PackedInt32Array](class_packedint32array.md) **get_edge_faces**(idx\: [int](class_int.md)) |const| [🔗](class_meshdatatool.md)

Returns array of faces that touch given edge.

----

[Variant](class_variant.md) **get_edge_meta**(idx\: [int](class_int.md)) |const| [🔗](class_meshdatatool.md)

Returns meta information assigned to given edge.

----

[int](class_int.md) **get_edge_vertex**(idx\: [int](class_int.md), vertex\: [int](class_int.md)) |const| [🔗](class_meshdatatool.md)

Returns the index of the specified `vertex` connected to the edge at index `idx`.

`vertex` can only be `0` or `1`, as edges are composed of two vertices.

----

[int](class_int.md) **get_face_count**() |const| [🔗](class_meshdatatool.md)

Returns the number of faces in this [Mesh](class_mesh.md).

----

[int](class_int.md) **get_face_edge**(idx\: [int](class_int.md), edge\: [int](class_int.md)) |const| [🔗](class_meshdatatool.md)

Returns the edge associated with the face at index `idx`.

`edge` argument must be either `0`, `1`, or `2` because a face only has three edges.

----

[Variant](class_variant.md) **get_face_meta**(idx\: [int](class_int.md)) |const| [🔗](class_meshdatatool.md)

Returns the metadata associated with the given face.

----

[Vector3](class_vector3.md) **get_face_normal**(idx\: [int](class_int.md)) |const| [🔗](class_meshdatatool.md)

Calculates and returns the face normal of the given face.

----

[int](class_int.md) **get_face_vertex**(idx\: [int](class_int.md), vertex\: [int](class_int.md)) |const| [🔗](class_meshdatatool.md)

Returns the specified vertex index of the given face.

`vertex` must be either `0`, `1`, or `2` because faces contain three vertices.

```gdscript
var index = mesh_data_tool.get_face_vertex(0, 1) # Gets the index of the second vertex of the first face.
var position = mesh_data_tool.get_vertex(index)
var normal = mesh_data_tool.get_vertex_normal(index)
```

```csharp
int index = meshDataTool.GetFaceVertex(0, 1); // Gets the index of the second vertex of the first face.
Vector3 position = meshDataTool.GetVertex(index);
Vector3 normal = meshDataTool.GetVertexNormal(index);
```

----

[int](class_int.md) **get_format**() |const| [🔗](class_meshdatatool.md)

Returns the [Mesh](class_mesh.md)'s format as a combination of the [ArrayFormat](class_mesh.md) flags. For example, a mesh containing both vertices and normals would return a format of `3` because [Mesh.ARRAY_FORMAT_VERTEX](class_mesh.md) is `1` and [Mesh.ARRAY_FORMAT_NORMAL](class_mesh.md) is `2`.

----

[Material](class_material.md) **get_material**() |const| [🔗](class_meshdatatool.md)

Returns the material assigned to the [Mesh](class_mesh.md).

----

[Vector3](class_vector3.md) **get_vertex**(idx\: [int](class_int.md)) |const| [🔗](class_meshdatatool.md)

Returns the position of the given vertex.

----

[PackedInt32Array](class_packedint32array.md) **get_vertex_bones**(idx\: [int](class_int.md)) |const| [🔗](class_meshdatatool.md)

Returns the bones of the given vertex.

----

[Color](class_color.md) **get_vertex_color**(idx\: [int](class_int.md)) |const| [🔗](class_meshdatatool.md)

Returns the color of the given vertex.

----

[int](class_int.md) **get_vertex_count**() |const| [🔗](class_meshdatatool.md)

Returns the total number of vertices in [Mesh](class_mesh.md).

----

[PackedInt32Array](class_packedint32array.md) **get_vertex_edges**(idx\: [int](class_int.md)) |const| [🔗](class_meshdatatool.md)

Returns an array of edges that share the given vertex.

----

[PackedInt32Array](class_packedint32array.md) **get_vertex_faces**(idx\: [int](class_int.md)) |const| [🔗](class_meshdatatool.md)

Returns an array of faces that share the given vertex.

----

[Variant](class_variant.md) **get_vertex_meta**(idx\: [int](class_int.md)) |const| [🔗](class_meshdatatool.md)

Returns the metadata associated with the given vertex.

----

[Vector3](class_vector3.md) **get_vertex_normal**(idx\: [int](class_int.md)) |const| [🔗](class_meshdatatool.md)

Returns the normal of the given vertex.

----

[Plane](class_plane.md) **get_vertex_tangent**(idx\: [int](class_int.md)) |const| [🔗](class_meshdatatool.md)

Returns the tangent of the given vertex.

----

[Vector2](class_vector2.md) **get_vertex_uv**(idx\: [int](class_int.md)) |const| [🔗](class_meshdatatool.md)

Returns the UV of the given vertex.

----

[Vector2](class_vector2.md) **get_vertex_uv2**(idx\: [int](class_int.md)) |const| [🔗](class_meshdatatool.md)

Returns the UV2 of the given vertex.

----

[PackedFloat32Array](class_packedfloat32array.md) **get_vertex_weights**(idx\: [int](class_int.md)) |const| [🔗](class_meshdatatool.md)

Returns bone weights of the given vertex.

----

|void| **set_edge_meta**(idx\: [int](class_int.md), meta\: [Variant](class_variant.md)) [🔗](class_meshdatatool.md)

Sets the metadata of the given edge.

----

|void| **set_face_meta**(idx\: [int](class_int.md), meta\: [Variant](class_variant.md)) [🔗](class_meshdatatool.md)

Sets the metadata of the given face.

----

|void| **set_material**(material\: [Material](class_material.md)) [🔗](class_meshdatatool.md)

Sets the material to be used by newly-constructed [Mesh](class_mesh.md).

----

|void| **set_vertex**(idx\: [int](class_int.md), vertex\: [Vector3](class_vector3.md)) [🔗](class_meshdatatool.md)

Sets the position of the given vertex.

----

|void| **set_vertex_bones**(idx\: [int](class_int.md), bones\: [PackedInt32Array](class_packedint32array.md)) [🔗](class_meshdatatool.md)

Sets the bones of the given vertex.

----

|void| **set_vertex_color**(idx\: [int](class_int.md), color\: [Color](class_color.md)) [🔗](class_meshdatatool.md)

Sets the color of the given vertex.

----

|void| **set_vertex_meta**(idx\: [int](class_int.md), meta\: [Variant](class_variant.md)) [🔗](class_meshdatatool.md)

Sets the metadata associated with the given vertex.

----

|void| **set_vertex_normal**(idx\: [int](class_int.md), normal\: [Vector3](class_vector3.md)) [🔗](class_meshdatatool.md)

Sets the normal of the given vertex.

----

|void| **set_vertex_tangent**(idx\: [int](class_int.md), tangent\: [Plane](class_plane.md)) [🔗](class_meshdatatool.md)

Sets the tangent of the given vertex.

**Note:** Even though `tangent` is a [Plane](class_plane.md), it does not directly represent the tangent plane. Its [Plane.x](class_plane.md), [Plane.y](class_plane.md), and [Plane.z](class_plane.md) represent the tangent vector and [Plane.d](class_plane.md) should be either `-1` or `1`. See also [Mesh.ARRAY_TANGENT](class_mesh.md).

----

|void| **set_vertex_uv**(idx\: [int](class_int.md), uv\: [Vector2](class_vector2.md)) [🔗](class_meshdatatool.md)

Sets the UV of the given vertex.

----

|void| **set_vertex_uv2**(idx\: [int](class_int.md), uv2\: [Vector2](class_vector2.md)) [🔗](class_meshdatatool.md)

Sets the UV2 of the given vertex.

----

|void| **set_vertex_weights**(idx\: [int](class_int.md), weights\: [PackedFloat32Array](class_packedfloat32array.md)) [🔗](class_meshdatatool.md)

Sets the bone weights of the given vertex.
