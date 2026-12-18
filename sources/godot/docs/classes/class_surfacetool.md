---
title: "SurfaceTool"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_surfacetool.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_surfacetool.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_surfacetool.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 94e3ef207dddf59abc472d62c343a11ba75175f14f7df57b195cbc0fdaff1c7e
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# SurfaceTool

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Helper tool to create geometry.

## Description

The **SurfaceTool** is used to construct a [Mesh](class_mesh.md) by specifying vertex attributes individually. It can be used to construct a [Mesh](class_mesh.md) from a script. All properties except indices need to be added before calling [add_vertex()](class_surfacetool.md). For example, to add vertex colors and UVs:

```gdscript
var st = SurfaceTool.new()
st.begin(Mesh.PRIMITIVE_TRIANGLES)
st.set_color(Color(1, 0, 0))
st.set_uv(Vector2(0, 0))
st.add_vertex(Vector3(0, 0, 0))
```

```csharp
var st = new SurfaceTool();
st.Begin(Mesh.PrimitiveType.Triangles);
st.SetColor(new Color(1, 0, 0));
st.SetUV(new Vector2(0, 0));
st.AddVertex(new Vector3(0, 0, 0));
```

The above **SurfaceTool** now contains one vertex of a triangle which has a UV coordinate and a specified [Color](class_color.md). If another vertex were added without calling [set_uv()](class_surfacetool.md) or [set_color()](class_surfacetool.md), then the last values would be used.

Vertex attributes must be passed **before** calling [add_vertex()](class_surfacetool.md). Failure to do so will result in an error when committing the vertex information to a mesh.

Additionally, the attributes used before the first vertex is added determine the format of the mesh. For example, if you only add UVs to the first vertex, you cannot add color to any of the subsequent vertices.

See also [ArrayMesh](class_arraymesh.md), [ImmediateMesh](class_immediatemesh.md) and [MeshDataTool](class_meshdatatool.md) for procedural geometry generation.

