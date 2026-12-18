---
title: "ImporterMesh"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_importermesh.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_importermesh.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_importermesh.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b7d809d3d8db060bb1d2711e35f160b314817fafd731254f4bb30598fdb1522d
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ImporterMesh

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A [Resource](class_resource.md) that contains vertex array-based geometry during the import process.

## Description

ImporterMesh is a type of [Resource](class_resource.md) analogous to [ArrayMesh](class_arraymesh.md). It contains vertex array-based geometry, divided in *surfaces*. Each surface contains a completely separate array and a material used to draw it. Design wise, a mesh with multiple surfaces is preferred to a single surface, because objects created in 3D editing software commonly contain multiple materials.

Unlike its runtime counterpart, **ImporterMesh** contains mesh data before various import steps, such as LOD and shadow mesh generation, have taken place. Modify surface data by calling [clear()](class_importermesh.md), followed by [add_surface()](class_importermesh.md) for each surface.

## Methods

| \|void\| | [add_blend_shape](class_importermesh.md)(name\: [String](class_string.md)) |
| --- | --- |
| \|void\| | [add_surface](class_importermesh.md)(primitive\: [PrimitiveType](class_mesh.md), arrays\: [Array](class_array.md), blend_shapes\: [Array](class_array.md)\[[Array](class_array.md)\] = [], lods\: [Dictionary](class_dictionary.md) = {}, material\: [Material](class_material.md) = null, name\: [String](class_string.md) = "", flags\: [int](class_int.md) = 0) |
| \|void\| | [clear](class_importermesh.md)() |
| [ImporterMesh](class_importermesh.md) | [from_mesh](class_importermesh.md)(mesh\: [Mesh](class_mesh.md)) \|static\| |
| \|void\| | [generate_lods](class_importermesh.md)(normal_merge_angle\: [float](class_float.md), normal_split_angle\: [float](class_float.md), bone_transform_array\: [Array](class_array.md)) |
| [int](class_int.md) | [get_blend_shape_count](class_importermesh.md)() \|const\| |
| [BlendShapeMode](class_mesh.md) | [get_blend_shape_mode](class_importermesh.md)() \|const\| |
| [String](class_string.md) | [get_blend_shape_name](class_importermesh.md)(blend_shape_idx\: [int](class_int.md)) \|const\| |
| [Vector2i](class_vector2i.md) | [get_lightmap_size_hint](class_importermesh.md)() \|const\| |
| [ArrayMesh](class_arraymesh.md) | [get_mesh](class_importermesh.md)(base_mesh\: [ArrayMesh](class_arraymesh.md) = null) |
| [Array](class_array.md) | [get_surface_arrays](class_importermesh.md)(surface_idx\: [int](class_int.md)) \|const\| |
| [Array](class_array.md) | [get_surface_blend_shape_arrays](class_importermesh.md)(surface_idx\: [int](class_int.md), blend_shape_idx\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_surface_count](class_importermesh.md)() \|const\| |
| [int](class_int.md) | [get_surface_format](class_importermesh.md)(surface_idx\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_surface_lod_count](class_importermesh.md)(surface_idx\: [int](class_int.md)) \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [get_surface_lod_indices](class_importermesh.md)(surface_idx\: [int](class_int.md), lod_idx\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_surface_lod_size](class_importermesh.md)(surface_idx\: [int](class_int.md), lod_idx\: [int](class_int.md)) \|const\| |
| [Material](class_material.md) | [get_surface_material](class_importermesh.md)(surface_idx\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_surface_name](class_importermesh.md)(surface_idx\: [int](class_int.md)) \|const\| |
| [PrimitiveType](class_mesh.md) | [get_surface_primitive_type](class_importermesh.md)(surface_idx\: [int](class_int.md)) |
| [ImporterMesh](class_importermesh.md) | [merge_importer_meshes](class_importermesh.md)(importer_meshes\: [Array](class_array.md)\[[ImporterMesh](class_importermesh.md)\], relative_transforms\: [Array](class_array.md)\[[Transform3D](class_transform3d.md)\], deduplicate_surfaces\: [bool](class_bool.md) = true) \|static\| |
| \|void\| | [set_blend_shape_mode](class_importermesh.md)(mode\: [BlendShapeMode](class_mesh.md)) |
| \|void\| | [set_lightmap_size_hint](class_importermesh.md)(size\: [Vector2i](class_vector2i.md)) |
| \|void\| | [set_surface_material](class_importermesh.md)(surface_idx\: [int](class_int.md), material\: [Material](class_material.md)) |
| \|void\| | [set_surface_name](class_importermesh.md)(surface_idx\: [int](class_int.md), name\: [String](class_string.md)) |

----

## Method Descriptions

|void| **add_blend_shape**(name\: [String](class_string.md)) [🔗](class_importermesh.md)

Adds name for a blend shape that will be added with [add_surface()](class_importermesh.md). Must be called before surface is added.

