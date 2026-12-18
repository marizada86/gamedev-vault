---
title: "ResourceImporterOBJ"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_resourceimporterobj.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_resourceimporterobj.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_resourceimporterobj.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 24d11ded185af91f3b366f828339ffaaf501d0933c91689b5a4efed129c42923
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ResourceImporterOBJ

**Inherits:** [ResourceImporter](class_resourceimporter.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Imports an OBJ 3D model as an independent [Mesh](class_mesh.md) or scene.

## Description

Unlike [ResourceImporterScene](class_resourceimporterscene.md), **ResourceImporterOBJ** will import a single [Mesh](class_mesh.md) resource by default instead of importing a [PackedScene](class_packedscene.md). This makes it easier to use the [Mesh](class_mesh.md) resource in nodes that expect direct [Mesh](class_mesh.md) resources, such as [GridMap](class_gridmap.md), [GPUParticles3D](class_gpuparticles3d.md) or [CPUParticles3D](class_cpuparticles3d.md). Note that it is still possible to save mesh resources from 3D scenes using the **Advanced Import Settings** dialog, regardless of the source format.

See also [ResourceImporterScene](class_resourceimporterscene.md), which is used for more advanced 3D formats such as glTF.

## Tutorials

- [Importing 3D scenes](../tutorials/assets_pipeline/importing_3d_scenes/index.md)

## Properties

| [bool](class_bool.md) | [force_disable_mesh_compression](class_resourceimporterobj.md) | `false` |
| --- | --- | --- |
| [bool](class_bool.md) | [generate_lightmap_uv2](class_resourceimporterobj.md) | `false` |
| [float](class_float.md) | [generate_lightmap_uv2_texel_size](class_resourceimporterobj.md) | `0.2` |
| [bool](class_bool.md) | [generate_lods](class_resourceimporterobj.md) | `true` |
| [bool](class_bool.md) | [generate_shadow_mesh](class_resourceimporterobj.md) | `true` |
| [bool](class_bool.md) | [generate_tangents](class_resourceimporterobj.md) | `true` |
| [Vector3](class_vector3.md) | [offset_mesh](class_resourceimporterobj.md) | `Vector3(0, 0, 0)` |
| [Vector3](class_vector3.md) | [scale_mesh](class_resourceimporterobj.md) | `Vector3(1, 1, 1)` |

----

## Property Descriptions

[bool](class_bool.md) **force_disable_mesh_compression** = `false` [🔗](class_resourceimporterobj.md)

If `true`, mesh compression will not be used. Consider enabling if you notice blocky artifacts in your mesh normals or UVs, or if you have meshes that are larger than a few thousand meters in each direction.

----

[bool](class_bool.md) **generate_lightmap_uv2** = `false` [🔗](class_resourceimporterobj.md)

If `true`, generates UV2 on import for [LightmapGI](class_lightmapgi.md) baking.

----

[float](class_float.md) **generate_lightmap_uv2_texel_size** = `0.2` [🔗](class_resourceimporterobj.md)

Controls the size of each texel on the baked lightmap. A smaller value results in more precise lightmaps, at the cost of larger lightmap sizes and longer bake times.

**Note:** Only effective if [generate_lightmap_uv2](class_resourceimporterobj.md) is `true`.

----

[bool](class_bool.md) **generate_lods** = `true` [🔗](class_resourceimporterobj.md)

If `true`, generates lower detail variants of the mesh which will be displayed in the distance to improve rendering performance. Not all meshes benefit from LOD, especially if they are never rendered from far away. Disabling this can reduce output file size and speed up importing. See [Mesh level of detail (LOD)](../tutorials/3d/mesh_lod.html#doc-mesh-lod) for more information.

----

[bool](class_bool.md) **generate_shadow_mesh** = `true` [🔗](class_resourceimporterobj.md)

If `true`, enables the generation of shadow meshes on import. This optimizes shadow rendering without reducing quality by welding vertices together when possible. This in turn reduces the memory bandwidth required to render shadows. Shadow mesh generation currently doesn't support using a lower detail level than the source mesh (but shadow rendering will make use of LODs when relevant).

----

[bool](class_bool.md) **generate_tangents** = `true` [🔗](class_resourceimporterobj.md)

If `true`, generate vertex tangents using [Mikktspace](http://www.mikktspace.com/) if the source mesh doesn't have tangent data. When possible, it's recommended to let the 3D modeling software generate tangents on export instead of relying on this option. Tangents are required for correct display of normal and height maps, along with any material/shader features that require tangents.

If you don't need material features that require tangents, disabling this can reduce output file size and speed up importing if the source 3D file doesn't contain tangents.

----

[Vector3](class_vector3.md) **offset_mesh** = `Vector3(0, 0, 0)` [🔗](class_resourceimporterobj.md)

Offsets the mesh's data by the specified value. This can be used to work around misaligned meshes without having to modify the source file.

----

[Vector3](class_vector3.md) **scale_mesh** = `Vector3(1, 1, 1)` [🔗](class_resourceimporterobj.md)

Scales the mesh's data by the specified value. This can be used to work around misscaled meshes without having to modify the source file.
