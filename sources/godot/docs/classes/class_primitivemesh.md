---
title: "PrimitiveMesh"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_primitivemesh.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_primitivemesh.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_primitivemesh.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a1d9756cc45d73e3f00dd8482ee115a25864b61c9c21eeb907a553cbfb453ddd
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PrimitiveMesh

**Inherits:** [Mesh](class_mesh.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [BoxMesh](class_boxmesh.md), [CapsuleMesh](class_capsulemesh.md), [CylinderMesh](class_cylindermesh.md), [PlaneMesh](class_planemesh.md), [PointMesh](class_pointmesh.md), [PrismMesh](class_prismmesh.md), [RibbonTrailMesh](class_ribbontrailmesh.md), [SphereMesh](class_spheremesh.md), [TextMesh](class_textmesh.md), [TorusMesh](class_torusmesh.md), [TubeTrailMesh](class_tubetrailmesh.md)

Base class for all primitive meshes. Handles applying a [Material](class_material.md) to a primitive mesh.

## Description

Base class for all primitive meshes. Handles applying a [Material](class_material.md) to a primitive mesh. Examples include [BoxMesh](class_boxmesh.md), [CapsuleMesh](class_capsulemesh.md), [CylinderMesh](class_cylindermesh.md), [PlaneMesh](class_planemesh.md), [PrismMesh](class_prismmesh.md), and [SphereMesh](class_spheremesh.md).

## Properties

| [bool](class_bool.md) | [add_uv2](class_primitivemesh.md) | `false` |
| --- | --- | --- |
| [AABB](class_aabb.md) | [custom_aabb](class_primitivemesh.md) | `AABB(0, 0, 0, 0, 0, 0)` |
| [bool](class_bool.md) | [flip_faces](class_primitivemesh.md) | `false` |
| [Material](class_material.md) | [material](class_primitivemesh.md) |  |
| [float](class_float.md) | [uv2_padding](class_primitivemesh.md) | `2.0` |

## Methods

| [Array](class_array.md) | [_create_mesh_array](class_primitivemesh.md)() \|virtual\| \|const\| |
| --- | --- |
| [Array](class_array.md) | [get_mesh_arrays](class_primitivemesh.md)() \|const\| |
| \|void\| | [request_update](class_primitivemesh.md)() |

----

## Property Descriptions

[bool](class_bool.md) **add_uv2** = `false` [🔗](class_primitivemesh.md)

- |void| **set_add_uv2**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_add_uv2**()

If set, generates UV2 UV coordinates applying a padding using the [uv2_padding](class_primitivemesh.md) setting. UV2 is needed for lightmapping.

----

[AABB](class_aabb.md) **custom_aabb** = `AABB(0, 0, 0, 0, 0, 0)` [🔗](class_primitivemesh.md)

- |void| **set_custom_aabb**(value\: [AABB](class_aabb.md))
- [AABB](class_aabb.md) **get_custom_aabb**()

Overrides the [AABB](class_aabb.md) with one defined by user for use with frustum culling. Especially useful to avoid unexpected culling when using a shader to offset vertices.

----

[bool](class_bool.md) **flip_faces** = `false` [🔗](class_primitivemesh.md)

- |void| **set_flip_faces**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flip_faces**()

If `true`, the order of the vertices in each triangle is reversed, resulting in the backside of the mesh being drawn.

This gives the same result as using [BaseMaterial3D.CULL_FRONT](class_basematerial3d.md) in [BaseMaterial3D.cull_mode](class_basematerial3d.md).

----

[Material](class_material.md) **material** [🔗](class_primitivemesh.md)

- |void| **set_material**(value\: [Material](class_material.md))
- [Material](class_material.md) **get_material**()

The current [Material](class_material.md) of the primitive mesh.

----

[float](class_float.md) **uv2_padding** = `2.0` [🔗](class_primitivemesh.md)

- |void| **set_uv2_padding**(value\: [float](class_float.md))
- [float](class_float.md) **get_uv2_padding**()

If [add_uv2](class_primitivemesh.md) is set, specifies the padding in pixels applied along seams of the mesh. Lower padding values allow making better use of the lightmap texture (resulting in higher texel density), but may introduce visible lightmap bleeding along edges.

If the size of the lightmap texture can't be determined when generating the mesh, UV2 is calculated assuming a texture size of 1024×1024.

----

## Method Descriptions

[Array](class_array.md) **_create_mesh_array**() |virtual| |const| [🔗](class_primitivemesh.md)

Override this method to customize how this primitive mesh should be generated. Should return an [Array](class_array.md) where each element is another Array of values required for the mesh (see the [ArrayType](class_mesh.md) constants).

----

[Array](class_array.md) **get_mesh_arrays**() |const| [🔗](class_primitivemesh.md)

Returns the mesh arrays used to make up the surface of this primitive mesh.

**Example:** Pass the result to [ArrayMesh.add_surface_from_arrays()](class_arraymesh.md) to create a new surface:

```gdscript
var c = CylinderMesh.new()
var arr_mesh = ArrayMesh.new()
arr_mesh.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, c.get_mesh_arrays())
```

```csharp
var c = new CylinderMesh();
var arrMesh = new ArrayMesh();
arrMesh.AddSurfaceFromArrays(Mesh.PrimitiveType.Triangles, c.GetMeshArrays());
```

----

|void| **request_update**() [🔗](class_primitivemesh.md)

Request an update of this primitive mesh based on its properties.
