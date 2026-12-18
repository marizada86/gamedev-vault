---
title: "CSGSphere3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_csgsphere3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_csgsphere3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_csgsphere3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3ddbfc16d2f436c77b059901816408183009dc9ed3c93b6818b99985dd071d33
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CSGSphere3D

**Inherits:** [CSGPrimitive3D](class_csgprimitive3d.md) **<** [CSGShape3D](class_csgshape3d.md) **<** [GeometryInstance3D](class_geometryinstance3d.md) **<** [VisualInstance3D](class_visualinstance3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A CSG Sphere shape.

## Description

This node allows you to create a sphere for use with the CSG system.

**Note:** CSG nodes are intended to be used for level prototyping. Creating CSG nodes has a significant CPU cost compared to creating a [MeshInstance3D](class_meshinstance3d.md) with a [PrimitiveMesh](class_primitivemesh.md). Moving a CSG node within another CSG node also has a significant CPU cost, so it should be avoided during gameplay.

## Tutorials

- [Prototyping levels with CSG](../tutorials/3d/csg_tools.md)

## Properties

| [Material](class_material.md) | [material](class_csgsphere3d.md) |  |
| --- | --- | --- |
| [int](class_int.md) | [radial_segments](class_csgsphere3d.md) | `12` |
| [float](class_float.md) | [radius](class_csgsphere3d.md) | `0.5` |
| [int](class_int.md) | [rings](class_csgsphere3d.md) | `6` |
| [bool](class_bool.md) | [smooth_faces](class_csgsphere3d.md) | `true` |

----

## Property Descriptions

[Material](class_material.md) **material** [🔗](class_csgsphere3d.md)

- |void| **set_material**(value\: [Material](class_material.md))
- [Material](class_material.md) **get_material**()

The material used to render the sphere.

----

[int](class_int.md) **radial_segments** = `12` [🔗](class_csgsphere3d.md)

- |void| **set_radial_segments**(value\: [int](class_int.md))
- [int](class_int.md) **get_radial_segments**()

Number of vertical slices for the sphere.

----

[float](class_float.md) **radius** = `0.5` [🔗](class_csgsphere3d.md)

- |void| **set_radius**(value\: [float](class_float.md))
- [float](class_float.md) **get_radius**()

Radius of the sphere.

----

[int](class_int.md) **rings** = `6` [🔗](class_csgsphere3d.md)

- |void| **set_rings**(value\: [int](class_int.md))
- [int](class_int.md) **get_rings**()

Number of horizontal slices for the sphere.

----

[bool](class_bool.md) **smooth_faces** = `true` [🔗](class_csgsphere3d.md)

- |void| **set_smooth_faces**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_smooth_faces**()

If `true` the normals of the sphere are set to give a smooth effect making the sphere seem rounded. If `false` the sphere will have a flat shaded look.
