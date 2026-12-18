---
title: "Mesh"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_mesh.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_mesh.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_mesh.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e55b1daf1317ee5722624da373681f2f5497a7649c28991773f429b7f5852ad2
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Mesh

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [ArrayMesh](class_arraymesh.md), [ImmediateMesh](class_immediatemesh.md), [PlaceholderMesh](class_placeholdermesh.md), [PrimitiveMesh](class_primitivemesh.md)

A [Resource](class_resource.md) that contains vertex array-based geometry.

## Description

Mesh is a type of [Resource](class_resource.md) that contains vertex array-based geometry, divided in *surfaces*. Each surface contains a completely separate array and a material used to draw it. Design wise, a mesh with multiple surfaces is preferred to a single surface, because objects created in 3D editing software commonly contain multiple materials. The maximum number of surfaces per mesh is [RenderingServer.MAX_MESH_SURFACES](class_renderingserver.md).

## Tutorials

- [3D Material Testers Demo](https://store.godotengine.org/asset/godot-foundation/material-testers-demo/)

- [3D Kinematic Character Demo](https://store.godotengine.org/asset/godot-foundation/kinematic-character-3d-demo/)

- [3D Platformer Demo](https://store.godotengine.org/asset/godot-foundation/platformer-3d-demo/)

- [Third Person Shooter (TPS) Demo](https://store.godotengine.org/asset/godot-foundation/third-person-shooter-demo/)

## Properties

| [Vector2i](class_vector2i.md) | [lightmap_size_hint](class_mesh.md) | `Vector2i(0, 0)` |
| --- | --- | --- |

## Methods

| [AABB](class_aabb.md) | [_get_aabb](class_mesh.md)() \|virtual\| \|required\| \|const\| |
| --- | --- |
| [int](class_int.md) | [_get_blend_shape_count](class_mesh.md)() \|virtual\| \|required\| \|const\| |
| [StringName](class_stringname.md) | [_get_blend_shape_name](class_mesh.md)(index\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_get_surface_count](class_mesh.md)() \|virtual\| \|required\| \|const\| |
| \|void\| | [_set_blend_shape_name](class_mesh.md)(index\: [int](class_int.md), name\: [StringName](class_stringname.md)) \|virtual\| \|required\| |
| [int](class_int.md) | [_surface_get_array_index_len](class_mesh.md)(index\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_surface_get_array_len](class_mesh.md)(index\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [Array](class_array.md) | [_surface_get_arrays](class_mesh.md)(index\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [Array](class_array.md)\[[Array](class_array.md)\] | [_surface_get_blend_shape_arrays](class_mesh.md)(index\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_surface_get_format](class_mesh.md)(index\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [Dictionary](class_dictionary.md) | [_surface_get_lods](class_mesh.md)(index\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [Material](class_material.md) | [_surface_get_material](class_mesh.md)(index\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_surface_get_primitive_type](class_mesh.md)(index\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| \|void\| | [_surface_set_material](class_mesh.md)(index\: [int](class_int.md), material\: [Material](class_material.md)) \|virtual\| \|required\| |
| [ConvexPolygonShape3D](class_convexpolygonshape3d.md) | [create_convex_shape](class_mesh.md)(clean\: [bool](class_bool.md) = true, simplify\: [bool](class_bool.md) = false) \|const\| |
| [Mesh](class_mesh.md) | [create_outline](class_mesh.md)(margin\: [float](class_float.md)) \|const\| |
| [Resource](class_resource.md) | [create_placeholder](class_mesh.md)() \|const\| |
| [ConcavePolygonShape3D](class_concavepolygonshape3d.md) | [create_trimesh_shape](class_mesh.md)() \|const\| |
| [TriangleMesh](class_trianglemesh.md) | [generate_triangle_mesh](class_mesh.md)() \|const\| |
| [AABB](class_aabb.md) | [get_aabb](class_mesh.md)() \|const\| |
| [PackedVector3Array](class_packedvector3array.md) | [get_faces](class_mesh.md)() \|const\| |
| [int](class_int.md) | [get_surface_count](class_mesh.md)() \|const\| |
| [Array](class_array.md) | [surface_get_arrays](class_mesh.md)(surf_idx\: [int](class_int.md)) \|const\| |
| [Array](class_array.md)\[[Array](class_array.md)\] | [surface_get_blend_shape_arrays](class_mesh.md)(surf_idx\: [int](class_int.md)) \|const\| |
| [Material](class_material.md) | [surface_get_material](class_mesh.md)(surf_idx\: [int](class_int.md)) \|const\| |
| \|void\| | [surface_set_material](class_mesh.md)(surf_idx\: [int](class_int.md), material\: [Material](class_material.md)) |

----

## Enumerations

enum **PrimitiveType**: [🔗](class_mesh.md)

[PrimitiveType](class_mesh.md) **PRIMITIVE_POINTS** = `0`

Render array as points (one vertex equals one point).

[PrimitiveType](class_mesh.md) **PRIMITIVE_LINES** = `1`

Render array as lines (every two vertices a line is created).

[PrimitiveType](class_mesh.md) **PRIMITIVE_LINE_STRIP** = `2`

Render array as line strip.

[PrimitiveType](class_mesh.md) **PRIMITIVE_TRIANGLES** = `3`

Render array as triangles (every three vertices a triangle is created).

[PrimitiveType](class_mesh.md) **PRIMITIVE_TRIANGLE_STRIP** = `4`

Render array as triangle strips.

----

enum **ArrayType**: [🔗](class_mesh.md)

[ArrayType](class_mesh.md) **ARRAY_VERTEX** = `0`

[PackedVector3Array](class_packedvector3array.md), [PackedVector2Array](class_packedvector2array.md), or [Array](class_array.md) of vertex positions.

[ArrayType](class_mesh.md) **ARRAY_NORMAL** = `1`

[PackedVector3Array](class_packedvector3array.md) of vertex normals.

**Note:** The array has to consist of normal vectors, otherwise they will be normalized by the engine, potentially causing visual discrepancies.

[ArrayType](class_mesh.md) **ARRAY_TANGENT** = `2`

[PackedFloat32Array](class_packedfloat32array.md) of vertex tangents. Each element in groups of 4 floats, first 3 floats determine the tangent, and the last the binormal direction as -1 or 1.

[ArrayType](class_mesh.md) **ARRAY_COLOR** = `3`

[PackedColorArray](class_packedcolorarray.md) of vertex colors.

[ArrayType](class_mesh.md) **ARRAY_TEX_UV** = `4`

[PackedVector2Array](class_packedvector2array.md) for UV coordinates.

[ArrayType](class_mesh.md) **ARRAY_TEX_UV2** = `5`

[PackedVector2Array](class_packedvector2array.md) for second UV coordinates.

[ArrayType](class_mesh.md) **ARRAY_CUSTOM0** = `6`

Contains custom color channel 0. [PackedByteArray](class_packedbytearray.md) if `(format >> Mesh.ARRAY_FORMAT_CUSTOM0_SHIFT) & Mesh.ARRAY_FORMAT_CUSTOM_MASK` is [ARRAY_CUSTOM_RGBA8_UNORM](class_mesh.md), [ARRAY_CUSTOM_RGBA8_SNORM](class_mesh.md), [ARRAY_CUSTOM_RG_HALF](class_mesh.md), or [ARRAY_CUSTOM_RGBA_HALF](class_mesh.md). [PackedFloat32Array](class_packedfloat32array.md) otherwise.

[ArrayType](class_mesh.md) **ARRAY_CUSTOM1** = `7`

Contains custom color channel 1. [PackedByteArray](class_packedbytearray.md) if `(format >> Mesh.ARRAY_FORMAT_CUSTOM1_SHIFT) & Mesh.ARRAY_FORMAT_CUSTOM_MASK` is [ARRAY_CUSTOM_RGBA8_UNORM](class_mesh.md), [ARRAY_CUSTOM_RGBA8_SNORM](class_mesh.md), [ARRAY_CUSTOM_RG_HALF](class_mesh.md), or [ARRAY_CUSTOM_RGBA_HALF](class_mesh.md). [PackedFloat32Array](class_packedfloat32array.md) otherwise.

[ArrayType](class_mesh.md) **ARRAY_CUSTOM2** = `8`

Contains custom color channel 2. [PackedByteArray](class_packedbytearray.md) if `(format >> Mesh.ARRAY_FORMAT_CUSTOM2_SHIFT) & Mesh.ARRAY_FORMAT_CUSTOM_MASK` is [ARRAY_CUSTOM_RGBA8_UNORM](class_mesh.md), [ARRAY_CUSTOM_RGBA8_SNORM](class_mesh.md), [ARRAY_CUSTOM_RG_HALF](class_mesh.md), or [ARRAY_CUSTOM_RGBA_HALF](class_mesh.md). [PackedFloat32Array](class_packedfloat32array.md) otherwise.

[ArrayType](class_mesh.md) **ARRAY_CUSTOM3** = `9`

Contains custom color channel 3. [PackedByteArray](class_packedbytearray.md) if `(format >> Mesh.ARRAY_FORMAT_CUSTOM3_SHIFT) & Mesh.ARRAY_FORMAT_CUSTOM_MASK` is [ARRAY_CUSTOM_RGBA8_UNORM](class_mesh.md), [ARRAY_CUSTOM_RGBA8_SNORM](class_mesh.md), [ARRAY_CUSTOM_RG_HALF](class_mesh.md), or [ARRAY_CUSTOM_RGBA_HALF](class_mesh.md). [PackedFloat32Array](class_packedfloat32array.md) otherwise.

[ArrayType](class_mesh.md) **ARRAY_BONES** = `10`

[PackedFloat32Array](class_packedfloat32array.md) or [PackedInt32Array](class_packedint32array.md) of bone indices. Contains either 4 or 8 numbers per vertex depending on the presence of the [ARRAY_FLAG_USE_8_BONE_WEIGHTS](class_mesh.md) flag.

[ArrayType](class_mesh.md) **ARRAY_WEIGHTS** = `11`

[PackedFloat32Array](class_packedfloat32array.md) or [PackedFloat64Array](class_packedfloat64array.md) of bone weights in the range `0.0` to `1.0` (inclusive). Contains either 4 or 8 numbers per vertex depending on the presence of the [ARRAY_FLAG_USE_8_BONE_WEIGHTS](class_mesh.md) flag.

[ArrayType](class_mesh.md) **ARRAY_INDEX** = `12`

[PackedInt32Array](class_packedint32array.md) of integers used as indices referencing vertices, colors, normals, tangents, and textures. All of those arrays must have the same number of elements as the vertex array. No index can be beyond the vertex array size. When this index array is present, it puts the function into "index mode," where the index selects the *i*'th vertex, normal, tangent, color, UV, etc. This means if you want to have different normals or colors along an edge, you have to duplicate the vertices.

For triangles, the index array is interpreted as triples, referring to the vertices of each triangle. For lines, the index array is in pairs indicating the start and end of each line.

[ArrayType](class_mesh.md) **ARRAY_MAX** = `13`

Represents the size of the [ArrayType](class_mesh.md) enum.

----

enum **ArrayCustomFormat**: [🔗](class_mesh.md)

[ArrayCustomFormat](class_mesh.md) **ARRAY_CUSTOM_RGBA8_UNORM** = `0`

Indicates this custom channel contains unsigned normalized byte colors from 0 to 1, encoded as [PackedByteArray](class_packedbytearray.md).

[ArrayCustomFormat](class_mesh.md) **ARRAY_CUSTOM_RGBA8_SNORM** = `1`

Indicates this custom channel contains signed normalized byte colors from -1 to 1, encoded as [PackedByteArray](class_packedbytearray.md).

[ArrayCustomFormat](class_mesh.md) **ARRAY_CUSTOM_RG_HALF** = `2`

Indicates this custom channel contains half precision float colors, encoded as [PackedByteArray](class_packedbytearray.md). Only red and green channels are used.

[ArrayCustomFormat](class_mesh.md) **ARRAY_CUSTOM_RGBA_HALF** = `3`

Indicates this custom channel contains half precision float colors, encoded as [PackedByteArray](class_packedbytearray.md).

[ArrayCustomFormat](class_mesh.md) **ARRAY_CUSTOM_R_FLOAT** = `4`

Indicates this custom channel contains full float colors, in a [PackedFloat32Array](class_packedfloat32array.md). Only the red channel is used.

[ArrayCustomFormat](class_mesh.md) **ARRAY_CUSTOM_RG_FLOAT** = `5`

Indicates this custom channel contains full float colors, in a [PackedFloat32Array](class_packedfloat32array.md). Only red and green channels are used.

[ArrayCustomFormat](class_mesh.md) **ARRAY_CUSTOM_RGB_FLOAT** = `6`

Indicates this custom channel contains full float colors, in a [PackedFloat32Array](class_packedfloat32array.md). Only red, green and blue channels are used.

[ArrayCustomFormat](class_mesh.md) **ARRAY_CUSTOM_RGBA_FLOAT** = `7`

Indicates this custom channel contains full float colors, in a [PackedFloat32Array](class_packedfloat32array.md).

[ArrayCustomFormat](class_mesh.md) **ARRAY_CUSTOM_MAX** = `8`

Represents the size of the [ArrayCustomFormat](class_mesh.md) enum.

----

flags **ArrayFormat**: [🔗](class_mesh.md)

[ArrayFormat](class_mesh.md) **ARRAY_FORMAT_VERTEX** = `1`

Mesh array contains vertices. All meshes require a vertex array so this should always be present.

[ArrayFormat](class_mesh.md) **ARRAY_FORMAT_NORMAL** = `2`

Mesh array contains normals.

[ArrayFormat](class_mesh.md) **ARRAY_FORMAT_TANGENT** = `4`

Mesh array contains tangents.

[ArrayFormat](class_mesh.md) **ARRAY_FORMAT_COLOR** = `8`

Mesh array contains colors.

[ArrayFormat](class_mesh.md) **ARRAY_FORMAT_TEX_UV** = `16`

Mesh array contains UVs.

[ArrayFormat](class_mesh.md) **ARRAY_FORMAT_TEX_UV2** = `32`

Mesh array contains second UV.

[ArrayFormat](class_mesh.md) **ARRAY_FORMAT_CUSTOM0** = `64`

Mesh array contains custom channel index 0.

[ArrayFormat](class_mesh.md) **ARRAY_FORMAT_CUSTOM1** = `128`

Mesh array contains custom channel index 1.

[ArrayFormat](class_mesh.md) **ARRAY_FORMAT_CUSTOM2** = `256`

Mesh array contains custom channel index 2.

[ArrayFormat](class_mesh.md) **ARRAY_FORMAT_CUSTOM3** = `512`

Mesh array contains custom channel index 3.

[ArrayFormat](class_mesh.md) **ARRAY_FORMAT_BONES** = `1024`

Mesh array contains bones.

[ArrayFormat](class_mesh.md) **ARRAY_FORMAT_WEIGHTS** = `2048`

Mesh array contains bone weights.

[ArrayFormat](class_mesh.md) **ARRAY_FORMAT_INDEX** = `4096`

Mesh array uses indices.

[ArrayFormat](class_mesh.md) **ARRAY_FORMAT_BLEND_SHAPE_MASK** = `7`

Mask of mesh channels permitted in blend shapes.

[ArrayFormat](class_mesh.md) **ARRAY_FORMAT_CUSTOM_BASE** = `13`

Shift of first custom channel.

[ArrayFormat](class_mesh.md) **ARRAY_FORMAT_CUSTOM_BITS** = `3`

Number of format bits per custom channel. See [ArrayCustomFormat](class_mesh.md).

[ArrayFormat](class_mesh.md) **ARRAY_FORMAT_CUSTOM0_SHIFT** = `13`

Amount to shift [ArrayCustomFormat](class_mesh.md) for custom channel index 0.

[ArrayFormat](class_mesh.md) **ARRAY_FORMAT_CUSTOM1_SHIFT** = `16`

Amount to shift [ArrayCustomFormat](class_mesh.md) for custom channel index 1.

[ArrayFormat](class_mesh.md) **ARRAY_FORMAT_CUSTOM2_SHIFT** = `19`

Amount to shift [ArrayCustomFormat](class_mesh.md) for custom channel index 2.

[ArrayFormat](class_mesh.md) **ARRAY_FORMAT_CUSTOM3_SHIFT** = `22`

Amount to shift [ArrayCustomFormat](class_mesh.md) for custom channel index 3.

[ArrayFormat](class_mesh.md) **ARRAY_FORMAT_CUSTOM_MASK** = `7`

Mask of custom format bits per custom channel. Must be shifted by one of the SHIFT constants. See [ArrayCustomFormat](class_mesh.md).

[ArrayFormat](class_mesh.md) **ARRAY_COMPRESS_FLAGS_BASE** = `25`

Shift of first compress flag. Compress flags should be passed to [ArrayMesh.add_surface_from_arrays()](class_arraymesh.md) and [SurfaceTool.commit()](class_surfacetool.md).

[ArrayFormat](class_mesh.md) **ARRAY_FLAG_USE_2D_VERTICES** = `33554432`

Flag used to mark that the array contains 2D vertices.

[ArrayFormat](class_mesh.md) **ARRAY_FLAG_USE_DYNAMIC_UPDATE** = `67108864`

Flag used to mark that the mesh data will use `GL_DYNAMIC_DRAW` on GLES. Unused on Vulkan.

[ArrayFormat](class_mesh.md) **ARRAY_FLAG_USE_8_BONE_WEIGHTS** = `134217728`

Flag used to mark that the mesh contains up to 8 bone influences per vertex. This flag indicates that [ARRAY_BONES](class_mesh.md) and [ARRAY_WEIGHTS](class_mesh.md) elements will have double length.

[ArrayFormat](class_mesh.md) **ARRAY_FLAG_USES_EMPTY_VERTEX_ARRAY** = `268435456`

Flag used to mark that the mesh intentionally contains no vertex array.

[ArrayFormat](class_mesh.md) **ARRAY_FLAG_COMPRESS_ATTRIBUTES** = `536870912`

Flag used to mark that a mesh is using compressed attributes (vertices, normals, tangents, UVs). When this form of compression is enabled, vertex positions will be packed into an RGBA16UNORM attribute and scaled in the vertex shader. The normal and tangent will be packed into an RG16UNORM representing an axis, and a 16-bit float stored in the A-channel of the vertex. UVs will use 16-bit normalized floats instead of full 32-bit signed floats. When using this compression mode you must use either vertices, normals, and tangents or only vertices. You cannot use normals without tangents. Importers will automatically enable this compression if they can.

[ArrayFormat](class_mesh.md) **ARRAY_FLAG_USE_STORAGE_BUFFER** = `1073741824`

Flag used to mark that the surface's vertex, attribute, skin, and index buffers must be created with the storage-buffer usage bit so they can be bound as storage buffers in compute shaders. This is required to write into them from a compute pipeline through the [RID](class_rid.md)s returned by [RenderingServer.mesh_surface_get_vertex_buffer_rd_rid()](class_renderingserver.md) and the matching methods for the attribute, skin, and index buffers. Has no effect on the OpenGL backend, which does not expose [RenderingDevice](class_renderingdevice.md) [RID](class_rid.md)s.

----

enum **BlendShapeMode**: [🔗](class_mesh.md)

[BlendShapeMode](class_mesh.md) **BLEND_SHAPE_MODE_NORMALIZED** = `0`

Blend shapes are normalized.

[BlendShapeMode](class_mesh.md) **BLEND_SHAPE_MODE_RELATIVE** = `1`

Blend shapes are relative to base weight.

----

## Property Descriptions

[Vector2i](class_vector2i.md) **lightmap_size_hint** = `Vector2i(0, 0)` [🔗](class_mesh.md)

- |void| **set_lightmap_size_hint**(value\: [Vector2i](class_vector2i.md))
- [Vector2i](class_vector2i.md) **get_lightmap_size_hint**()

Sets a hint to be used for lightmap resolution.

----

## Method Descriptions

[AABB](class_aabb.md) **_get_aabb**() |virtual| |required| |const| [🔗](class_mesh.md)

Virtual method to override the [AABB](class_aabb.md) for a custom class extending **Mesh**.

----

[int](class_int.md) **_get_blend_shape_count**() |virtual| |required| |const| [🔗](class_mesh.md)

Virtual method to override the number of blend shapes for a custom class extending **Mesh**.

----

[StringName](class_stringname.md) **_get_blend_shape_name**(index\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_mesh.md)

Virtual method to override the retrieval of blend shape names for a custom class extending **Mesh**.

----

[int](class_int.md) **_get_surface_count**() |virtual| |required| |const| [🔗](class_mesh.md)

Virtual method to override the surface count for a custom class extending **Mesh**.

----

|void| **_set_blend_shape_name**(index\: [int](class_int.md), name\: [StringName](class_stringname.md)) |virtual| |required| [🔗](class_mesh.md)

Virtual method to override the names of blend shapes for a custom class extending **Mesh**.

----

[int](class_int.md) **_surface_get_array_index_len**(index\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_mesh.md)

Virtual method to override the surface array index length for a custom class extending **Mesh**.

----

[int](class_int.md) **_surface_get_array_len**(index\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_mesh.md)

Virtual method to override the surface array length for a custom class extending **Mesh**.

----

[Array](class_array.md) **_surface_get_arrays**(index\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_mesh.md)

Virtual method to override the surface arrays for a custom class extending **Mesh**.

----

[Array](class_array.md)\[[Array](class_array.md)\] **_surface_get_blend_shape_arrays**(index\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_mesh.md)

Virtual method to override the blend shape arrays for a custom class extending **Mesh**.

----

[int](class_int.md) **_surface_get_format**(index\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_mesh.md)

Virtual method to override the surface format for a custom class extending **Mesh**.

----

[Dictionary](class_dictionary.md) **_surface_get_lods**(index\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_mesh.md)

Virtual method to override the surface LODs for a custom class extending **Mesh**.

----

[Material](class_material.md) **_surface_get_material**(index\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_mesh.md)

Virtual method to override the surface material for a custom class extending **Mesh**.

----

[int](class_int.md) **_surface_get_primitive_type**(index\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_mesh.md)

Virtual method to override the surface primitive type for a custom class extending **Mesh**.

----

|void| **_surface_set_material**(index\: [int](class_int.md), material\: [Material](class_material.md)) |virtual| |required| [🔗](class_mesh.md)

Virtual method to override the setting of a `material` at the given `index` for a custom class extending **Mesh**.

----

[ConvexPolygonShape3D](class_convexpolygonshape3d.md) **create_convex_shape**(clean\: [bool](class_bool.md) = true, simplify\: [bool](class_bool.md) = false) |const| [🔗](class_mesh.md)

Calculate a [ConvexPolygonShape3D](class_convexpolygonshape3d.md) from the mesh.

If `clean` is `true` (default), duplicate and interior vertices are removed automatically. You can set it to `false` to make the process faster if not needed.

If `simplify` is `true`, the geometry can be further simplified to reduce the number of vertices. Disabled by default.

----

[Mesh](class_mesh.md) **create_outline**(margin\: [float](class_float.md)) |const| [🔗](class_mesh.md)

Calculate an outline mesh at a defined offset (margin) from the original mesh.

**Note:** This method typically returns the vertices in reverse order (e.g. clockwise to counterclockwise).

----

[Resource](class_resource.md) **create_placeholder**() |const| [🔗](class_mesh.md)

Creates a placeholder version of this resource ([PlaceholderMesh](class_placeholdermesh.md)).

----

[ConcavePolygonShape3D](class_concavepolygonshape3d.md) **create_trimesh_shape**() |const| [🔗](class_mesh.md)

Calculate a [ConcavePolygonShape3D](class_concavepolygonshape3d.md) from the mesh.

----

[TriangleMesh](class_trianglemesh.md) **generate_triangle_mesh**() |const| [🔗](class_mesh.md)

Generate a [TriangleMesh](class_trianglemesh.md) from the mesh. Considers only surfaces using one of these primitive types: [PRIMITIVE_TRIANGLES](class_mesh.md), [PRIMITIVE_TRIANGLE_STRIP](class_mesh.md).

----

[AABB](class_aabb.md) **get_aabb**() |const| [🔗](class_mesh.md)

Returns the smallest [AABB](class_aabb.md) enclosing this mesh in local space. Not affected by `custom_aabb`.

**Note:** This is only implemented for [ArrayMesh](class_arraymesh.md) and [PrimitiveMesh](class_primitivemesh.md).

----

[PackedVector3Array](class_packedvector3array.md) **get_faces**() |const| [🔗](class_mesh.md)

Returns all the vertices that make up the faces of the mesh. Each three vertices represent one triangle.

----

[int](class_int.md) **get_surface_count**() |const| [🔗](class_mesh.md)

Returns the number of surfaces that the **Mesh** holds. This is equivalent to [MeshInstance3D.get_surface_override_material_count()](class_meshinstance3d.md).

----

[Array](class_array.md) **surface_get_arrays**(surf_idx\: [int](class_int.md)) |const| [🔗](class_mesh.md)

Returns the arrays for the vertices, normals, UVs, etc. that make up the requested surface (see [ArrayMesh.add_surface_from_arrays()](class_arraymesh.md)).

----

[Array](class_array.md)\[[Array](class_array.md)\] **surface_get_blend_shape_arrays**(surf_idx\: [int](class_int.md)) |const| [🔗](class_mesh.md)

Returns the blend shape arrays for the requested surface.

----

[Material](class_material.md) **surface_get_material**(surf_idx\: [int](class_int.md)) |const| [🔗](class_mesh.md)

Returns a [Material](class_material.md) in a given surface. Surface is rendered using this material.

**Note:** This returns the material within the **Mesh** resource, not the [Material](class_material.md) associated to the [MeshInstance3D](class_meshinstance3d.md)'s Surface Material Override properties. To get the [Material](class_material.md) associated to the [MeshInstance3D](class_meshinstance3d.md)'s Surface Material Override properties, use [MeshInstance3D.get_surface_override_material()](class_meshinstance3d.md) instead.

----

|void| **surface_set_material**(surf_idx\: [int](class_int.md), material\: [Material](class_material.md)) [🔗](class_mesh.md)

Sets a [Material](class_material.md) for a given surface. Surface will be rendered using this material.

**Note:** This assigns the material within the **Mesh** resource, not the [Material](class_material.md) associated to the [MeshInstance3D](class_meshinstance3d.md)'s Surface Material Override properties. To set the [Material](class_material.md) associated to the [MeshInstance3D](class_meshinstance3d.md)'s Surface Material Override properties, use [MeshInstance3D.set_surface_override_material()](class_meshinstance3d.md) instead.
