---
title: "CSGCylinder3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_csgcylinder3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_csgcylinder3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_csgcylinder3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5c1b5307f0581d0e5e80c297d97950ae2e74d8ff3bfbc67c6f24e259e9592357
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CSGCylinder3D

**Inherits:** [CSGPrimitive3D](class_csgprimitive3d.md) **<** [CSGShape3D](class_csgshape3d.md) **<** [GeometryInstance3D](class_geometryinstance3d.md) **<** [VisualInstance3D](class_visualinstance3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A CSG Cylinder shape.

## Description

This node allows you to create a cylinder (or cone) for use with the CSG system.

**Note:** CSG nodes are intended to be used for level prototyping. Creating CSG nodes has a significant CPU cost compared to creating a [MeshInstance3D](class_meshinstance3d.md) with a [PrimitiveMesh](class_primitivemesh.md). Moving a CSG node within another CSG node also has a significant CPU cost, so it should be avoided during gameplay.

## Tutorials

- [Prototyping levels with CSG](../tutorials/3d/csg_tools.md)

## Properties

| [bool](class_bool.md) | [cone](class_csgcylinder3d.md) | `false` |
| --- | --- | --- |
| [float](class_float.md) | [height](class_csgcylinder3d.md) | `2.0` |
| [Material](class_material.md) | [material](class_csgcylinder3d.md) |  |
| [float](class_float.md) | [radius](class_csgcylinder3d.md) | `0.5` |
| [int](class_int.md) | [sides](class_csgcylinder3d.md) | `8` |
| [bool](class_bool.md) | [smooth_faces](class_csgcylinder3d.md) | `true` |

----

## Property Descriptions

[bool](class_bool.md) **cone** = `false` [🔗](class_csgcylinder3d.md)

- |void| **set_cone**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_cone**()

If `true` a cone is created, the [radius](class_csgcylinder3d.md) will only apply to one side.

----

[float](class_float.md) **height** = `2.0` [🔗](class_csgcylinder3d.md)

- |void| **set_height**(value\: [float](class_float.md))
- [float](class_float.md) **get_height**()

The height of the cylinder.

----

[Material](class_material.md) **material** [🔗](class_csgcylinder3d.md)

- |void| **set_material**(value\: [Material](class_material.md))
- [Material](class_material.md) **get_material**()

The material used to render the cylinder.

----

[float](class_float.md) **radius** = `0.5` [🔗](class_csgcylinder3d.md)

- |void| **set_radius**(value\: [float](class_float.md))
- [float](class_float.md) **get_radius**()

The radius of the cylinder.

----

[int](class_int.md) **sides** = `8` [🔗](class_csgcylinder3d.md)

- |void| **set_sides**(value\: [int](class_int.md))
- [int](class_int.md) **get_sides**()

The number of sides of the cylinder, the higher this number the more detail there will be in the cylinder.

----

[bool](class_bool.md) **smooth_faces** = `true` [🔗](class_csgcylinder3d.md)

- |void| **set_smooth_faces**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_smooth_faces**()

If `true` the normals of the cylinder are set to give a smooth effect making the cylinder seem rounded. If `false` the cylinder will have a flat shaded look.
