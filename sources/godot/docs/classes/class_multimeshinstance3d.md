---
title: "MultiMeshInstance3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_multimeshinstance3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_multimeshinstance3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_multimeshinstance3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a4758ac601f8fc21192351cafbc65752114e5fb6170cfd35547d0b01987600ba
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# MultiMeshInstance3D

**Inherits:** [GeometryInstance3D](class_geometryinstance3d.md) **<** [VisualInstance3D](class_visualinstance3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Node that instances a [MultiMesh](class_multimesh.md).

## Description

**MultiMeshInstance3D** is a specialized node to instance [GeometryInstance3D](class_geometryinstance3d.md)s based on a [MultiMesh](class_multimesh.md) resource.

This is useful to optimize the rendering of a high number of instances of a given mesh (for example trees in a forest or grass strands).

## Tutorials

- [Using MultiMeshInstance](../tutorials/3d/using_multi_mesh_instance.md)

- [Optimization using MultiMeshes](../tutorials/performance/using_multimesh.md)

- [Animating thousands of fish with MultiMeshInstance](../tutorials/performance/vertex_animation/animating_thousands_of_fish.md)

## Properties

| [MultiMesh](class_multimesh.md) | [multimesh](class_multimeshinstance3d.md) |
| --- | --- |

----

## Property Descriptions

[MultiMesh](class_multimesh.md) **multimesh** [🔗](class_multimeshinstance3d.md)

- |void| **set_multimesh**(value\: [MultiMesh](class_multimesh.md))
- [MultiMesh](class_multimesh.md) **get_multimesh**()

The [MultiMesh](class_multimesh.md) resource that will be used and shared among all instances of the **MultiMeshInstance3D**.
