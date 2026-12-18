---
title: "MeshConvexDecompositionSettings"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_meshconvexdecompositionsettings.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_meshconvexdecompositionsettings.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_meshconvexdecompositionsettings.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 072e73ebc0d9a4859d0f25fdceeade50ad5180d4bee86debb588f9aa40db8dfe
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# MeshConvexDecompositionSettings

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Parameters to be used with a [Mesh](class_mesh.md) convex decomposition operation.

## Description

Parameters to be used with a [Mesh](class_mesh.md) convex decomposition operation.

## Properties

| [bool](class_bool.md) | [convex_hull_approximation](class_meshconvexdecompositionsettings.md) | `true` |
| --- | --- | --- |
| [int](class_int.md) | [convex_hull_downsampling](class_meshconvexdecompositionsettings.md) | `4` |
| [float](class_float.md) | [max_concavity](class_meshconvexdecompositionsettings.md) | `1.0` |
| [int](class_int.md) | [max_convex_hulls](class_meshconvexdecompositionsettings.md) | `1` |
| [int](class_int.md) | [max_num_vertices_per_convex_hull](class_meshconvexdecompositionsettings.md) | `32` |
| [float](class_float.md) | [min_volume_per_convex_hull](class_meshconvexdecompositionsettings.md) | `0.0001` |
| [Mode](class_meshconvexdecompositionsettings.md) | [mode](class_meshconvexdecompositionsettings.md) | `0` |
| [bool](class_bool.md) | [normalize_mesh](class_meshconvexdecompositionsettings.md) | `false` |
| [int](class_int.md) | [plane_downsampling](class_meshconvexdecompositionsettings.md) | `4` |
| [bool](class_bool.md) | [project_hull_vertices](class_meshconvexdecompositionsettings.md) | `true` |
| [int](class_int.md) | [resolution](class_meshconvexdecompositionsettings.md) | `10000` |
| [float](class_float.md) | [revolution_axes_clipping_bias](class_meshconvexdecompositionsettings.md) | `0.05` |
| [float](class_float.md) | [symmetry_planes_clipping_bias](class_meshconvexdecompositionsettings.md) | `0.05` |

----

## Enumerations

enum **Mode**: [🔗](class_meshconvexdecompositionsettings.md)

[Mode](class_meshconvexdecompositionsettings.md) **CONVEX_DECOMPOSITION_MODE_VOXEL** = `0`

Constant for voxel-based approximate convex decomposition.

[Mode](class_meshconvexdecompositionsettings.md) **CONVEX_DECOMPOSITION_MODE_TETRAHEDRON** = `1`

Constant for tetrahedron-based approximate convex decomposition.

----

## Property Descriptions

[bool](class_bool.md) **convex_hull_approximation** = `true` [🔗](class_meshconvexdecompositionsettings.md)

- |void| **set_convex_hull_approximation**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_convex_hull_approximation**()

If `true`, uses approximation for computing convex hulls.

----

[int](class_int.md) **convex_hull_downsampling** = `4` [🔗](class_meshconvexdecompositionsettings.md)

- |void| **set_convex_hull_downsampling**(value\: [int](class_int.md))
- [int](class_int.md) **get_convex_hull_downsampling**()

Controls the precision of the convex-hull generation process during the clipping plane selection stage. Ranges from `1` to `16`.

----

[float](class_float.md) **max_concavity** = `1.0` [🔗](class_meshconvexdecompositionsettings.md)

- |void| **set_max_concavity**(value\: [float](class_float.md))
- [float](class_float.md) **get_max_concavity**()

Maximum concavity. Ranges from `0.0` to `1.0`.

----

[int](class_int.md) **max_convex_hulls** = `1` [🔗](class_meshconvexdecompositionsettings.md)

- |void| **set_max_convex_hulls**(value\: [int](class_int.md))
- [int](class_int.md) **get_max_convex_hulls**()

The maximum number of convex hulls to produce from the merge operation.

----

[int](class_int.md) **max_num_vertices_per_convex_hull** = `32` [🔗](class_meshconvexdecompositionsettings.md)

- |void| **set_max_num_vertices_per_convex_hull**(value\: [int](class_int.md))
- [int](class_int.md) **get_max_num_vertices_per_convex_hull**()

Controls the maximum number of triangles per convex-hull. Ranges from `4` to `1024`.

----

[float](class_float.md) **min_volume_per_convex_hull** = `0.0001` [🔗](class_meshconvexdecompositionsettings.md)

- |void| **set_min_volume_per_convex_hull**(value\: [float](class_float.md))
- [float](class_float.md) **get_min_volume_per_convex_hull**()

Controls the adaptive sampling of the generated convex-hulls. Ranges from `0.0` to `0.01`.

----

[Mode](class_meshconvexdecompositionsettings.md) **mode** = `0` [🔗](class_meshconvexdecompositionsettings.md)

- |void| **set_mode**(value\: [Mode](class_meshconvexdecompositionsettings.md))
- [Mode](class_meshconvexdecompositionsettings.md) **get_mode**()

Mode for the approximate convex decomposition.

----

[bool](class_bool.md) **normalize_mesh** = `false` [🔗](class_meshconvexdecompositionsettings.md)

- |void| **set_normalize_mesh**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_normalize_mesh**()

If `true`, normalizes the mesh before applying the convex decomposition.

----

[int](class_int.md) **plane_downsampling** = `4` [🔗](class_meshconvexdecompositionsettings.md)

- |void| **set_plane_downsampling**(value\: [int](class_int.md))
- [int](class_int.md) **get_plane_downsampling**()

Controls the granularity of the search for the "best" clipping plane. Ranges from `1` to `16`.

----

[bool](class_bool.md) **project_hull_vertices** = `true` [🔗](class_meshconvexdecompositionsettings.md)

- |void| **set_project_hull_vertices**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_project_hull_vertices**()

If `true`, projects output convex hull vertices onto the original source mesh to increase floating-point accuracy of the results.

----

[int](class_int.md) **resolution** = `10000` [🔗](class_meshconvexdecompositionsettings.md)

- |void| **set_resolution**(value\: [int](class_int.md))
- [int](class_int.md) **get_resolution**()

Maximum number of voxels generated during the voxelization stage.

----

[float](class_float.md) **revolution_axes_clipping_bias** = `0.05` [🔗](class_meshconvexdecompositionsettings.md)

- |void| **set_revolution_axes_clipping_bias**(value\: [float](class_float.md))
- [float](class_float.md) **get_revolution_axes_clipping_bias**()

Controls the bias toward clipping along revolution axes. Ranges from `0.0` to `1.0`.

----

[float](class_float.md) **symmetry_planes_clipping_bias** = `0.05` [🔗](class_meshconvexdecompositionsettings.md)

- |void| **set_symmetry_planes_clipping_bias**(value\: [float](class_float.md))
- [float](class_float.md) **get_symmetry_planes_clipping_bias**()

Controls the bias toward clipping along symmetry planes. Ranges from `0.0` to `1.0`.
