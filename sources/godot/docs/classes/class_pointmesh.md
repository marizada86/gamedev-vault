---
title: "PointMesh"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_pointmesh.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_pointmesh.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_pointmesh.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b7ccf18dbecd18f426b586cf453fab8b3fe013a755e1285873f548646adc4a54
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PointMesh

**Inherits:** [PrimitiveMesh](class_primitivemesh.md) **<** [Mesh](class_mesh.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Mesh with a single point primitive.

## Description

A **PointMesh** is a primitive mesh composed of a single point. Instead of relying on triangles, points are rendered as a single rectangle on the screen with a constant size. They are intended to be used with particle systems, but can also be used as a cheap way to render billboarded sprites (for example in a point cloud).

In order to be displayed, point meshes must be used with a material that has a point size. The point size can be accessed in a shader with the `POINT_SIZE` built-in, or in a [BaseMaterial3D](class_basematerial3d.md) by setting the [BaseMaterial3D.use_point_size](class_basematerial3d.md) and [BaseMaterial3D.point_size](class_basematerial3d.md) properties.

**Note:** When using point meshes, properties that normally affect vertices will be ignored, including [BaseMaterial3D.billboard_mode](class_basematerial3d.md), [BaseMaterial3D.grow](class_basematerial3d.md), and [BaseMaterial3D.cull_mode](class_basematerial3d.md).
