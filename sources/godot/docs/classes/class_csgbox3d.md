---
title: "CSGBox3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_csgbox3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_csgbox3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_csgbox3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5624ede9614131749f49ff99f1f1c64513041bab03c717041163423a66e4b90f
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CSGBox3D

**Inherits:** [CSGPrimitive3D](class_csgprimitive3d.md) **<** [CSGShape3D](class_csgshape3d.md) **<** [GeometryInstance3D](class_geometryinstance3d.md) **<** [VisualInstance3D](class_visualinstance3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A CSG Box shape.

## Description

This node allows you to create a box for use with the CSG system.

**Note:** CSG nodes are intended to be used for level prototyping. Creating CSG nodes has a significant CPU cost compared to creating a [MeshInstance3D](class_meshinstance3d.md) with a [PrimitiveMesh](class_primitivemesh.md). Moving a CSG node within another CSG node also has a significant CPU cost, so it should be avoided during gameplay.

## Tutorials

- [Prototyping levels with CSG](../tutorials/3d/csg_tools.md)

## Properties

| [Material](class_material.md) | [material](class_csgbox3d.md) |  |
| --- | --- | --- |
| [Vector3](class_vector3.md) | [size](class_csgbox3d.md) | `Vector3(1, 1, 1)` |

----

## Property Descriptions

[Material](class_material.md) **material** [🔗](class_csgbox3d.md)

- |void| **set_material**(value\: [Material](class_material.md))
- [Material](class_material.md) **get_material**()

The material used to render the box.

----

[Vector3](class_vector3.md) **size** = `Vector3(1, 1, 1)` [🔗](class_csgbox3d.md)

- |void| **set_size**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_size**()

The box's width, height and depth.