**Note:** Godot uses clockwise [winding order](https://learnopengl.com/Advanced-OpenGL/Face-culling) for front faces of triangle primitive modes.

## Tutorials

- [Using the SurfaceTool](../tutorials/3d/procedural_geometry/surfacetool.md)

- [Voxel Game Demo](https://store.godotengine.org/asset/godot-foundation/voxel-game-demo/)

## Methods

| \|void\| | [add_index](class_surfacetool.md)(index\: [int](class_int.md)) |
| --- | --- |
| \|void\| | [add_triangle_fan](class_surfacetool.md)(vertices\: [PackedVector3Array](class_packedvector3array.md), uvs\: [PackedVector2Array](class_packedvector2array.md) = PackedVector2Array(), colors\: [PackedColorArray](class_packedcolorarray.md) = PackedColorArray(), uv2s\: [PackedVector2Array](class_packedvector2array.md) = PackedVector2Array(), normals\: [PackedVector3Array](class_packedvector3array.md) = PackedVector3Array(), tangents\: [Array](class_array.md)\[[Plane](class_plane.md)\] = []) |
| \|void\| | [add_vertex](class_surfacetool.md)(vertex\: [Vector3](class_vector3.md)) |
| \|void\| | [append_from](class_surfacetool.md)(existing\: [Mesh](class_mesh.md), surface\: [int](class_int.md), transform\: [Transform3D](class_transform3d.md)) |
| \|void\| | [begin](class_surfacetool.md)(primitive\: [PrimitiveType](class_mesh.md)) |
| \|void\| | [clear](class_surfacetool.md)() |
| [ArrayMesh](class_arraymesh.md) | [commit](class_surfacetool.md)(existing\: [ArrayMesh](class_arraymesh.md) = null, flags\: [int](class_int.md) = 0) |
| [Array](class_array.md) | [commit_to_arrays](class_surfacetool.md)() |
| \|void\| | [create_from](class_surfacetool.md)(existing\: [Mesh](class_mesh.md), surface\: [int](class_int.md)) |
| \|void\| | [create_from_arrays](class_surfacetool.md)(arrays\: [Array](class_array.md), primitive_type\: [PrimitiveType](class_mesh.md) = 3) |
| \|void\| | [create_from_blend_shape](class_surfacetool.md)(existing\: [Mesh](class_mesh.md), surface\: [int](class_int.md), blend_shape\: [String](class_string.md)) |
| \|void\| | [deindex](class_surfacetool.md)() |
| [PackedInt32Array](class_packedint32array.md) | [generate_lod](class_surfacetool.md)(nd_threshold\: [float](class_float.md), target_index_count\: [int](class_int.md) = 3) |
| \|void\| | [generate_normals](class_surfacetool.md)(flip\: [bool](class_bool.md) = false) |
| \|void\| | [generate_tangents](class_surfacetool.md)() |
| [AABB](class_aabb.md) | [get_aabb](class_surfacetool.md)() \|const\| |
| [CustomFormat](class_surfacetool.md) | [get_custom_format](class_surfacetool.md)(channel_index\: [int](class_int.md)) \|const\| |
| [PrimitiveType](class_mesh.md) | [get_primitive_type](class_surfacetool.md)() \|const\| |
| [SkinWeightCount](class_surfacetool.md) | [get_skin_weight_count](class_surfacetool.md)() \|const\| |
| \|void\| | [index](class_surfacetool.md)() |
| \|void\| | [optimize_indices_for_cache](class_surfacetool.md)() |
| \|void\| | [set_bones](class_surfacetool.md)(bones\: [PackedInt32Array](class_packedint32array.md)) |
| \|void\| | [set_color](class_surfacetool.md)(color\: [Color](class_color.md)) |
| \|void\| | [set_custom](class_surfacetool.md)(channel_index\: [int](class_int.md), custom_color\: [Color](class_color.md)) |
| \|void\| | [set_custom_format](class_surfacetool.md)(channel_index\: [int](class_int.md), format\: [CustomFormat](class_surfacetool.md)) |
| \|void\| | [set_material](class_surfacetool.md)(material\: [Material](class_material.md)) |
| \|void\| | [set_normal](class_surfacetool.md)(normal\: [Vector3](class_vector3.md)) |
| \|void\| | [set_skin_weight_count](class_surfacetool.md)(count\: [SkinWeightCount](class_surfacetool.md)) |
| \|void\| | [set_smooth_group](class_surfacetool.md)(index\: [int](class_int.md)) |
| \|void\| | [set_tangent](class_surfacetool.md)(tangent\: [Plane](class_plane.md)) |
| \|void\| | [set_uv](class_surfacetool.md)(uv\: [Vector2](class_vector2.md)) |
| \|void\| | [set_uv2](class_surfacetool.md)(uv2\: [Vector2](class_vector2.md)) |
| \|void\| | [set_weights](class_surfacetool.md)(weights\: [PackedFloat32Array](class_packedfloat32array.md)) |

----

## Enumerations

enum **CustomFormat**: [🔗](class_surfacetool.md)

[CustomFormat](class_surfacetool.md) **CUSTOM_RGBA8_UNORM** = `0`

Limits range of data passed to [set_custom()](class_surfacetool.md) to unsigned normalized 0 to 1 stored in 8 bits per channel. See [Mesh.ARRAY_CUSTOM_RGBA8_UNORM](class_mesh.md).

[CustomFormat](class_surfacetool.md) **CUSTOM_RGBA8_SNORM** = `1`

Limits range of data passed to [set_custom()](class_surfacetool.md) to signed normalized -1 to 1 stored in 8 bits per channel. See [Mesh.ARRAY_CUSTOM_RGBA8_SNORM](class_mesh.md).

[CustomFormat](class_surfacetool.md) **CUSTOM_RG_HALF** = `2`

Stores data passed to [set_custom()](class_surfacetool.md) as half precision floats, and uses only red and green color channels. See [Mesh.ARRAY_CUSTOM_RG_HALF](class_mesh.md).

[CustomFormat](class_surfacetool.md) **CUSTOM_RGBA_HALF** = `3`

Stores data passed to [set_custom()](class_surfacetool.md) as half precision floats and uses all color channels. See [Mesh.ARRAY_CUSTOM_RGBA_HALF](class_mesh.md).

[CustomFormat](class_surfacetool.md) **CUSTOM_R_FLOAT** = `4`

Stores data passed to [set_custom()](class_surfacetool.md) as full precision floats, and uses only red color channel. See [Mesh.ARRAY_CUSTOM_R_FLOAT](class_mesh.md).

[CustomFormat](class_surfacetool.md) **CUSTOM_RG_FLOAT** = `5`

Stores data passed to [set_custom()](class_surfacetool.md) as full precision floats, and uses only red and green color channels. See [Mesh.ARRAY_CUSTOM_RG_FLOAT](class_mesh.md).

[CustomFormat](class_surfacetool.md) **CUSTOM_RGB_FLOAT** = `6`

Stores data passed to [set_custom()](class_surfacetool.md) as full precision floats, and uses only red, green and blue color channels. See [Mesh.ARRAY_CUSTOM_RGB_FLOAT](class_mesh.md).

[CustomFormat](class_surfacetool.md) **CUSTOM_RGBA_FLOAT** = `7`

Stores data passed to [set_custom()](class_surfacetool.md) as full precision floats, and uses all color channels. See [Mesh.ARRAY_CUSTOM_RGBA_FLOAT](class_mesh.md).

[CustomFormat](class_surfacetool.md) **CUSTOM_MAX** = `8`

Used to indicate a disabled custom channel.

----

enum **SkinWeightCount**: [🔗](class_surfacetool.md)

[SkinWeightCount](class_surfacetool.md) **SKIN_4_WEIGHTS** = `0`

Each individual vertex can be influenced by only 4 bone weights.

[SkinWeightCount](class_surfacetool.md) **SKIN_8_WEIGHTS** = `1`

Each individual vertex can be influenced by up to 8 bone weights.

----

## Method Descriptions

|void| **add_index**(index\: [int](class_int.md)) [🔗](class_surfacetool.md)

Adds a vertex to index array if you are using indexed vertices. Does not need to be called before adding vertices.

----

|void| **add_triangle_fan**(vertices\: [PackedVector3Array](class_packedvector3array.md), uvs\: [PackedVector2Array](class_packedvector2array.md) = PackedVector2Array(), colors\: [PackedColorArray](class_packedcolorarray.md) = PackedColorArray(), uv2s\: [PackedVector2Array](class_packedvector2array.md) = PackedVector2Array(), normals\: [PackedVector3Array](class_packedvector3array.md) = PackedVector3Array(), tangents\: [Array](class_array.md)\[[Plane](class_plane.md)\] = []) [🔗](class_surfacetool.md)

Inserts a triangle fan made of array data into [Mesh](class_mesh.md) being constructed.

Requires the primitive type be set to [Mesh.PRIMITIVE_TRIANGLES](class_mesh.md).

----

|void| **add_vertex**(vertex\: [Vector3](class_vector3.md)) [🔗](class_surfacetool.md)

Specifies the position of current vertex. Should be called after specifying other vertex properties (e.g. Color, UV).

----

|void| **append_from**(existing\: [Mesh](class_mesh.md), surface\: [int](class_int.md), transform\: [Transform3D](class_transform3d.md)) [🔗](class_surfacetool.md)

Append vertices from a given [Mesh](class_mesh.md) surface onto the current vertex array with specified [Transform3D](class_transform3d.md).

----

|void| **begin**(primitive\: [PrimitiveType](class_mesh.md)) [🔗](class_surfacetool.md)

Called before adding any vertices. Takes the primitive type as an argument (e.g. [Mesh.PRIMITIVE_TRIANGLES](class_mesh.md)).

----

|void| **clear**() [🔗](class_surfacetool.md)

Clear all information passed into the surface tool so far.

----

[ArrayMesh](class_arraymesh.md) **commit**(existing\: [ArrayMesh](class_arraymesh.md) = null, flags\: [int](class_int.md) = 0) [🔗](class_surfacetool.md)

Returns a constructed [ArrayMesh](class_arraymesh.md) from current information passed in. If an existing [ArrayMesh](class_arraymesh.md) is passed in as an argument, will add an extra surface to the existing [ArrayMesh](class_arraymesh.md).

The `flags` argument can be the bitwise OR of [Mesh.ARRAY_FLAG_USE_DYNAMIC_UPDATE](class_mesh.md), [Mesh.ARRAY_FLAG_USE_8_BONE_WEIGHTS](class_mesh.md), or [Mesh.ARRAY_FLAG_USES_EMPTY_VERTEX_ARRAY](class_mesh.md).

----

[Array](class_array.md) **commit_to_arrays**() [🔗](class_surfacetool.md)

Commits the data to the same format used by [ArrayMesh.add_surface_from_arrays()](class_arraymesh.md), [ImporterMesh.add_surface()](class_importermesh.md), and [create_from_arrays()](class_surfacetool.md). This way you can further process the mesh data using the [ArrayMesh](class_arraymesh.md) or [ImporterMesh](class_importermesh.md) APIs.

----

|void| **create_from**(existing\: [Mesh](class_mesh.md), surface\: [int](class_int.md)) [🔗](class_surfacetool.md)

Creates a vertex array from an existing [Mesh](class_mesh.md).

----

|void| **create_from_arrays**(arrays\: [Array](class_array.md), primitive_type\: [PrimitiveType](class_mesh.md) = 3) [🔗](class_surfacetool.md)

Creates this SurfaceTool from existing vertex arrays such as returned by [commit_to_arrays()](class_surfacetool.md), [Mesh.surface_get_arrays()](class_mesh.md), [Mesh.surface_get_blend_shape_arrays()](class_mesh.md), [ImporterMesh.get_surface_arrays()](class_importermesh.md), and [ImporterMesh.get_surface_blend_shape_arrays()](class_importermesh.md). `primitive_type` controls the type of mesh data, defaulting to [Mesh.PRIMITIVE_TRIANGLES](class_mesh.md).

----

|void| **create_from_blend_shape**(existing\: [Mesh](class_mesh.md), surface\: [int](class_int.md), blend_shape\: [String](class_string.md)) [🔗](class_surfacetool.md)

Creates a vertex array from the specified blend shape of an existing [Mesh](class_mesh.md). This can be used to extract a specific pose from a blend shape.

----

|void| **deindex**() [🔗](class_surfacetool.md)

Removes the index array by expanding the vertex array.

----

[PackedInt32Array](class_packedint32array.md) **generate_lod**(nd_threshold\: [float](class_float.md), target_index_count\: [int](class_int.md) = 3) [🔗](class_surfacetool.md)

**Deprecated:** This method is unused internally, as it does not preserve normals or UVs. Consider using [ImporterMesh.generate_lods()](class_importermesh.md) instead.

Generates an LOD for a given `nd_threshold` in linear units (square root of quadric error metric), using at most `target_index_count` indices.

----

|void| **generate_normals**(flip\: [bool](class_bool.md) = false) [🔗](class_surfacetool.md)

Generates normals from vertices so you do not have to do it manually. If `flip` is `true`, the resulting normals will be inverted. [generate_normals()](class_surfacetool.md) should be called *after* generating geometry and *before* committing the mesh using [commit()](class_surfacetool.md) or [commit_to_arrays()](class_surfacetool.md). For correct display of normal-mapped surfaces, you will also have to generate tangents using [generate_tangents()](class_surfacetool.md).

**Note:** [generate_normals()](class_surfacetool.md) only works if the primitive type is set to [Mesh.PRIMITIVE_TRIANGLES](class_mesh.md).

**Note:** [generate_normals()](class_surfacetool.md) takes smooth groups into account. To generate smooth normals, set the smooth group to a value greater than or equal to `0` using [set_smooth_group()](class_surfacetool.md) or leave the smooth group at the default of `0`. To generate flat normals, set the smooth group to `-1` using [set_smooth_group()](class_surfacetool.md) prior to adding vertices.

----

|void| **generate_tangents**() [🔗](class_surfacetool.md)

Generates a tangent vector for each vertex. Requires that each vertex already has UVs and normals set (see [generate_normals()](class_surfacetool.md)).

----

[AABB](class_aabb.md) **get_aabb**() |const| [🔗](class_surfacetool.md)

Returns the axis-aligned bounding box of the vertex positions.

----

[CustomFormat](class_surfacetool.md) **get_custom_format**(channel_index\: [int](class_int.md)) |const| [🔗](class_surfacetool.md)

Returns the format for custom `channel_index` (currently up to 4). Returns [CUSTOM_MAX](class_surfacetool.md) if this custom channel is unused.

----

[PrimitiveType](class_mesh.md) **get_primitive_type**() |const| [🔗](class_surfacetool.md)

Returns the type of mesh geometry, such as [Mesh.PRIMITIVE_TRIANGLES](class_mesh.md).

----

[SkinWeightCount](class_surfacetool.md) **get_skin_weight_count**() |const| [🔗](class_surfacetool.md)

By default, returns [SKIN_4_WEIGHTS](class_surfacetool.md) to indicate only 4 bone influences per vertex are used.

Returns [SKIN_8_WEIGHTS](class_surfacetool.md) if up to 8 influences are used.

**Note:** This function returns an enum, not the exact number of weights.

----

|void| **index**() [🔗](class_surfacetool.md)

Shrinks the vertex array by creating an index array. This can improve performance by avoiding vertex reuse.

----

|void| **optimize_indices_for_cache**() [🔗](class_surfacetool.md)

Optimizes triangle sorting for performance. Requires that [get_primitive_type()](class_surfacetool.md) is [Mesh.PRIMITIVE_TRIANGLES](class_mesh.md).

----

|void| **set_bones**(bones\: [PackedInt32Array](class_packedint32array.md)) [🔗](class_surfacetool.md)

Specifies an array of bones to use for the *next* vertex. `bones` must contain 4 integers.

----

|void| **set_color**(color\: [Color](class_color.md)) [🔗](class_surfacetool.md)

Specifies a [Color](class_color.md) to use for the *next* vertex. If every vertex needs to have this information set and you fail to submit it for the first vertex, this information may not be used at all.

**Note:** The material must have [BaseMaterial3D.vertex_color_use_as_albedo](class_basematerial3d.md) enabled for the vertex color to be visible.

----

|void| **set_custom**(channel_index\: [int](class_int.md), custom_color\: [Color](class_color.md)) [🔗](class_surfacetool.md)

Sets the custom value on this vertex for `channel_index`.

[set_custom_format()](class_surfacetool.md) must be called first for this `channel_index`. Formats which are not RGBA will ignore other color channels.

----

|void| **set_custom_format**(channel_index\: [int](class_int.md), format\: [CustomFormat](class_surfacetool.md)) [🔗](class_surfacetool.md)

Sets the color format for this custom `channel_index`. Use [CUSTOM_MAX](class_surfacetool.md) to disable.

Must be invoked after [begin()](class_surfacetool.md) and should be set before [commit()](class_surfacetool.md) or [commit_to_arrays()](class_surfacetool.md).

----

|void| **set_material**(material\: [Material](class_material.md)) [🔗](class_surfacetool.md)

Sets [Material](class_material.md) to be used by the [Mesh](class_mesh.md) you are constructing.

----

|void| **set_normal**(normal\: [Vector3](class_vector3.md)) [🔗](class_surfacetool.md)

Specifies a normal to use for the *next* vertex. If every vertex needs to have this information set and you fail to submit it for the first vertex, this information may not be used at all.

----

|void| **set_skin_weight_count**(count\: [SkinWeightCount](class_surfacetool.md)) [🔗](class_surfacetool.md)

Set to [SKIN_8_WEIGHTS](class_surfacetool.md) to indicate that up to 8 bone influences per vertex may be used.

By default, only 4 bone influences are used ([SKIN_4_WEIGHTS](class_surfacetool.md)).

**Note:** This function takes an enum, not the exact number of weights.

----

|void| **set_smooth_group**(index\: [int](class_int.md)) [🔗](class_surfacetool.md)

Specifies the smooth group to use for the *next* vertex. If this is never called, all vertices will have the default smooth group of `0` and will be smoothed with adjacent vertices of the same group. To produce a mesh with flat normals, set the smooth group to `-1`.

**Note:** This function actually takes a `uint32_t`, so C# users should use `uint32.MaxValue` instead of `-1` to produce a mesh with flat normals.

----

|void| **set_tangent**(tangent\: [Plane](class_plane.md)) [🔗](class_surfacetool.md)

Specifies a tangent to use for the *next* vertex. If every vertex needs to have this information set and you fail to submit it for the first vertex, this information may not be used at all.

**Note:** Even though `tangent` is a [Plane](class_plane.md), it does not directly represent the tangent plane. Its [Plane.x](class_plane.md), [Plane.y](class_plane.md), and [Plane.z](class_plane.md) represent the tangent vector and [Plane.d](class_plane.md) should be either `-1` or `1`. See also [Mesh.ARRAY_TANGENT](class_mesh.md).

----

|void| **set_uv**(uv\: [Vector2](class_vector2.md)) [🔗](class_surfacetool.md)

Specifies a set of UV coordinates to use for the *next* vertex. If every vertex needs to have this information set and you fail to submit it for the first vertex, this information may not be used at all.

----

|void| **set_uv2**(uv2\: [Vector2](class_vector2.md)) [🔗](class_surfacetool.md)

Specifies an optional second set of UV coordinates to use for the *next* vertex. If every vertex needs to have this information set and you fail to submit it for the first vertex, this information may not be used at all.

----

|void| **set_weights**(weights\: [PackedFloat32Array](class_packedfloat32array.md)) [🔗](class_surfacetool.md)

Specifies weight values to use for the *next* vertex. `weights` must contain 4 values. If every vertex needs to have this information set and you fail to submit it for the first vertex, this information may not be used at all.
