---
title: "CSGTorus3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_csgtorus3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_csgtorus3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_csgtorus3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2ec93915469b29a71edd45b009076d041f90536b9970eb0b78eb03f8a4ad3d34
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CSGTorus3D

**Inherits:** [CSGPrimitive3D](class_csgprimitive3d.md) **<** [CSGShape3D](class_csgshape3d.md) **<** [GeometryInstance3D](class_geometryinstance3d.md) **<** [VisualInstance3D](class_visualinstance3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A CSG Torus shape.

## Description

This node allows you to create a torus for use with the CSG system.

**Note:** CSG nodes are intended to be used for level prototyping. Creating CSG nodes has a significant CPU cost compared to creating a [MeshInstance3D](class_meshinstance3d.md) with a [PrimitiveMesh](class_primitivemesh.md). Moving a CSG node within another CSG node also has a significant CPU cost, so it should be avoided during gameplay.

## Tutorials

- [Prototyping levels with CSG](../tutorials/3d/csg_tools.md)

## Properties

| [float](class_float.md) | [inner_radius](class_csgtorus3d.md) | `0.5` |
| --- | --- | --- |
| [Material](class_material.md) | [material](class_csgtorus3d.md) |  |
| [float](class_float.md) | [outer_radius](class_csgtorus3d.md) | `1.0` |
| [int](class_int.md) | [ring_sides](class_csgtorus3d.md) | `6` |
| [int](class_int.md) | [sides](class_csgtorus3d.md) | `8` |
| [bool](class_bool.md) | [smooth_faces](class_csgtorus3d.md) | `true` |

----

## Property Descriptions

[float](class_float.md) **inner_radius** = `0.5` [🔗](class_csgtorus3d.md)

- |void| **set_inner_radius**(value\: [float](class_float.md))
- [float](class_float.md) **get_inner_radius**()

The inner radius of the torus.

----

[Material](class_material.md) **material** [🔗](class_csgtorus3d.md)

- |void| **set_material**(value\: [Material](class_material.md))
- [Material](class_material.md) **get_material**()

The material used to render the torus.

----

[float](class_float.md) **outer_radius** = `1.0` [🔗](class_csgtorus3d.md)

- |void| **set_outer_radius**(value\: [float](class_float.md))
- [float](class_float.md) **get_outer_radius**()

The outer radius of the torus.

----

[int](class_int.md) **ring_sides** = `6` [🔗](class_csgtorus3d.md)

- |void| **set_ring_sides**(value\: [int](class_int.md))
- [int](class_int.md) **get_ring_sides**()

The number of edges each ring of the torus is constructed of.

----

[int](class_int.md) **sides** = `8` [🔗](class_csgtorus3d.md)

- |void| **set_sides**(value\: [int](class_int.md))
- [int](class_int.md) **get_sides**()

The number of slices the torus is constructed of.

----

[bool](class_bool.md) **smooth_faces** = `true` [🔗](class_csgtorus3d.md)

- |void| **set_smooth_faces**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_smooth_faces**()

If `true` the normals of the torus are set to give a smooth effect making the torus seem rounded. If `false` the torus will have a flat shaded look.
