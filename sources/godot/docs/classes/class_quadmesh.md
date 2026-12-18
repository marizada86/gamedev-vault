---
title: "QuadMesh"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_quadmesh.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_quadmesh.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_quadmesh.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3f4c60e2bcb1620e90fd0e2f1e56ec2c792a37e635bf4e19f147e13479fe3c9c
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# QuadMesh

**Inherits:** [PlaneMesh](class_planemesh.md) **<** [PrimitiveMesh](class_primitivemesh.md) **<** [Mesh](class_mesh.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Class representing a square mesh facing the camera.

## Description

Class representing a square [PrimitiveMesh](class_primitivemesh.md). This flat mesh does not have a thickness. By default, this mesh is aligned on the X and Y axes; this rotation is more suited for use with billboarded materials. A **QuadMesh** is equivalent to a [PlaneMesh](class_planemesh.md) except its default [PlaneMesh.orientation](class_planemesh.md) is [PlaneMesh.FACE_Z](class_planemesh.md).

## Tutorials

- [GUI in 3D Viewport Demo](https://store.godotengine.org/asset/godot-foundation/gui-in-3d-demo/)

- [2D in 3D Viewport Demo](https://store.godotengine.org/asset/godot-foundation/viewport-2d-in-3d-demo/)

## Properties

| [Orientation](class_planemesh.md) | orientation | `2` (overrides [PlaneMesh](class_planemesh.md)) |
| --- | --- | --- |
| [Vector2](class_vector2.md) | size | `Vector2(1, 1)` (overrides [PlaneMesh](class_planemesh.md)) |