----

|void| **add_surface**(primitive\: [PrimitiveType](class_mesh.md), arrays\: [Array](class_array.md), blend_shapes\: [Array](class_array.md)\[[Array](class_array.md)\] = [], lods\: [Dictionary](class_dictionary.md) = {}, material\: [Material](class_material.md) = null, name\: [String](class_string.md) = "", flags\: [int](class_int.md) = 0) [🔗](class_importermesh.md)

Creates a new surface. [Mesh.get_surface_count()](class_mesh.md) will become the `surf_idx` for this new surface.

Surfaces are created to be rendered using a `primitive`, which may be any of the values defined in [PrimitiveType](class_mesh.md).

The `arrays` argument is an array of arrays. Each of the [Mesh.ARRAY_MAX](class_mesh.md) elements contains an array with some of the mesh data for this surface as described by the corresponding member of [ArrayType](class_mesh.md) or `null` if it is not used by the surface. For example, `arrays[0]` is the array of vertices. That first vertex sub-array is always required; the others are optional. Adding an index array puts this surface into "index mode" where the vertex and other arrays become the sources of data and the index array defines the vertex order. All sub-arrays must have the same length as the vertex array (or be an exact multiple of the vertex array's length, when multiple elements of a sub-array correspond to a single vertex) or be empty, except for [Mesh.ARRAY_INDEX](class_mesh.md) if it is used.

The `blend_shapes` argument is an array of vertex data for each blend shape. Each element is an array of the same structure as `arrays`, but [Mesh.ARRAY_VERTEX](class_mesh.md), [Mesh.ARRAY_NORMAL](class_mesh.md), and [Mesh.ARRAY_TANGENT](class_mesh.md) are set if and only if they are set in `arrays` and all other entries are `null`.

The `lods` argument is a dictionary with [float](class_float.md) keys and [PackedInt32Array](class_packedint32array.md) values. Each entry in the dictionary represents an LOD level of the surface, where the value is the [Mesh.ARRAY_INDEX](class_mesh.md) array to use for the LOD level and the key is roughly proportional to the distance at which the LOD stats being used. I.e., increasing the key of an LOD also increases the distance that the objects has to be from the camera before the LOD is used.

The `flags` argument is the bitwise OR of, as required: One value of [ArrayCustomFormat](class_mesh.md) left shifted by `ARRAY_FORMAT_CUSTOMn_SHIFT` for each custom channel in use, [Mesh.ARRAY_FLAG_USE_DYNAMIC_UPDATE](class_mesh.md), [Mesh.ARRAY_FLAG_USE_8_BONE_WEIGHTS](class_mesh.md), or [Mesh.ARRAY_FLAG_USES_EMPTY_VERTEX_ARRAY](class_mesh.md).

**Note:** When using indices, it is recommended to only use points, lines, or triangles.

----

|void| **clear**() [🔗](class_importermesh.md)

Removes all surfaces and blend shapes from this **ImporterMesh**.

----

[ImporterMesh](class_importermesh.md) **from_mesh**(mesh\: [Mesh](class_mesh.md)) |static| [🔗](class_importermesh.md)

Converts the given [Mesh](class_mesh.md) into an **ImporterMesh** by copying all its surfaces, blend shapes, materials, and metadata into a new **ImporterMesh** object.

----

|void| **generate_lods**(normal_merge_angle\: [float](class_float.md), normal_split_angle\: [float](class_float.md), bone_transform_array\: [Array](class_array.md)) [🔗](class_importermesh.md)

Generates all lods for this ImporterMesh.

`normal_merge_angle` is in degrees and used in the same way as the importer settings in `lods`.

`normal_split_angle` is not used and only remains for compatibility with older versions of the API.

The number of generated lods can be accessed using [get_surface_lod_count()](class_importermesh.md), and each LOD is available in [get_surface_lod_size()](class_importermesh.md) and [get_surface_lod_indices()](class_importermesh.md).

`bone_transform_array` is an [Array](class_array.md) which can be either empty or contain [Transform3D](class_transform3d.md)s which, for each of the mesh's bone IDs, will apply mesh skinning when generating the LOD mesh variations. This is usually used to account for discrepancies in scale between the mesh itself and its skinning data.

----

[int](class_int.md) **get_blend_shape_count**() |const| [🔗](class_importermesh.md)

Returns the number of blend shapes that the mesh holds.

----

[BlendShapeMode](class_mesh.md) **get_blend_shape_mode**() |const| [🔗](class_importermesh.md)

Returns the blend shape mode for this Mesh.

----

[String](class_string.md) **get_blend_shape_name**(blend_shape_idx\: [int](class_int.md)) |const| [🔗](class_importermesh.md)

Returns the name of the blend shape at this index.

----

[Vector2i](class_vector2i.md) **get_lightmap_size_hint**() |const| [🔗](class_importermesh.md)

Returns the size hint of this mesh for lightmap-unwrapping in UV-space.

----

[ArrayMesh](class_arraymesh.md) **get_mesh**(base_mesh\: [ArrayMesh](class_arraymesh.md) = null) [🔗](class_importermesh.md)

Returns the mesh data represented by this **ImporterMesh** as a usable [ArrayMesh](class_arraymesh.md).

This method caches the returned mesh, and subsequent calls will return the cached data until [clear()](class_importermesh.md) is called.

If not yet cached and `base_mesh` is provided, `base_mesh` will be used and mutated.

----

[Array](class_array.md) **get_surface_arrays**(surface_idx\: [int](class_int.md)) |const| [🔗](class_importermesh.md)

Returns the arrays for the vertices, normals, UVs, etc. that make up the requested surface. See [add_surface()](class_importermesh.md).

----

[Array](class_array.md) **get_surface_blend_shape_arrays**(surface_idx\: [int](class_int.md), blend_shape_idx\: [int](class_int.md)) |const| [🔗](class_importermesh.md)

Returns a single set of blend shape arrays for the requested blend shape index for a surface.

----

[int](class_int.md) **get_surface_count**() |const| [🔗](class_importermesh.md)

Returns the number of surfaces that the mesh holds.

----

[int](class_int.md) **get_surface_format**(surface_idx\: [int](class_int.md)) |const| [🔗](class_importermesh.md)

Returns the format of the surface that the mesh holds.

----

[int](class_int.md) **get_surface_lod_count**(surface_idx\: [int](class_int.md)) |const| [🔗](class_importermesh.md)

Returns the number of lods that the mesh holds on a given surface.

----

[PackedInt32Array](class_packedint32array.md) **get_surface_lod_indices**(surface_idx\: [int](class_int.md), lod_idx\: [int](class_int.md)) |const| [🔗](class_importermesh.md)

Returns the index buffer of a lod for a surface.

----

[float](class_float.md) **get_surface_lod_size**(surface_idx\: [int](class_int.md), lod_idx\: [int](class_int.md)) |const| [🔗](class_importermesh.md)

Returns the screen ratio which activates a lod for a surface.

----

[Material](class_material.md) **get_surface_material**(surface_idx\: [int](class_int.md)) |const| [🔗](class_importermesh.md)

Returns a [Material](class_material.md) in a given surface. Surface is rendered using this material.

----

[String](class_string.md) **get_surface_name**(surface_idx\: [int](class_int.md)) |const| [🔗](class_importermesh.md)

Gets the name assigned to this surface.

----

[PrimitiveType](class_mesh.md) **get_surface_primitive_type**(surface_idx\: [int](class_int.md)) [🔗](class_importermesh.md)

Returns the primitive type of the requested surface (see [add_surface()](class_importermesh.md)).

----

[ImporterMesh](class_importermesh.md) **merge_importer_meshes**(importer_meshes\: [Array](class_array.md)\[[ImporterMesh](class_importermesh.md)\], relative_transforms\: [Array](class_array.md)\[[Transform3D](class_transform3d.md)\], deduplicate_surfaces\: [bool](class_bool.md) = true) |static| [🔗](class_importermesh.md)

Merges multiple **ImporterMesh**es into a single **ImporterMesh**. Each input mesh is transformed by the corresponding [Transform3D](class_transform3d.md) in the `relative_transforms` array, which must be the same size as `importer_meshes`. Negative scales are supported, and the winding order in the mesh data will be corrected to account for this.

If `deduplicate_surfaces` is `true` and multiple meshes have surfaces with the same names and formats, the surfaces will be merged together when the meshes are merged, and will use the material from the first matching surface. This is useful for reducing the number of surfaces in the resulting mesh, and avoids duplicating materials. Surfaces with bone weights will never be deduplicated. If `deduplicate_surfaces` is `false`, the surfaces will always be kept separate, and will be given unique names.

**Warning:** Blend shapes and LODs are not supported and will be discarded. Do not use this function to discard blend shapes and LODs, as support for these may be added in the future.

----

|void| **set_blend_shape_mode**(mode\: [BlendShapeMode](class_mesh.md)) [🔗](class_importermesh.md)

Sets the blend shape mode.

----

|void| **set_lightmap_size_hint**(size\: [Vector2i](class_vector2i.md)) [🔗](class_importermesh.md)

Sets the size hint of this mesh for lightmap-unwrapping in UV-space.

----

|void| **set_surface_material**(surface_idx\: [int](class_int.md), material\: [Material](class_material.md)) [🔗](class_importermesh.md)

Sets a [Material](class_material.md) for a given surface. Surface will be rendered using this material.

----

|void| **set_surface_name**(surface_idx\: [int](class_int.md), name\: [String](class_string.md)) [🔗](class_importermesh.md)

Sets a name for a given surface.
