---
title: "CSGMesh3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_csgmesh3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_csgmesh3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_csgmesh3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: be84c90369ffa5b808651fce4e3a454a65e1a7d8b976ee120ea6440ee51a5cef
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CSGMesh3D

**Inherits:** [CSGPrimitive3D](class_csgprimitive3d.md) **<** [CSGShape3D](class_csgshape3d.md) **<** [GeometryInstance3D](class_geometryinstance3d.md) **<** [VisualInstance3D](class_visualinstance3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A CSG Mesh shape that uses a mesh resource.

## Description

This CSG node allows you to use any mesh resource as a CSG shape, provided it is *manifold*. A manifold shape is closed, does not self-intersect, does not contain internal faces and has no edges that connect to more than two faces. See also [CSGPolygon3D](class_csgpolygon3d.md) for drawing 2D extruded polygons to be used as CSG nodes.

**Note:** CSG nodes are intended to be used for level prototyping. Creating CSG nodes has a significant CPU cost compared to creating a [MeshInstance3D](class_meshinstance3d.md) with a [PrimitiveMesh](class_primitivemesh.md). Moving a CSG node within another CSG node also has a significant CPU cost, so it should be avoided during gameplay.

## Tutorials

- [Prototyping levels with CSG](../tutorials/3d/csg_tools.md)

## Properties

| [Material](class_material.md) | [material](class_csgmesh3d.md) |
| --- | --- |
| [Mesh](class_mesh.md) | [mesh](class_csgmesh3d.md) |

----

## Property Descriptions

[Material](class_material.md) **material** [🔗](class_csgmesh3d.md)

- |void| **set_material**(value\: [Material](class_material.md))
- [Material](class_material.md) **get_material**()

The [Material](class_material.md) used in drawing the CSG shape.

----

[Mesh](class_mesh.md) **mesh** [🔗](class_csgmesh3d.md)

- |void| **set_mesh**(value\: [Mesh](class_mesh.md))
- [Mesh](class_mesh.md) **get_mesh**()

The [Mesh](class_mesh.md) resource to use as a CSG shape.

**Note:** Some [Mesh](class_mesh.md) types such as [PlaneMesh](class_planemesh.md), [PointMesh](class_pointmesh.md), [QuadMesh](class_quadmesh.md), and [RibbonTrailMesh](class_ribbontrailmesh.md) are excluded from the type hint for this property, as these primitives are non-*manifold* and thus not compatible with the CSG algorithm.

**Note:** When using an [ArrayMesh](class_arraymesh.md), all vertex attributes except [Mesh.ARRAY_VERTEX](class_mesh.md), [Mesh.ARRAY_NORMAL](class_mesh.md) and [Mesh.ARRAY_TEX_UV](class_mesh.md) are left unused. Only [Mesh.ARRAY_VERTEX](class_mesh.md) and [Mesh.ARRAY_TEX_UV](class_mesh.md) will be passed to the GPU.

[Mesh.ARRAY_NORMAL](class_mesh.md) is only used to determine which faces require the use of flat shading. By default, CSGMesh will ignore the mesh's vertex normals, recalculate them for each vertex and use a smooth shader. If a flat shader is required for a face, ensure that all vertex normals of the face are approximately equal.
