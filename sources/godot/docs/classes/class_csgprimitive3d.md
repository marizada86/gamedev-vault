---
title: "CSGPrimitive3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_csgprimitive3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_csgprimitive3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_csgprimitive3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b5916daaa603b3af7b3b4437105438892c3fd21bc0d1adba528c4282dab04694
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CSGPrimitive3D

**Inherits:** [CSGShape3D](class_csgshape3d.md) **<** [GeometryInstance3D](class_geometryinstance3d.md) **<** [VisualInstance3D](class_visualinstance3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [CSGBox3D](class_csgbox3d.md), [CSGCylinder3D](class_csgcylinder3d.md), [CSGMesh3D](class_csgmesh3d.md), [CSGPolygon3D](class_csgpolygon3d.md), [CSGSphere3D](class_csgsphere3d.md), [CSGTorus3D](class_csgtorus3d.md)

Base class for CSG primitives.

## Description

Parent class for various CSG primitives. It contains code and functionality that is common between them. It cannot be used directly. Instead use one of the various classes that inherit from it.

**Note:** CSG nodes are intended to be used for level prototyping. Creating CSG nodes has a significant CPU cost compared to creating a [MeshInstance3D](class_meshinstance3d.md) with a [PrimitiveMesh](class_primitivemesh.md). Moving a CSG node within another CSG node also has a significant CPU cost, so it should be avoided during gameplay.

## Tutorials

- [Prototyping levels with CSG](../tutorials/3d/csg_tools.md)

## Properties

| [bool](class_bool.md) | [flip_faces](class_csgprimitive3d.md) | `false` |
| --- | --- | --- |

----

## Property Descriptions

[bool](class_bool.md) **flip_faces** = `false` [🔗](class_csgprimitive3d.md)

- |void| **set_flip_faces**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flip_faces**()

If set, the order of the vertices in each triangle are reversed resulting in the backside of the mesh being drawn.
