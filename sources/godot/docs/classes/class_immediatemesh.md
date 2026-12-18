---
title: "ImmediateMesh"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_immediatemesh.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_immediatemesh.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_immediatemesh.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: eac99a16770f117071a24765587eb8c318efd1d3aed31a93481164aa607731e0
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ImmediateMesh

**Inherits:** [Mesh](class_mesh.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Mesh optimized for creating geometry manually.

## Description

A mesh type optimized for creating geometry manually, similar to OpenGL 1.x immediate mode.

Here's a sample on how to generate a triangular face:

```gdscript
var mesh = ImmediateMesh.new()
mesh.surface_begin(Mesh.PRIMITIVE_TRIANGLES)
mesh.surface_add_vertex(Vector3.LEFT)
mesh.surface_add_vertex(Vector3.FORWARD)
mesh.surface_add_vertex(Vector3.ZERO)
mesh.surface_end()
```

```csharp
var mesh = new ImmediateMesh();
mesh.SurfaceBegin(Mesh.PrimitiveType.Triangles);
mesh.SurfaceAddVertex(Vector3.Left);
mesh.SurfaceAddVertex(Vector3.Forward);
mesh.SurfaceAddVertex(Vector3.Zero);
mesh.SurfaceEnd();
```

**Note:** Generating complex geometries with **ImmediateMesh** is highly inefficient. Instead, it is designed to generate simple geometry that changes often.

## Tutorials

- [Using ImmediateMesh](../tutorials/3d/procedural_geometry/immediatemesh.md)

## Methods

| \|void\| | [clear_surfaces](class_immediatemesh.md)() |
| --- | --- |
| \|void\| | [surface_add_vertex](class_immediatemesh.md)(vertex\: [Vector3](class_vector3.md)) |
| \|void\| | [surface_add_vertex_2d](class_immediatemesh.md)(vertex\: [Vector2](class_vector2.md)) |
| \|void\| | [surface_begin](class_immediatemesh.md)(primitive\: [PrimitiveType](class_mesh.md), material\: [Material](class_material.md) = null) |
| \|void\| | [surface_end](class_immediatemesh.md)() |
| \|void\| | [surface_set_color](class_immediatemesh.md)(color\: [Color](class_color.md)) |
| \|void\| | [surface_set_normal](class_immediatemesh.md)(normal\: [Vector3](class_vector3.md)) |
| \|void\| | [surface_set_tangent](class_immediatemesh.md)(tangent\: [Plane](class_plane.md)) |
| \|void\| | [surface_set_uv](class_immediatemesh.md)(uv\: [Vector2](class_vector2.md)) |
| \|void\| | [surface_set_uv2](class_immediatemesh.md)(uv2\: [Vector2](class_vector2.md)) |

----

## Method Descriptions

|void| **clear_surfaces**() [🔗](class_immediatemesh.md)

Clear all surfaces.

----

|void| **surface_add_vertex**(vertex\: [Vector3](class_vector3.md)) [🔗](class_immediatemesh.md)

Add a 3D vertex using the current attributes previously set.

----

|void| **surface_add_vertex_2d**(vertex\: [Vector2](class_vector2.md)) [🔗](class_immediatemesh.md)

Add a 2D vertex using the current attributes previously set.

----

|void| **surface_begin**(primitive\: [PrimitiveType](class_mesh.md), material\: [Material](class_material.md) = null) [🔗](class_immediatemesh.md)

Begin a new surface.

----

|void| **surface_end**() [🔗](class_immediatemesh.md)

End and commit current surface. Note that surface being created will not be visible until this function is called.

----

|void| **surface_set_color**(color\: [Color](class_color.md)) [🔗](class_immediatemesh.md)

Set the color attribute that will be pushed with the next vertex.

----

|void| **surface_set_normal**(normal\: [Vector3](class_vector3.md)) [🔗](class_immediatemesh.md)

Set the normal attribute that will be pushed with the next vertex.

----

|void| **surface_set_tangent**(tangent\: [Plane](class_plane.md)) [🔗](class_immediatemesh.md)

Set the tangent attribute that will be pushed with the next vertex.

**Note:** Even though `tangent` is a [Plane](class_plane.md), it does not directly represent the tangent plane. Its [Plane.x](class_plane.md), [Plane.y](class_plane.md), and [Plane.z](class_plane.md) represent the tangent vector and [Plane.d](class_plane.md) should be either `-1` or `1`. See also [Mesh.ARRAY_TANGENT](class_mesh.md).

----

|void| **surface_set_uv**(uv\: [Vector2](class_vector2.md)) [🔗](class_immediatemesh.md)

Set the UV attribute that will be pushed with the next vertex.

----

|void| **surface_set_uv2**(uv2\: [Vector2](class_vector2.md)) [🔗](class_immediatemesh.md)

Set the UV2 attribute that will be pushed with the next vertex.
