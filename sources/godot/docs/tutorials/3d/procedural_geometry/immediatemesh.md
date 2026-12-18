---
title: "Using ImmediateMesh"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: tutorials/3d/procedural_geometry/immediatemesh.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/tutorials/3d/procedural_geometry/immediatemesh.rst
vault_page_url: https://docs.godotengine.org/en/latest/tutorials/3d/procedural_geometry/immediatemesh.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: cf403c9a1b964d489e3d21a14823743bbfbca27c105153622de17afa96c56242
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Using ImmediateMesh

The [ImmediateMesh](../../../classes/class_immediatemesh.md) is a convenient tool to create
dynamic geometry using an OpenGL 1.x-style API. Which makes it both approachable
to use and efficient for meshes which need to be updated every frame.

Generating complex geometry (several thousand vertices) with this tool is inefficient, even if it's
done only once. Instead, it is designed to generate simple geometry that changes every frame.

First, you need to create a [MeshInstance3D](../../../classes/class_meshinstance3d.md) and add
an [ImmediateMesh](../../../classes/class_immediatemesh.md) to it in the Inspector.

Next, add a script to the MeshInstance3D. The code for the ImmediateMesh should
go in the `_process()` function if you want it to update each frame, or in the
`_ready()` function if you want to create the mesh once and not update it. If
you only generate a surface once, the ImmediateMesh is just as efficient as any
other kind of mesh as the generated mesh is cached and reused.

To begin generating geometry you must call `surface_begin()`.
`surface_begin()` takes a `PrimitiveType` as an argument. `PrimitiveType`
instructs the GPU how to arrange the primitive based on the vertices given
whether it is triangles, lines, points, etc. A complete list can be found under
the [Mesh](../../../classes/class_mesh.md) class reference page.

Once you have called `surface_begin()` you are ready to start adding vertices.
You add vertices one at a time. First you add vertex specific attributes such as
normals or UVs using `surface_set_****()` (e.g. `surface_set_normal()`).
Then you call `surface_add_vertex()` to add a vertex with those attributes.
For example:

```gdscript
# Add a vertex with normal and uv.
surface_set_normal(Vector3(0, 1, 0))
surface_set_uv(Vector2(1, 1))
surface_add_vertex(Vector3(0, 0, 1))
```

Only attributes added before the call to `surface_add_vertex()` will be
included in that vertex. If you add an attribute twice before calling
`surface_add_vertex()`, only the second call will be used.

Finally, once you have added all your vertices call `surface_end()` to signal
that you have finished generating the surface. You can call `surface_begin()`
and `surface_end()` multiple times to generate multiple surfaces for the mesh.

The example code below draws a single triangle in the `_ready()` function.

```gdscript
extends MeshInstance3D

func _ready():
    # Begin draw.
    mesh.surface_begin(Mesh.PRIMITIVE_TRIANGLES)

    # Prepare attributes for add_vertex.
    mesh.surface_set_normal(Vector3(0, 0, 1))
    mesh.surface_set_uv(Vector2(0, 0))
    # Call last for each vertex, adds the above attributes.
    mesh.surface_add_vertex(Vector3(-1, -1, 0))

    mesh.surface_set_normal(Vector3(0, 0, 1))
    mesh.surface_set_uv(Vector2(0, 1))
    mesh.surface_add_vertex(Vector3(-1, 1, 0))

    mesh.surface_set_normal(Vector3(0, 0, 1))
    mesh.surface_set_uv(Vector2(1, 1))
    mesh.surface_add_vertex(Vector3(1, 1, 0))

    # End drawing.
    mesh.surface_end()
```

The ImmediateMesh can also be used across frames. Each time you call
`surface_begin()` and `surface_end()`, you are adding a new surface to the
ImmediateMesh. If you want to recreate the mesh from scratch each frame, call
`clear_surfaces()` before calling `surface_begin()`.

```gdscript
extends MeshInstance3D

func _process(delta):

    # Clean up before drawing.
    mesh.clear_surfaces()

    # Begin draw.
    mesh.surface_begin(Mesh.PRIMITIVE_TRIANGLES)

    # Draw mesh.

    # End drawing.
    mesh.surface_end()
```

The above code will dynamically create and draw a single surface each frame.
